import { randomUUID } from 'node:crypto';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('perfil')
export class Perfil {
  @PrimaryColumn('uuid')
  id_perfil: string = randomUUID();

  @Column({ type: 'varchar', length: 50 })
  nome: string;
}
