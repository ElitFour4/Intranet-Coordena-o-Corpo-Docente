import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { Ata } from './ata.entity.js';
import { CriarAtaDto } from './dto/criar-ata.dto.js';
import { AtualizarAtaDto } from './dto/atualizar-ata.dto.js';

@Injectable()
export class AtasService {
  constructor(
    @InjectRepository(Ata)
    private readonly repo: Repository<Ata>,
  ) {}

  async criar(dto: CriarAtaDto, idResponsavel: string): Promise<Ata> {
    const ata = this.repo.create({
      id_reuniao: dto.id_reuniao,
      conteudo: dto.conteudo,
      id_responsavel: idResponsavel,
    });

    try {
      return await this.repo.save(ata);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  // Filtro opcional por reunião
  listar(idReuniao?: string): Promise<Ata[]> {
    return this.repo.find({
      where: idReuniao ? { id_reuniao: idReuniao } : {},
      order: { data_criacao: 'DESC' },
    });
  }

  async buscarPorId(id: string): Promise<Ata> {
    const ata = await this.repo.findOne({ where: { id_ata: id } });

    if (!ata) {
      throw new NotFoundException('Ata não encontrada.');
    }

    return ata;
  }

  async atualizar(
    id: string,
    dto: AtualizarAtaDto,
    idUsuario: string,
  ): Promise<Ata> {
    const ata = await this.buscarPorId(id);
    this.garantirResponsavel(ata, idUsuario);

    ata.conteudo = dto.conteudo;
    return this.repo.save(ata);
  }

  async remover(id: string, idUsuario: string): Promise<{ mensagem: string }> {
    const ata = await this.buscarPorId(id);
    this.garantirResponsavel(ata, idUsuario);

    await this.repo.remove(ata);
    return { mensagem: 'Ata removida com sucesso.' };
  }

  private garantirResponsavel(ata: Ata, idUsuario: string): void {
    if (ata.id_responsavel !== idUsuario) {
      throw new ForbiddenException(
        'Só o responsável pela ata pode alterá-la ou removê-la.',
      );
    }
  }
}
