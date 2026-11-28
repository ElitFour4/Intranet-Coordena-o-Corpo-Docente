import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class AtualizarPerfilDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  nome?: string;
}
