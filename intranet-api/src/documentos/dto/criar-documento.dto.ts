import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CriarDocumentoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titulo: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  // Link do arquivo (ex.: Google Drive, SharePoint, etc.)
  @IsString()
  @IsNotEmpty()
  arquivo_url: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  categoria?: string;
}
