import { IsNotEmpty, IsString } from 'class-validator';

export class AtualizarAtaDto {
  @IsString()
  @IsNotEmpty()
  conteudo: string;
}
