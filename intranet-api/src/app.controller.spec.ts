import { Test, TestingModule } from '@nestjs/testing';
import { getDataSourceToken } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: getDataSourceToken(),
          useValue: { query: async () => [{}] },
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  it('deve retornar o status da API', async () => {
    const status = await appController.getStatus();
    expect(status.mensagem).toBe('API da Intranet funcionando!');
    expect(status.banco).toBe('conectado');
  });
});