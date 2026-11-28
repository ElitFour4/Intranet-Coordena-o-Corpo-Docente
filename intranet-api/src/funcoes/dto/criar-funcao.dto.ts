import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CriarFuncaoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nome: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  codigo?: string;
}
