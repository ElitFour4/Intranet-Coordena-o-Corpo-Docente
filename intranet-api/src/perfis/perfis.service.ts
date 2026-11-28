import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { Perfil } from './perfil.entity.js';
import { CriarPerfilDto } from './dto/criar-perfil.dto.js';
import { AtualizarPerfilDto } from './dto/atualizar-perfil.dto.js';

@Injectable()
export class PerfisService {
  constructor(
    @InjectRepository(Perfil)
    private readonly repo: Repository<Perfil>,
  ) {}

  async criar(dto: CriarPerfilDto): Promise<Perfil> {
    const item = this.repo.create({
      nome: dto.nome,
    });

    try {
      return await this.repo.save(item);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  listar(): Promise<Perfil[]> {
    return this.repo.find({ order: { nome: 'ASC' } });
  }

  async buscarPorId(id: string): Promise<Perfil> {
    const item = await this.repo.findOne({ where: { id_perfil: id } });

    if (!item) {
      throw new NotFoundException('Perfil não encontrado.');
    }

    return item;
  }

  async atualizar(id: string, dto: AtualizarPerfilDto): Promise<Perfil> {
    const item = await this.buscarPorId(id);

    if (dto.nome !== undefined) item.nome = dto.nome;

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

    return { mensagem: 'Perfil removido com sucesso.' };
  }
}
