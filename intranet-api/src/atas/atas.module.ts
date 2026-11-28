import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { Ata } from './ata.entity.js';
import { AtasController } from './atas.controller.js';
import { AtasService } from './atas.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Ata]), JwtSharedModule],
  controllers: [AtasController],
  providers: [AtasService],
})
export class AtasModule {}
