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
import { JwtAuthGuard } from '../usuarios/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../common/interfaces/authenticated-user.interface.js';
import { ReunioesService } from './reunioes.service.js';
import { CriarReuniaoDto } from './dto/criar-reuniao.dto.js';
import { AtualizarReuniaoDto } from './dto/atualizar-reuniao.dto.js';
import { AdicionarParticipanteDto } from './dto/adicionar-participante.dto.js';
import { ConfirmarPresencaDto } from './dto/confirmar-presenca.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Reuniões')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('reunioes')
export class ReunioesController {
  constructor(private readonly service: ReunioesService) {}

  @Perfis(...PODE_EDITAR)
  @Post()
  criar(@Body() dto: CriarReuniaoDto, @CurrentUser() u: AuthenticatedUser) {
    return this.service.criar(dto, u.sub);
  }

  @Get()
  listar(@CurrentUser() u: AuthenticatedUser) {
    return this.service.listarDoUsuario(u.sub);
  }

  @Get(':id')
  buscar(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.buscar(id, u.sub);
  }

  @Perfis(...PODE_EDITAR)
  @Patch(':id')
  atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AtualizarReuniaoDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.atualizar(id, dto, u.sub);
  }

  @Perfis(...PODE_EDITAR)
  @Delete(':id')
  remover(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.remover(id, u.sub);
  }

  @Perfis(...PODE_EDITAR)
  @Post(':id/participantes')
  adicionarParticipante(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AdicionarParticipanteDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.adicionarParticipante(id, dto, u.sub);
  }

  @Get(':id/participantes')
  listarParticipantes(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.listarParticipantes(id, u.sub);
  }

  @Perfis(...PODE_EDITAR)
  @Delete(':id/participantes/:idUsuario')
  removerParticipante(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('idUsuario', ParseUUIDPipe) idUsuario: string,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.removerParticipante(id, idUsuario, u.sub);
  }

  @Patch(':id/presenca')
  confirmarPresenca(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ConfirmarPresencaDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.confirmarPresenca(id, dto, u.sub);
  }
}
