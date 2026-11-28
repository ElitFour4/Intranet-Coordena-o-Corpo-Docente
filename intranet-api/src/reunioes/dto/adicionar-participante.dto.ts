import { IsUUID } from 'class-validator';

export class AdicionarParticipanteDto {
  @IsUUID()
  id_usuario: string;
}
