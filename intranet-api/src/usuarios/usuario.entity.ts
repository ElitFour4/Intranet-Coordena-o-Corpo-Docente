
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity({ name: 'usuario' })
export class Usuario {
  @PrimaryGeneratedColumn('uuid', { name: 'id_usuario' })
  id_usuario: string;

  @Column({ type: 'varchar', length: 150 })
  nome: string;

  @Column({ type: 'varchar', length: 150, unique: true })
  email: string;

  @Column({ type: 'text', select: false })
  senha_hash: string;

  @Column({ type: 'boolean', default: true, nullable: true })
  ativo: boolean;

  @CreateDateColumn({
    name: 'data_criacao',
    type: 'timestamptz',
    nullable: true,
  })
  data_criacao: Date;
}
