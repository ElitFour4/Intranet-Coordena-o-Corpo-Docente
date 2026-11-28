import { randomUUID } from 'node:crypto';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity('reuniao')
export class Reuniao {
  @PrimaryColumn('uuid')
  id_reuniao: string = randomUUID();

  @Column({ type: 'varchar', length: 200 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descricao: string | null;

  @Column({ type: 'text', nullable: true })
  pauta: string | null;

  @Column({ type: 'timestamptz' })
  data_inicio: Date;

  @Column({ type: 'timestamptz' })
  data_fim: Date;

  @Column({ type: 'varchar', length: 200, nullable: true })
  local: string | null;

  @Column({ type: 'text', nullable: true })
  link_reuniao: string | null;

  @Column({ type: 'varchar', length: 20, default: 'agendada' })
  status: string;

  // Organizador da reunião (vem do token)
  @Column({ type: 'uuid' })
  id_usuario: string;

  @CreateDateColumn({ type: 'timestamptz' })
  data_criacao: Date;
}
