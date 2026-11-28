import { IsUUID } from 'class-validator';

export class AdicionarCursoDto {
  @IsUUID()
  id_curso: string;

  @IsUUID()
  id_funcao: string;
}
