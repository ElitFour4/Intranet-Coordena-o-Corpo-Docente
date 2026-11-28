import { IsBoolean } from 'class-validator';

export class ConfirmarPresencaDto {
  @IsBoolean()
  confirmou_presenca: boolean;
}
