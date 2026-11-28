import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { Funcao } from './funcao.entity.js';
import { CriarFuncaoDto } from './dto/criar-funcao.dto.js';
import { AtualizarFuncaoDto } from './dto/atualizar-funcao.dto.js';

@Injectable()
export class FuncoesService {
  constructor(
    @InjectRepository(Funcao)
    private readonly repo: Repository<Funcao>,
  ) {}

  async criar(dto: CriarFuncaoDto): Promise<Funcao> {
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

  listar(): Promise<Funcao[]> {
    return this.repo.find({ order: { nome: 'ASC' } });
  }

  async buscarPorId(id: string): Promise<Funcao> {
    const item = await this.repo.findOne({ where: { id_funcao: id } });

    if (!item) {
      throw new NotFoundException('Função não encontrada.');
    }

    return item;
  }

  async atualizar(id: string, dto: AtualizarFuncaoDto): Promise<Funcao> {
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

    return { mensagem: 'Função removida com sucesso.' };
  }
}
