import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS untuk akses dari frontend
  app.enableCors();

  // Global prefix opsional
  // app.setGlobalPrefix('api');

  await app.listen(3000);
  console.log('🏫 School Products API berjalan di: http://localhost:3000');
}
bootstrap();