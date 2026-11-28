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
import { EventosService } from './eventos.service.js';
import { CriarEventoDto } from './dto/criar-evento.dto.js';
import { AtualizarEventoDto } from './dto/atualizar-evento.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Eventos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('eventos')
export class EventosController {
  constructor(private readonly service: EventosService) {}

  @Perfis(...PODE_EDITAR)
  @Post()
  criar(@Body() dto: CriarEventoDto, @CurrentUser() u: AuthenticatedUser) {
    return this.service.criar(dto, u.sub);
  }

  @Get()
  listar(
    @Query('id_curso', new ParseUUIDPipe({ optional: true })) idCurso?: string,
  ) {
    return this.service.listar(idCurso);
  }

  @Get(':id')
  buscar(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.buscarPorId(id);
  }

  @Perfis(...PODE_EDITAR)
  @Patch(':id')
  atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AtualizarEventoDto,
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
