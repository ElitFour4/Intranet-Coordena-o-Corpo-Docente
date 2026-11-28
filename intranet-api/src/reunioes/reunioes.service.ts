import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { Reuniao } from './reuniao.entity.js';
import { ParticipanteReuniao } from './participante-reuniao.entity.js';
import { CriarReuniaoDto } from './dto/criar-reuniao.dto.js';
import { AtualizarReuniaoDto } from './dto/atualizar-reuniao.dto.js';
import { AdicionarParticipanteDto } from './dto/adicionar-participante.dto.js';
import { ConfirmarPresencaDto } from './dto/confirmar-presenca.dto.js';

@Injectable()
export class ReunioesService {
  constructor(
    @InjectRepository(Reuniao)
    private readonly reunioesRepo: Repository<Reuniao>,
    @InjectRepository(ParticipanteReuniao)
    private readonly participantesRepo: Repository<ParticipanteReuniao>,
  ) {}

  // O organizador vem do token
  async criar(dto: CriarReuniaoDto, idUsuario: string): Promise<Reuniao> {
    const inicio = new Date(dto.data_inicio);
    const fim = new Date(dto.data_fim);
    this.validarDatas(inicio, fim);

    const reuniao = this.reunioesRepo.create({
      titulo: dto.titulo,
      descricao: dto.descricao ?? null,
      pauta: dto.pauta ?? null,
      data_inicio: inicio,
      data_fim: fim,
      local: dto.local ?? null,
      link_reuniao: dto.link_reuniao ?? null,
      id_usuario: idUsuario,
    });
    if (dto.status !== undefined) reuniao.status = dto.status;

    try {
      return await this.reunioesRepo.save(reuniao);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  // Reuniões que o usuário organiza OU em que foi convidado
  listarDoUsuario(idUsuario: string): Promise<Reuniao[]> {
    return this.reunioesRepo
      .createQueryBuilder('r')
      .where('r.id_usuario = :idUsuario', { idUsuario })
      .orWhere(
        'r.id_reuniao IN (SELECT p.id_reuniao FROM participante_reuniao p WHERE p.id_usuario = :idUsuario)',
        { idUsuario },
      )
      .orderBy('r.data_inicio', 'ASC')
      .getMany();
  }

  async buscar(id: string, idUsuario: string): Promise<Reuniao> {
    const reuniao = await this.buscarPorId(id);
    await this.garantirAcesso(reuniao, idUsuario);
    return reuniao;
  }

  async atualizar(
    id: string,
    dto: AtualizarReuniaoDto,
    idUsuario: string,
  ): Promise<Reuniao> {
    const reuniao = await this.buscarPorId(id);
    this.garantirOrganizador(reuniao, idUsuario);

    if (dto.titulo !== undefined) reuniao.titulo = dto.titulo;
    if (dto.descricao !== undefined) reuniao.descricao = dto.descricao;
    if (dto.pauta !== undefined) reuniao.pauta = dto.pauta;
    if (dto.local !== undefined) reuniao.local = dto.local;
    if (dto.link_reuniao !== undefined) reuniao.link_reuniao = dto.link_reuniao;
    if (dto.status !== undefined) reuniao.status = dto.status;
    if (dto.data_inicio !== undefined) {
      reuniao.data_inicio = new Date(dto.data_inicio);
    }
    if (dto.data_fim !== undefined) reuniao.data_fim = new Date(dto.data_fim);

    this.validarDatas(reuniao.data_inicio, reuniao.data_fim);

    try {
      return await this.reunioesRepo.save(reuniao);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  async remover(id: string, idUsuario: string): Promise<{ mensagem: string }> {
    const reuniao = await this.buscarPorId(id);
    this.garantirOrganizador(reuniao, idUsuario);

    try {
      await this.participantesRepo.delete({ id_reuniao: id });
      await this.reunioesRepo.remove(reuniao);
    } catch (erro) {
      // Ex.: a reunião já tem ata cadastrada
      tratarErroBanco(erro);
    }

    return { mensagem: 'Reunião removida com sucesso.' };
  }

  // ---------- Participantes ----------

  async adicionarParticipante(
    idReuniao: string,
    dto: AdicionarParticipanteDto,
    idUsuario: string,
  ): Promise<ParticipanteReuniao> {
    const reuniao = await this.buscarPorId(idReuniao);
    this.garantirOrganizador(reuniao, idUsuario);

    const participante = this.participantesRepo.create({
      id_reuniao: idReuniao,
      id_usuario: dto.id_usuario,
      confirmou_presenca: false,
    });

    try {
      // insert (e não save) para recusar participante repetido
      await this.participantesRepo.insert(participante);
    } catch (erro) {
      tratarErroBanco(erro);
    }

    return participante;
  }

  async listarParticipantes(
    idReuniao: string,
    idUsuario: string,
  ): Promise<ParticipanteReuniao[]> {
    const reuniao = await this.buscarPorId(idReuniao);
    await this.garantirAcesso(reuniao, idUsuario);

    return this.participantesRepo.find({ where: { id_reuniao: idReuniao } });
  }

  async removerParticipante(
    idReuniao: string,
    idParticipante: string,
    idUsuario: string,
  ): Promise<{ mensagem: string }> {
    const reuniao = await this.buscarPorId(idReuniao);
    this.garantirOrganizador(reuniao, idUsuario);

    const resultado = await this.participantesRepo.delete({
      id_reuniao: idReuniao,
      id_usuario: idParticipante,
    });

    if (!resultado.affected) {
      throw new NotFoundException('Participante não encontrado.');
    }

    return { mensagem: 'Participante removido.' };
  }

  // O próprio usuário logado confirma (ou desfaz) a presença dele
  async confirmarPresenca(
    idReuniao: string,
    dto: ConfirmarPresencaDto,
    idUsuario: string,
  ): Promise<ParticipanteReuniao> {
    const participante = await this.participantesRepo.findOne({
      where: { id_reuniao: idReuniao, id_usuario: idUsuario },
    });

    if (!participante) {
      throw new NotFoundException('Você não é participante desta reunião.');
    }

    participante.confirmou_presenca = dto.confirmou_presenca;
    return this.participantesRepo.save(participante);
  }

  // ---------- Auxiliares ----------

  private async buscarPorId(id: string): Promise<Reuniao> {
    const reuniao = await this.reunioesRepo.findOne({
      where: { id_reuniao: id },
    });

    if (!reuniao) {
      throw new NotFoundException('Reunião não encontrada.');
    }

    return reuniao;
  }

  private validarDatas(inicio: Date, fim: Date): void {
    if (fim <= inicio) {
      throw new BadRequestException(
        'A data de fim deve ser posterior à data de início.',
      );
    }
  }

  private garantirOrganizador(reuniao: Reuniao, idUsuario: string): void {
    if (reuniao.id_usuario !== idUsuario) {
      throw new ForbiddenException('Só o organizador pode fazer isso.');
    }
  }

  private async garantirAcesso(
    reuniao: Reuniao,
    idUsuario: string,
  ): Promise<void> {
    if (reuniao.id_usuario === idUsuario) return;

    const participa = await this.participantesRepo.count({
      where: { id_reuniao: reuniao.id_reuniao, id_usuario: idUsuario },
    });

    if (participa === 0) {
      throw new ForbiddenException('Você não tem acesso a esta reunião.');
    }
  }
}
