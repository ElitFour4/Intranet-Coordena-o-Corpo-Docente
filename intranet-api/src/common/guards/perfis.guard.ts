import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { PERFIS_KEY } from '../decorators/perfis.decorator.js';

// ignora acentos, espaços e maiúsculas: "Coordenação" = "coordenacao"
const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toUpperCase();

@Injectable()
export class PerfisGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly dataSource: DataSource,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const permitidos = this.reflector.getAllAndOverride<string[]>(
      PERFIS_KEY,
      [context.getHandler(), context.getClass()],
    );

    // rota sem @Perfis: qualquer usuário logado pode (leitura)
    if (!permitidos || permitidos.length === 0) return true;

    const { user } = context.switchToHttp().getRequest();

    const linhas: { nome: string }[] = await this.dataSource.query(
      `SELECT p.nome
         FROM usuario_perfil up
         JOIN perfil p ON p.id_perfil = up.id_perfil
        WHERE up.id_usuario = $1`,
      [user.sub],
    );

    const meus = linhas.map((l) => normalizar(l.nome));
    const autorizado = permitidos.some((p) => meus.includes(normalizar(p)));

    if (!autorizado) {
      throw new ForbiddenException(
        'Seu perfil tem acesso somente para consulta.',
      );
    }

    return true;
  }
}