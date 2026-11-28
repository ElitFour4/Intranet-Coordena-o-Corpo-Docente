import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class AppService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async getStatus() {
    let banco = 'desconectado';
    try {
      await this.dataSource.query('SELECT 1');
      banco = 'conectado';
    } catch {
      // mantém "desconectado"
    }

    return {
      mensagem: 'API da Intranet funcionando!',
      banco,
      uptime_segundos: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }
}