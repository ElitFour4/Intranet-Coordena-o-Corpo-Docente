import { randomUUID } from 'node:crypto';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity('documento')
export class Documento {
  @PrimaryColumn('uuid')
  id_documento: string = randomUUID();

  @Column({ type: 'varchar', length: 200 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descricao: string | null;

  @Column({ type: 'text' })
  arquivo_url: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  categoria: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  data_publicacao: Date;

  @Column({ type: 'uuid', nullable: true })
  id_autor: string | null;
}
