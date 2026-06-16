import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [ProductsModule], // Daftarkan ProductsModule di sini
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}