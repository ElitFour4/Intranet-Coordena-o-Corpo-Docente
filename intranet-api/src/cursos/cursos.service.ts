import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { Curso } from './curso.entity.js';
import { CriarCursoDto } from './dto/criar-curso.dto.js';
import { AtualizarCursoDto } from './dto/atualizar-curso.dto.js';

@Injectable()
export class CursosService {
  constructor(
    @InjectRepository(Curso)
    private readonly repo: Repository<Curso>,
  ) {}

  async criar(dto: CriarCursoDto): Promise<Curso> {
    const item = this.repo.create({
      nome: dto.nome,
      codigo: dto.codigo ?? null,
    });

    try {
      return await this.repo.save(item);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  listar(): Promise<Curso[]> {
    return this.repo.find({ order: { nome: 'ASC' } });
  }

  async buscarPorId(id: string): Promise<Curso> {
    const item = await this.repo.findOne({ where: { id_curso: id } });

    if (!item) {
      throw new NotFoundException('Curso não encontrado.');
    }

    return item;
  }

  async atualizar(id: string, dto: AtualizarCursoDto): Promise<Curso> {
    const item = await this.buscarPorId(id);

    if (dto.nome !== undefined) item.nome = dto.nome;
    if (dto.codigo !== undefined) item.codigo = dto.codigo;

    try {
      return await this.repo.save(item);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  async remover(id: string): Promise<{ mensagem: string }> {
    const item = await this.buscarPorId(id);

    try {
      await this.repo.remove(item);
    } catch (erro) {
      tratarErroBanco(erro);
    }

    return { mensagem: 'Curso removido com sucesso.' };
  }
}
