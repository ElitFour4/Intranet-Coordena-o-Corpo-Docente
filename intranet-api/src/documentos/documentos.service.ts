import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { Documento } from './documento.entity.js';
import { CriarDocumentoDto } from './dto/criar-documento.dto.js';
import { AtualizarDocumentoDto } from './dto/atualizar-documento.dto.js';

@Injectable()
export class DocumentosService {
  constructor(
    @InjectRepository(Documento)
    private readonly repo: Repository<Documento>,
  ) {}

  async criar(dto: CriarDocumentoDto, idAutor: string): Promise<Documento> {
    const documento = this.repo.create({
      titulo: dto.titulo,
      descricao: dto.descricao ?? null,
      arquivo_url: dto.arquivo_url,
      categoria: dto.categoria ?? null,
      id_autor: idAutor,
    });

    try {
      return await this.repo.save(documento);
    } catch (erro) {
      tratarErroBanco(erro);
    }
  }

  // Filtro opcional por categoria
  listar(categoria?: string): Promise<Documento[]> {
    return this.repo.find({
      where: categoria ? { categoria } : {},
      order: { data_publicacao: 'DESC' },
    });
  }

  async buscarPorId(id: string): Promise<Documento> {
    const documento = await this.repo.findOne({ where: { id_documento: id } });

    if (!documento) {
      throw new NotFoundException('Documento não encontrado.');
    }

    return documento;
  }

  async atualizar(
    id: string,
    dto: AtualizarDocumentoDto,
    idUsuario: string,
  ): Promise<Documento> {
    const documento = await this.buscarPorId(id);
    this.garantirAutor(documento, idUsuario);

    if (dto.titulo !== undefined) documento.titulo = dto.titulo;
    if (dto.descricao !== undefined) documento.descricao = dto.descricao;
    if (dto.arquivo_url !== undefined) documento.arquivo_url = dto.arquivo_url;
    if (dto.categoria !== undefined) documento.categoria = dto.categoria;

    return this.repo.save(documento);
  }

  async remover(id: string, idUsuario: string): Promise<{ mensagem: string }> {
    const documento = await this.buscarPorId(id);
    this.garantirAutor(documento, idUsuario);

    await this.repo.remove(documento);
    return { mensagem: 'Documento removido com sucesso.' };
  }

  private garantirAutor(documento: Documento, idUsuario: string): void {
    if (documento.id_autor !== idUsuario) {
      throw new ForbiddenException(
        'Só o autor do documento pode alterá-lo ou removê-lo.',
      );
    }
  }
}
