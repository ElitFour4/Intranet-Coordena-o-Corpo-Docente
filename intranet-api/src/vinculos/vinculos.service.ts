import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { tratarErroBanco } from '../common/utils/tratar-erro-banco.js';
import { UsuarioPerfil } from './usuario-perfil.entity.js';
import { UsuarioCurso } from './usuario-curso.entity.js';
import { AdicionarPerfilDto } from './dto/adicionar-perfil.dto.js';
import { AdicionarCursoDto } from './dto/adicionar-curso.dto.js';

@Injectable()
export class VinculosService {
  constructor(
    @InjectRepository(UsuarioPerfil)
    private readonly perfisRepo: Repository<UsuarioPerfil>,
    @InjectRepository(UsuarioCurso)
    private readonly cursosRepo: Repository<UsuarioCurso>,
  ) {}

  // ---------- usuario_perfil ----------

  async adicionarPerfil(
    idUsuario: string,
    dto: AdicionarPerfilDto,
  ): Promise<UsuarioPerfil> {
    const vinculo = this.perfisRepo.create({
      id_usuario: idUsuario,
      id_perfil: dto.id_perfil,
    });

    try {
      // insert (e não save) para recusar vínculo repetido
      await this.perfisRepo.insert(vinculo);
    } catch (erro) {
      tratarErroBanco(erro);
    }

    return vinculo;
  }

  listarPerfis(idUsuario: string): Promise<UsuarioPerfil[]> {
    return this.perfisRepo.find({ where: { id_usuario: idUsuario } });
  }

  async removerPerfil(
    idUsuario: string,
    idPerfil: string,
  ): Promise<{ mensagem: string }> {
    const resultado = await this.perfisRepo.delete({
      id_usuario: idUsuario,
      id_perfil: idPerfil,
    });

    if (!resultado.affected) {
      throw new NotFoundException('Vínculo não encontrado.');
    }

    return { mensagem: 'Perfil removido do usuário.' };
  }

  // ---------- usuario_curso ----------

  async adicionarCurso(
    idUsuario: string,
    dto: AdicionarCursoDto,
  ): Promise<UsuarioCurso> {
    const vinculo = this.cursosRepo.create({
      id_usuario: idUsuario,
      id_curso: dto.id_curso,
      id_funcao: dto.id_funcao,
    });

    try {
      await this.cursosRepo.insert(vinculo);
    } catch (erro) {
      tratarErroBanco(erro);
    }

    return vinculo;
  }

  listarCursos(idUsuario: string): Promise<UsuarioCurso[]> {
    return this.cursosRepo.find({ where: { id_usuario: idUsuario } });
  }

  async removerCurso(
    idUsuario: string,
    idCurso: string,
    idFuncao: string,
  ): Promise<{ mensagem: string }> {
    const resultado = await this.cursosRepo.delete({
      id_usuario: idUsuario,
      id_curso: idCurso,
      id_funcao: idFuncao,
    });

    if (!resultado.affected) {
      throw new NotFoundException('Vínculo não encontrado.');
    }

    return { mensagem: 'Vínculo com o curso removido.' };
  }
}
