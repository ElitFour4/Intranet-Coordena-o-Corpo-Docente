import { randomUUID } from 'node:crypto';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('curso')
export class Curso {
  @PrimaryColumn('uuid')
  id_curso: string = randomUUID();

  @Column({ type: 'varchar', length: 150 })
  nome: string;

  @Column({ type: 'varchar', length: 30, nullable: true, unique: true })
  codigo: string | null;
}
