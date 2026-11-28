import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { Curso } from './curso.entity.js';
import { CursosController } from './cursos.controller.js';
import { CursosService } from './cursos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Curso]), JwtSharedModule],
  controllers: [CursosController],
  providers: [CursosService],
})
export class CursosModule {}
