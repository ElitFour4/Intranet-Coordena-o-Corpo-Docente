import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class AtualizarDocumentoDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titulo?: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  arquivo_url?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  categoria?: string;
}
