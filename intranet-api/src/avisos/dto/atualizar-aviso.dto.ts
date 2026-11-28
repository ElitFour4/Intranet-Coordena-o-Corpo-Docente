import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class AtualizarAvisoDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titulo?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  conteudo?: string;

  @IsOptional()
  @IsDateString()
  data_expiracao?: string;

  @IsOptional()
  @IsUUID()
  id_curso?: string;
}
