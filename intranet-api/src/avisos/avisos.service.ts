import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { Aviso } from './aviso.entity.js';
import { AvisoLeitura } from './aviso-leitura.entity.js';
import { CriarAvisoDto } from './dto/criar-aviso.dto.js';
import { AtualizarAvisoDto } from './dto/atualizar-aviso.dto.js';

@Injectable()
export class AvisosService {
  constructor(
    @InjectRepository(Aviso)
    private readonly avisosRepository: Repository<Aviso>,
    @InjectRepository(AvisoLeitura)
    private readonly leituraRepository: Repository<AvisoLeitura>,
  ) {}

  // O autor vem do token (idAutor), nunca do corpo da requisição
  async criar(dto: CriarAvisoDto, idAutor: string): Promise<Aviso> {
    const aviso = this.avisosRepository.create({
      titulo: dto.titulo,
      conteudo: dto.conteudo,
      data_expiracao: dto.data_expiracao ? new Date(dto.data_expiracao) : null,
      id_curso: dto.id_curso ?? null,
      id_autor: idAutor,
    });

    try {
      return await this.avisosRepository.save(aviso);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  // Lista só os avisos que ainda não expiraram
  async listar(): Promise<Aviso[]> {
    return this.avisosRepository
      .createQueryBuilder('aviso')
      .where('aviso.data_expiracao IS NULL OR aviso.data_expiracao > NOW()')
      .orderBy('aviso.data_publicacao', 'DESC')
      .getMany();
  }

  async buscarPorId(id: string): Promise<Aviso> {
    const aviso = await this.avisosRepository.findOne({
      where: { id_aviso: id },
    });

    if (!aviso) {
      throw new NotFoundException('Aviso não encontrado.');
    }

    return aviso;
  }

  async atualizar(
    id: string,
    dto: AtualizarAvisoDto,
    idUsuario: string,
  ): Promise<Aviso> {
    const aviso = await this.buscarPorId(id);
    this.garantirAutor(aviso, idUsuario);

    if (dto.titulo !== undefined) aviso.titulo = dto.titulo;
    if (dto.conteudo !== undefined) aviso.conteudo = dto.conteudo;
    if (dto.id_curso !== undefined) aviso.id_curso = dto.id_curso;
    if (dto.data_expiracao !== undefined) {
      aviso.data_expiracao = new Date(dto.data_expiracao);
    }

    try {
      return await this.avisosRepository.save(aviso);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  async remover(id: string, idUsuario: string): Promise<{ mensagem: string }> {
    const aviso = await this.buscarPorId(id);
    this.garantirAutor(aviso, idUsuario);

    try {
      // remove antes as leituras, que apontam para o aviso
      await this.leituraRepository.delete({ id_aviso: id });
      await this.avisosRepository.remove(aviso);
    } catch (erro) {
      tratarErroBanco(erro);
    }

    return { mensagem: 'Aviso removido com sucesso.' };
  }

  // Registra que o usuário logado leu o aviso (pode chamar várias vezes)
  async marcarComoLido(
    idAviso: string,
    idUsuario: string,
  ): Promise<{ mensagem: string }> {
    await this.buscarPorId(idAviso);

    await this.leituraRepository.upsert(
      { id_aviso: idAviso, id_usuario: idUsuario, data_leitura: new Date() },
      ['id_usuario', 'id_aviso'],
    );

    return { mensagem: 'Aviso marcado como lido.' };
  }

  private garantirAutor(aviso: Aviso, idUsuario: string): void {
    if (aviso.id_autor !== idUsuario) {
      throw new ForbiddenException(
        'Só o autor do aviso pode alterá-lo ou removê-lo.',
      );
    }
  }
}
