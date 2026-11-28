import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('aviso_leitura')
export class AvisoLeitura {
  @PrimaryColumn('uuid')
  id_usuario: string;

  @PrimaryColumn('uuid')
  id_aviso: string;

  @Column({ type: 'timestamptz', nullable: true })
  data_leitura: Date | null;
}
