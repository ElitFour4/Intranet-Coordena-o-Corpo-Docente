import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AvisosService } from './avisos.service.js';
import { CriarAvisoDto } from './dto/criar-aviso.dto.js';
import { AtualizarAvisoDto } from './dto/atualizar-aviso.dto.js';
import { JwtAuthGuard } from '../usuarios/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../common/interfaces/authenticated-user.interface.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Avisos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('avisos')
export class AvisosController {
  constructor(private readonly avisosService: AvisosService) {}

  @Perfis(...PODE_EDITAR)
  @Post()
  criar(@Body() dto: CriarAvisoDto, @CurrentUser() usuario: AuthenticatedUser) {
    return this.avisosService.criar(dto, usuario.sub);
  }

  @Get()
  listar() {
    return this.avisosService.listar();
  }

  @Get(':id')
  buscar(@Param('id', ParseUUIDPipe) id: string) {
    return this.avisosService.buscarPorId(id);
  }

  @Perfis(...PODE_EDITAR)
  @Post(':id/leitura')
  marcarComoLido(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ) {
    return this.avisosService.marcarComoLido(id, usuario.sub);
  }

  @Perfis(...PODE_EDITAR)
  @Patch(':id')
  atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AtualizarAvisoDto,
    @CurrentUser() usuario: AuthenticatedUser,
  ) {
    return this.avisosService.atualizar(id, dto, usuario.sub);
  }

  @Perfis(...PODE_EDITAR)
  @Delete(':id')
  remover(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ) {
    return this.avisosService.remover(id, usuario.sub);
  }
}
