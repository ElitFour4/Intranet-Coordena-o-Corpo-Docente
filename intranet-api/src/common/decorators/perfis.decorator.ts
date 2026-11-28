import { SetMetadata } from '@nestjs/common';

export const PERFIS_KEY = 'perfis_permitidos';
export const Perfis = (...nomes: string[]) => SetMetadata(PERFIS_KEY, nomes);

// Perfis que podem criar, editar e apagar
export const PODE_EDITAR = ['Coordenação', 'Secretaria'];