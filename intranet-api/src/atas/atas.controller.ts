import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../usuarios/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../common/interfaces/authenticated-user.interface.js';
import { AtasService } from './atas.service.js';
import { CriarAtaDto } from './dto/criar-ata.dto.js';
import { AtualizarAtaDto } from './dto/atualizar-ata.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('atas')
export class AtasController {
  constructor(private readonly service: AtasService) {}

  @Perfis(...PODE_EDITAR)
  @Post()
  criar(@Body() dto: CriarAtaDto, @CurrentUser() u: AuthenticatedUser) {
    return this.service.criar(dto, u.sub);
  }

  // GET /atas  ou  GET /atas?id_reuniao=<uuid>
  @Get()
  listar(
    @Query('id_reuniao', new ParseUUIDPipe({ optional: true }))
    idReuniao?: string,
  ) {
    return this.service.listar(idReuniao);
  }

  @Get(':id')
  buscar(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.buscarPorId(id);
  }

  @Perfis(...PODE_EDITAR)
  @Patch(':id')
  atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AtualizarAtaDto,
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
}
