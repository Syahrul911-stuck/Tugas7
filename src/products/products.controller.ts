import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductsService, Product } from './products.service';

@Controller('products') // Base route: /products
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // ============================================================
  // GET /products
  // Mendapatkan semua produk sekolah
  // ============================================================
  @Get()
  findAll(): object {
    const data = this.productsService.findAll();
    return {
      status: 'success',
      message: '🏫 Daftar semua produk sekolah',
      total: data.length,
      data,
    };
  }

  // ============================================================
  // GET /products/available
  // Mendapatkan produk yang tersedia (stok > 0 & isAvailable true)
  // PENTING: endpoint ini harus di atas /:id agar tidak bentrok!
  // ============================================================
  @Get('available')
  findAvailable(): object {
    const data = this.productsService.findAvailable();
    return {
      status: 'success',
      message: '✅ Produk yang tersedia / ready stock',
      total: data.length,
      data,
    };
  }

  // ============================================================
  // GET /products/category/:category
  // Filter produk berdasarkan kategori
  // ============================================================
  @Get('category/:category')
  findByCategory(@Param('category') category: string): object {
    const data = this.productsService.findByCategory(category);
    if (data.length === 0) {
      return {
        status: 'not_found',
        message: `❌ Tidak ada produk dalam kategori "${category}"`,
        data: [],
      };
    }
    return {
      status: 'success',
      message: `📂 Produk kategori: ${category}`,
      total: data.length,
      data,
    };
  }

  // ============================================================
  // GET /products/:id
  // Mendapatkan produk berdasarkan ID
  // ============================================================
  @Get(':id')
  findOne(@Param('id') id: string): object {
    const product = this.productsService.findOne(parseInt(id));
    if (!product) {
      return {
        status: 'not_found',
        message: `❌ Produk dengan ID ${id} tidak ditemukan`,
        data: null,
      };
    }
    return {
      status: 'success',
      message: `✅ Detail produk ID ${id}`,
      data: product,
    };
  }

  // ============================================================
  // POST /products
  // Menambah produk baru
  // ============================================================
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: Omit<Product, 'id' | 'createdAt'>): object {
    // Validasi sederhana
    if (!body.name) {
      return { status: 'error', message: '❌ Nama produk wajib diisi' };
    }
    if (!body.price || body.price <= 0) {
      return { status: 'error', message: '❌ Harga produk harus lebih dari 0' };
    }
    if (!body.category) {
      return { status: 'error', message: '❌ Kategori produk wajib diisi' };
    }

    const newProduct = this.productsService.create(body);
    return {
      status: 'success',
      message: '🎉 Produk baru berhasil ditambahkan!',
      data: newProduct,
    };
  }

  // ============================================================
  // PUT /products/:id
  // Mengupdate produk berdasarkan ID (partial update)
  // ============================================================
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<Omit<Product, 'id' | 'createdAt'>>,
  ): object {
    const updatedProduct = this.productsService.update(
      parseInt(id),
      updateData,
    );
    if (!updatedProduct) {
      return {
        status: 'not_found',
        message: `❌ Produk dengan ID ${id} tidak ditemukan`,
        data: null,
      };
    }
    return {
      status: 'success',
      message: `✏️ Produk ID ${id} berhasil diupdate!`,
      data: updatedProduct,
    };
  }

  // ============================================================
  // DELETE /products/:id
  // Menghapus produk berdasarkan ID
  // ============================================================
  @Delete(':id')
  delete(@Param('id') id: string): object {
    const deleted = this.productsService.delete(parseInt(id));
    if (!deleted) {
      return {
        status: 'not_found',
        message: `❌ Produk dengan ID ${id} tidak ditemukan`,
        data: null,
      };
    }
    return {
      status: 'success',
      message: `🗑️ Produk ID ${id} berhasil dihapus!`,
    };
  }
}