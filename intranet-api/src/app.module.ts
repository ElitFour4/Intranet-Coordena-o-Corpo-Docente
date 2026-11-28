import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { AvisosModule } from './avisos/avisos.module.js';
import { CursosModule } from './cursos/cursos.module.js';
import { FuncoesModule } from './funcoes/funcoes.module.js';
import { PerfisModule } from './perfis/perfis.module.js';
import { ReunioesModule } from './reunioes/reunioes.module.js';
import { AtasModule } from './atas/atas.module.js';
import { DocumentosModule } from './documentos/documentos.module.js';
import { EventosModule } from './eventos/eventos.module.js';
import { VinculosModule } from './vinculos/vinculos.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'intranet-api',
    }),

       TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService): TypeOrmModuleOptions => {
        const url = config.get<string>('DATABASE_URL');
        const usarSsl = config.get<string>('DB_SSL') === 'true';

        return {
          type: 'postgres',
          ...(url
            ? { url }
            : {
                host: config.getOrThrow<string>('DB_HOST'),
                port: Number(config.getOrThrow<string>('DB_PORT')),
                username: config.getOrThrow<string>('DB_USERNAME'),
                password: config.getOrThrow<string>('DB_PASSWORD'),
                database: config.getOrThrow<string>('DB_DATABASE'),
              }),
          ssl: usarSsl ? { rejectUnauthorized: false } : false,
          autoLoadEntities: true,
          synchronize: false,
        };
      },
    }),
    UsuariosModule,
    AvisosModule,
    CursosModule,
    FuncoesModule,
    PerfisModule,
    ReunioesModule,
    AtasModule,
    DocumentosModule,
    EventosModule,
    VinculosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}