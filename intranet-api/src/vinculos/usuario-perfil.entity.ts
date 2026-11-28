import { Entity, PrimaryColumn } from 'typeorm';

@Entity('usuario_perfil')
export class UsuarioPerfil {
  @PrimaryColumn('uuid')
  id_usuario: string;

  @PrimaryColumn('uuid')
  id_perfil: string;
}
