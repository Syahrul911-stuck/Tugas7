import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): object {
    return {
      app: '🏫 School Products API',
      version: '1.0.0',
      description: 'API untuk manajemen produk perlengkapan sekolah',
      endpoints: {
        products: 'http://localhost:3000/products',
        available: 'http://localhost:3000/products/available',
        byCategory: 'http://localhost:3000/products/category/:category',
      },
    };
  }

  @Get('ping')
  ping(): object {
    return {
      status: '✅ Server aktif',
      message: 'pong',
      timestamp: new Date().toISOString(),
    };
  }
}