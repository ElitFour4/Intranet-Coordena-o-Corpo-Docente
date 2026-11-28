import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CriarPerfilDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  nome: string;
}
