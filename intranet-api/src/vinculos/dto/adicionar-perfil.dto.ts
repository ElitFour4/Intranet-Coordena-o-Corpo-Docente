import { IsUUID } from 'class-validator';

export class AdicionarPerfilDto {
  @IsUUID()
  id_perfil: string;
}
