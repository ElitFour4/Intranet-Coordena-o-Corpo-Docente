import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('participante_reuniao')
export class ParticipanteReuniao {
  @PrimaryColumn('uuid')
  id_reuniao: string;

  @PrimaryColumn('uuid')
  id_usuario: string;

  @Column({ type: 'boolean', default: false })
  confirmou_presenca: boolean;
}
