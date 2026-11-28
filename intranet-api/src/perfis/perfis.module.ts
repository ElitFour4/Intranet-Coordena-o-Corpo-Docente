import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { Perfil } from './perfil.entity.js';
import { PerfisController } from './perfis.controller.js';
import { PerfisService } from './perfis.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Perfil]), JwtSharedModule],
  controllers: [PerfisController],
  providers: [PerfisService],
})
export class PerfisModule {}
