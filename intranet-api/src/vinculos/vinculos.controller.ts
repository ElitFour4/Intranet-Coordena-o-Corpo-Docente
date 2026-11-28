import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../usuarios/guards/jwt-auth.guard.js';
import { VinculosService } from './vinculos.service.js';
import { AdicionarPerfilDto } from './dto/adicionar-perfil.dto.js';
import { AdicionarCursoDto } from './dto/adicionar-curso.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Vinculos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('usuarios')
export class VinculosController {
  constructor(private readonly service: VinculosService) {}

  @Perfis(...PODE_EDITAR)
  @Post(':id/perfis')
  adicionarPerfil(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AdicionarPerfilDto,
  ) {
    return this.service.adicionarPerfil(id, dto);
  }

  @Get(':id/perfis')
  listarPerfis(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.listarPerfis(id);
  }

  @Perfis(...PODE_EDITAR)
  @Delete(':id/perfis/:idPerfil')
  removerPerfil(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('idPerfil', ParseUUIDPipe) idPerfil: string,
  ) {
    return this.service.removerPerfil(id, idPerfil);
  }

  @Perfis(...PODE_EDITAR)
  @Post(':id/cursos')
  adicionarCurso(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AdicionarCursoDto,
  ) {
    return this.service.adicionarCurso(id, dto);
  }

  @Get(':id/cursos')
  listarCursos(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.listarCursos(id);
  }

  @Perfis(...PODE_EDITAR)
  @Delete(':id/cursos/:idCurso/funcoes/:idFuncao')
  removerCurso(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('idCurso', ParseUUIDPipe) idCurso: string,
    @Param('idFuncao', ParseUUIDPipe) idFuncao: string,
  ) {
    return this.service.removerCurso(id, idCurso, idFuncao);
  }
}
