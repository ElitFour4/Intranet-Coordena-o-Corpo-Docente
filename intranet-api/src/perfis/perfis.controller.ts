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
import { PerfisService } from './perfis.service.js';
import { CriarPerfilDto } from './dto/criar-perfil.dto.js';
import { AtualizarPerfilDto } from './dto/atualizar-perfil.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Perfil')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('perfis')
export class PerfisController {
  constructor(private readonly service: PerfisService) {}

  @Perfis(...PODE_EDITAR)
  @Post()
  criar(@Body() dto: CriarPerfilDto) {
    return this.service.criar(dto);
  }

  @Get()
  listar() {
    return this.service.listar();
  }

  @Get(':id')
  buscar(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.buscarPorId(id);
  }

  @Perfis(...PODE_EDITAR)
  @Patch(':id')
  atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AtualizarPerfilDto,
  ) {
    return this.service.atualizar(id, dto);
  }

  @Perfis(...PODE_EDITAR)
  @Delete(':id')
  remover(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remover(id);
  }
}
