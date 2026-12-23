import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type {
  ProductFilters,
  ProductRepository,
} from '../domain/product.repository';
import type { Product } from '../domain/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @Inject('ProductRepository')
    private readonly repo: ProductRepository,
  ) {}

  create(product: Partial<Product>): Promise<Product> {
    return this.repo.create(product as Product);
  }

  async findAll(filters: ProductFilters = {}) {
    const { page = 1, limit = 10 } = filters;
    const { data, total } = await this.repo.findAll(filters);
    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit) || 1,
        limit,
      },
    };
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.repo.findById(id);
    if (!product)
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    return product;
  }

  getBestSellers(limit?: number): Promise<Product[]> {
    return this.repo.findBestSellers(limit);
  }

  getRelated(productId: number, limit?: number): Promise<Product[]> {
    return this.repo.findRelated(productId, limit);
  }

  update(id: number, product: Partial<Product>): Promise<Product> {
    return this.repo.update(id, product);
  }

  remove(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
