import { randomUUID } from 'node:crypto';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('funcao')
export class Funcao {
  @PrimaryColumn('uuid')
  id_funcao: string = randomUUID();

  @Column({ type: 'varchar', length: 150 })
  nome: string;

  @Column({ type: 'varchar', length: 30, nullable: true, unique: true })
  codigo: string | null;
}
