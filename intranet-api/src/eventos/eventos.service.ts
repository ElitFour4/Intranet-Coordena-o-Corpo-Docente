import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { EventoCalendario } from './evento-calendario.entity.js';
import { CriarEventoDto } from './dto/criar-evento.dto.js';
import { AtualizarEventoDto } from './dto/atualizar-evento.dto.js';

@Injectable()
export class EventosService {
  constructor(
    @InjectRepository(EventoCalendario)
    private readonly repo: Repository<EventoCalendario>,
  ) {}

  async criar(dto: CriarEventoDto, idCriador: string): Promise<EventoCalendario> {
    const inicio = new Date(dto.data_inicio);
    const fim = dto.data_fim ? new Date(dto.data_fim) : null;
    this.validarDatas(inicio, fim);

    const evento = this.repo.create({
      titulo: dto.titulo,
      descricao: dto.descricao ?? null,
      data_inicio: inicio,
      data_fim: fim,
      tipo: dto.tipo ?? null,
      id_curso: dto.id_curso ?? null,
      id_criador: idCriador,
    });

    try {
      return await this.repo.save(evento);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  // Filtro opcional por curso: GET /eventos?id_curso=<uuid>
  listar(idCurso?: string): Promise<EventoCalendario[]> {
    return this.repo.find({
      where: idCurso ? { id_curso: idCurso } : {},
      order: { data_inicio: 'ASC' },
    });
  }

  async buscarPorId(id: string): Promise<EventoCalendario> {
    const evento = await this.repo.findOne({ where: { id_evento: id } });

    if (!evento) {
      throw new NotFoundException('Evento não encontrado.');
    }

    return evento;
  }

  async atualizar(
    id: string,
    dto: AtualizarEventoDto,
    idUsuario: string,
  ): Promise<EventoCalendario> {
    const evento = await this.buscarPorId(id);
    this.garantirCriador(evento, idUsuario);

    if (dto.titulo !== undefined) evento.titulo = dto.titulo;
    if (dto.descricao !== undefined) evento.descricao = dto.descricao;
    if (dto.tipo !== undefined) evento.tipo = dto.tipo;
    if (dto.id_curso !== undefined) evento.id_curso = dto.id_curso;
    if (dto.data_inicio !== undefined) {
      evento.data_inicio = new Date(dto.data_inicio);
    }
    if (dto.data_fim !== undefined) evento.data_fim = new Date(dto.data_fim);

    this.validarDatas(evento.data_inicio, evento.data_fim);

    try {
      return await this.repo.save(evento);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  async remover(id: string, idUsuario: string): Promise<{ mensagem: string }> {
    const evento = await this.buscarPorId(id);
    this.garantirCriador(evento, idUsuario);

    await this.repo.remove(evento);
    return { mensagem: 'Evento removido com sucesso.' };
  }

  private validarDatas(inicio: Date, fim: Date | null): void {
    if (fim && fim < inicio) {
      throw new BadRequestException(
        'A data de fim não pode ser anterior à data de início.',
      );
    }
  }

  private garantirCriador(evento: EventoCalendario, idUsuario: string): void {
    if (evento.id_criador !== idUsuario) {
      throw new ForbiddenException(
        'Só quem criou o evento pode alterá-lo ou removê-lo.',
      );
    }
  }
}
