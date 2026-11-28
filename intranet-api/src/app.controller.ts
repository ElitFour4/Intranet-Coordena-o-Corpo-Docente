import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller('intranet')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getStatus() {
    return this.appService.getStatus();
  }
}