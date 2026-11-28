import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { Funcao } from './funcao.entity.js';
import { FuncoesController } from './funcoes.controller.js';
import { FuncoesService } from './funcoes.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Funcao]), JwtSharedModule],
  controllers: [FuncoesController],
  providers: [FuncoesService],
})
export class FuncoesModule {}
