import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { Reuniao } from './reuniao.entity.js';
import { ParticipanteReuniao } from './participante-reuniao.entity.js';
import { ReunioesController } from './reunioes.controller.js';
import { ReunioesService } from './reunioes.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Reuniao, ParticipanteReuniao]),
    JwtSharedModule,
  ],
  controllers: [ReunioesController],
  providers: [ReunioesService],
})
export class ReunioesModule {}
