import { randomUUID } from 'node:crypto';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity('aviso')
export class Aviso {
  // O UUID é gerado pela aplicação (não depende de default no banco)
  @PrimaryColumn('uuid')
  id_aviso: string = randomUUID();

  @Column({ type: 'varchar', length: 200 })
  titulo: string;

  @Column({ type: 'text' })
  conteudo: string;

  @CreateDateColumn({ type: 'timestamptz' })
  data_publicacao: Date;

  @Column({ type: 'timestamptz', nullable: true })
  data_expiracao: Date | null;

  @Column({ type: 'uuid', nullable: true })
  id_autor: string | null;

  @Column({ type: 'uuid', nullable: true })
  id_curso: string | null;
}
