import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { SizeRepository } from '../../domain/size.repository';
import { Size } from '../../domain/size.entity';

@Injectable()
export class PrismaSizeRepository implements SizeRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(size: Size): Promise<Size> {
    return this.prisma.talla.create({ data: size });
  }

  async findAll(): Promise<Size[]> {
    return this.prisma.talla.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findById(id: number): Promise<Size | null> {
    return this.prisma.talla.findUnique({ where: { id } });
  }

  async update(id: number, size: Partial<Size>): Promise<Size> {
    return this.prisma.talla.update({
      where: { id },
      data: size,
    });
  }

  async delete(id: number): Promise<void> {
    await this.prisma.talla.delete({ where: { id } });
  }
}
