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
import { DocumentosService } from './documentos.service.js';
import { CriarDocumentoDto } from './dto/criar-documento.dto.js';
import { AtualizarDocumentoDto } from './dto/atualizar-documento.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Documentos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('documentos')
export class DocumentosController {
  constructor(private readonly service: DocumentosService) {}

  @Perfis()
  @Post(...PODE_EDITAR)
  criar(@Body() dto: CriarDocumentoDto, @CurrentUser() u: AuthenticatedUser) {
    return this.service.criar(dto, u.sub);
  }

  // GET /documentos  ou  GET /documentos?categoria=Politicas
  @Get()
  listar(@Query('categoria') categoria?: string) {
    return this.service.listar(categoria);
  }

  @Get(':id')
  buscar(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.buscarPorId(id);
  }

  @Perfis(...PODE_EDITAR)
  @Patch(':id')
  atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AtualizarDocumentoDto,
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
