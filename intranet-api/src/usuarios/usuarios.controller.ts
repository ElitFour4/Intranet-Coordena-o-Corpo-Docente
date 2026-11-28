import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UsuariosService } from './usuarios.service.js';
import { CriarUsuarioDto } from './criar-usuario.dto.js';
import { LoginDto } from './login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../common/interfaces/authenticated-user.interface.js';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Usuarios')
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, PerfisGuard)
  @Get()
  listarUsuarios() {
    return this.usuariosService.listarTodos();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('me')
  meusDados(@CurrentUser() usuario: AuthenticatedUser) {
    return this.usuariosService.meusDados(usuario.sub);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, PerfisGuard)
  @Perfis(...PODE_EDITAR)
  @Post()
  criarUsuario(@Body() dados: CriarUsuarioDto) {
    return this.usuariosService.criar(dados);
  }

  @Post('login')
  login(@Body() dados: LoginDto) {
    return this.usuariosService.login(dados);
  }
}