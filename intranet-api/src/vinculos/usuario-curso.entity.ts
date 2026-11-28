import { Entity, PrimaryColumn } from 'typeorm';

@Entity('usuario_curso')
export class UsuarioCurso {
  @PrimaryColumn('uuid')
  id_usuario: string;

  @PrimaryColumn('uuid')
  id_curso: string;

  @PrimaryColumn('uuid')
  id_funcao: string;
}
