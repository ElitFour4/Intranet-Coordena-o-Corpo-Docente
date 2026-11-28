import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { Aviso } from './aviso.entity.js';
import { AvisoLeitura } from './aviso-leitura.entity.js';
import { AvisosController } from './avisos.controller.js';
import { AvisosService } from './avisos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Aviso, AvisoLeitura]), JwtSharedModule],
  controllers: [AvisosController],
  providers: [AvisosService],
})
export class AvisosModule {}
