import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { EventoCalendario } from './evento-calendario.entity.js';
import { EventosController } from './eventos.controller.js';
import { EventosService } from './eventos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([EventoCalendario]), JwtSharedModule],
  controllers: [EventosController],
  providers: [EventosService],
})
export class EventosModule {}
