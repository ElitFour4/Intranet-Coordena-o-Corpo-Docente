import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CriarAtaDto {
  @IsUUID()
  id_reuniao: string;

  @IsString()
  @IsNotEmpty()
  conteudo: string;
}
