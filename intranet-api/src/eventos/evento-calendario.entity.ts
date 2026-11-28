import { randomUUID } from 'node:crypto';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('evento_calendario')
export class EventoCalendario {
  @PrimaryColumn('uuid')
  id_evento: string = randomUUID();

  @Column({ type: 'varchar', length: 200 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descricao: string | null;

  @Column({ type: 'timestamptz' })
  data_inicio: Date;

  @Column({ type: 'timestamptz', nullable: true })
  data_fim: Date | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  tipo: string | null;

  @Column({ type: 'uuid', nullable: true })
  id_criador: string | null;

  @Column({ type: 'uuid', nullable: true })
  id_curso: string | null;
}
