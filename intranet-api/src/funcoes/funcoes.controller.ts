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
import { FuncoesService } from './funcoes.service.js';
import { CriarFuncaoDto } from './dto/criar-funcao.dto.js';
import { AtualizarFuncaoDto } from './dto/atualizar-funcao.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PerfisGuard } from '../common/guards/perfis.guard.js';
import { Perfis, PODE_EDITAR } from '../common/decorators/perfis.decorator.js';

@ApiTags('Funções')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Controller('funcoes')
export class FuncoesController {
  constructor(private readonly service: FuncoesService) {}

  @Perfis(...PODE_EDITAR)
  @Post()
  criar(@Body() dto: CriarFuncaoDto) {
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
    @Body() dto: AtualizarFuncaoDto,
  ) {
    return this.service.atualizar(id, dto);
  }

  @Perfis(...PODE_EDITAR)
  @Delete(':id')
  remover(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remover(id);
  }
}
