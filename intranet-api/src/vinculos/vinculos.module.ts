import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtSharedModule } from '../common/auth/jwt-shared.module.js';
import { UsuarioPerfil } from './usuario-perfil.entity.js';
import { UsuarioCurso } from './usuario-curso.entity.js';
import { VinculosController } from './vinculos.controller.js';
import { VinculosService } from './vinculos.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([UsuarioPerfil, UsuarioCurso]),
    JwtSharedModule,
  ],
  controllers: [VinculosController],
  providers: [VinculosService],
})
export class VinculosModule {}
