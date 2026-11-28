import { BadRequestException, ConflictException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

// Converte erros comuns do PostgreSQL em respostas HTTP amigáveis
export function tratarErroBanco(erro: unknown): never {
  if (erro instanceof QueryFailedError) {
    const driverError = erro.driverError as unknown as { code?: string };

    if (driverError?.code === '23505') {
      throw new ConflictException('Já existe um registro com esses dados.');
    }
    if (driverError?.code === '23503') {
      throw new BadRequestException(
        'Referência inválida: algum ID informado não existe ou o registro está em uso.',
      );
    }
    if (driverError?.code === '23514') {
      throw new BadRequestException('Algum valor informado não é permitido.');
    }
  }
  throw erro;
}
