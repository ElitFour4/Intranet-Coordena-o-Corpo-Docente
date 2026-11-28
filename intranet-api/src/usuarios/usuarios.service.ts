import { 
    Injectable,
    ConflictException,
    UnauthorizedException,
    NotFoundException,
 } from '@nestjs/common';
import {JwtService } from '@nestjs/jwt';
import {LoginDto } from './login.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from './usuario.entity.js';
import { CriarUsuarioDto } from './criar-usuario.dto.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    private jwtService: JwtService,
  ) {}

  async listarTodos(): Promise<Usuario[]> {
    return this.usuarioRepository.find();
  }

  async criar(
    dados: CriarUsuarioDto,
  ): Promise<Omit<Usuario, 'senha_hash'>> {
    const usuarioExistente = await this.usuarioRepository.findOne({
      where: { email: dados.email },
    });

    if (usuarioExistente) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    const senhaHash = await bcrypt.hash(dados.senha, 10);

    const novoUsuario = this.usuarioRepository.create({
      nome: dados.nome,
      email: dados.email,
      senha_hash: senhaHash,
    });

    const usuarioSalvo = await this.usuarioRepository.save(novoUsuario);

    const { senha_hash, ...usuarioSemSenha } = usuarioSalvo;

    return usuarioSemSenha;
  }

  async login(dados: LoginDto) {
  const usuario = await this.usuarioRepository
    .createQueryBuilder('usuario')
    .addSelect('usuario.senha_hash')
    .where('usuario.email = :email', { email: dados.email })
    .getOne();

  if (!usuario || !usuario.ativo) {
    throw new UnauthorizedException('E-mail ou senha inválidos.');
  }

  const senhaCorreta = await bcrypt.compare(
    dados.senha,
    usuario.senha_hash,
  );

  if (!senhaCorreta) {
    throw new UnauthorizedException('E-mail ou senha inválidos.');
  }

  const token = await this.jwtService.signAsync({
    sub: usuario.id_usuario,
    email: usuario.email,
  });

  return {
    access_token: token,
    usuario: {
      id_usuario: usuario.id_usuario,
      nome: usuario.nome,
      email: usuario.email,
    },
  };
}
   async meusDados(idUsuario: string) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id_usuario: idUsuario },
    });
    if (!usuario) throw new NotFoundException('Usuário não encontrado.');

    const perfis = await this.usuarioRepository.query(
      `SELECT p.id_perfil, p.nome
         FROM usuario_perfil up
         JOIN perfil p ON p.id_perfil = up.id_perfil
        WHERE up.id_usuario = $1`,
      [idUsuario],
    );

    return {
      id_usuario: usuario.id_usuario,
      nome: usuario.nome,
      email: usuario.email,
      perfis,
    };
  }
}