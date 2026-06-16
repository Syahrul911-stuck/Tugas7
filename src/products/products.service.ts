import { Injectable } from '@nestjs/common';

// Interface Product
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  isAvailable: boolean;
  description: string;
  createdAt: Date;
}

@Injectable()
export class ProductsService {
  // ===== DATA DUMMY: Produk Perlengkapan Sekolah =====
  private products: Product[] = [
    {
      id: 1,
      name: 'Buku Tulis Sidu 38 Lembar',
      price: 4500,
      category: 'Alat Tulis',
      stock: 500,
      isAvailable: true,
      description: 'Buku tulis bergaris standar untuk siswa SD hingga SMA',
      createdAt: new Date('2024-01-10'),
    },
    {
      id: 2,
      name: 'Pensil 2B Faber-Castell',
      price: 5000,
      category: 'Alat Tulis',
      stock: 300,
      isAvailable: true,
      description: 'Pensil berkualitas tinggi untuk menulis dan menggambar',
      createdAt: new Date('2024-01-11'),
    },
    {
      id: 3,
      name: 'Tas Sekolah Ransel Polo',
      price: 185000,
      category: 'Tas',
      stock: 50,
      isAvailable: true,
      description: 'Tas ransel kokoh dengan banyak kantong, cocok untuk pelajar',
      createdAt: new Date('2024-01-12'),
    },
    {
      id: 4,
      name: 'Penggaris Plastik 30cm',
      price: 7500,
      category: 'Alat Tulis',
      stock: 200,
      isAvailable: true,
      description: 'Penggaris transparan dengan skala cm dan inci',
      createdAt: new Date('2024-01-13'),
    },
    {
      id: 5,
      name: 'Kalkulator Scientific Casio FX-350',
      price: 175000,
      category: 'Elektronik',
      stock: 0,
      isAvailable: false,
      description: 'Kalkulator ilmiah untuk pelajaran Matematika dan Fisika',
      createdAt: new Date('2024-01-14'),
    },
    {
      id: 6,
      name: 'Seragam Putih Abu-abu (S)',
      price: 120000,
      category: 'Seragam',
      stock: 75,
      isAvailable: true,
      description: 'Seragam SMA bahan katun nyaman, ukuran S',
      createdAt: new Date('2024-01-15'),
    },
    {
      id: 7,
      name: 'Buku Gambar A3',
      price: 18000,
      category: 'Alat Seni',
      stock: 120,
      isAvailable: true,
      description: 'Buku gambar ukuran A3 untuk pelajaran Seni Budaya',
      createdAt: new Date('2024-01-16'),
    },
    {
      id: 8,
      name: 'Cat Air Sakura 12 Warna',
      price: 65000,
      category: 'Alat Seni',
      stock: 0,
      isAvailable: false,
      description: 'Set cat air berkualitas dengan 12 pilihan warna cerah',
      createdAt: new Date('2024-01-17'),
    },
    {
      id: 9,
      name: 'Kotak Pensil Motif Batik',
      price: 35000,
      category: 'Tas',
      stock: 90,
      isAvailable: true,
      description: 'Kotak pensil bermotif batik nusantara, bahan kanvas',
      createdAt: new Date('2024-01-18'),
    },
    {
      id: 10,
      name: 'Jangka Geometri Set Lengkap',
      price: 45000,
      category: 'Alat Tulis',
      stock: 60,
      isAvailable: true,
      description: 'Set jangka lengkap untuk pelajaran Matematika dan Teknik',
      createdAt: new Date('2024-01-19'),
    },
  ];

  // Untuk auto-increment ID
  private nextId = 11;

  // ===== GET ALL PRODUCTS =====
  findAll(): Product[] {
    return this.products;
  }

  // ===== GET PRODUCT BY ID =====
  findOne(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  // ===== GET PRODUCTS BY CATEGORY =====
  findByCategory(category: string): Product[] {
    return this.products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }

  // ===== GET AVAILABLE PRODUCTS (stok > 0 dan isAvailable = true) =====
  findAvailable(): Product[] {
    return this.products.filter((p) => p.stock > 0 && p.isAvailable === true);
  }

  // ===== CREATE NEW PRODUCT =====
  create(data: Omit<Product, 'id' | 'createdAt'>): Product {
    const newProduct: Product = {
      id: this.nextId++,
      ...data,
      createdAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  // ===== UPDATE PRODUCT (partial update) =====
  update(
    id: number,
    updateData: Partial<Omit<Product, 'id' | 'createdAt'>>,
  ): Product | undefined {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return undefined;

    this.products[index] = {
      ...this.products[index],
      ...updateData,
    };
    return this.products[index];
  }

  // ===== DELETE PRODUCT =====
  delete(id: number): boolean {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    return true;
  }
}