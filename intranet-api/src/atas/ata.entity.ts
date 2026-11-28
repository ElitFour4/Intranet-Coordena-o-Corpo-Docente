import { randomUUID } from 'node:crypto';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity('ata')
export class Ata {
  @PrimaryColumn('uuid')
  id_ata: string = randomUUID();

  @Column({ type: 'uuid' })
  id_reuniao: string;

  @Column({ type: 'text' })
  conteudo: string;

  @CreateDateColumn({ type: 'timestamptz' })
  data_criacao: Date;

  // Quem registrou a ata (vem do token)
  @Column({ type: 'uuid' })
  id_responsavel: string;
}
