import type { Prisma } from '@prisma/client';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { SupplierRepository } from '../../domain/supplier.repository';
import { Supplier } from '../../domain/supplier.entity';

@Injectable()
export class PrismaSupplierRepository implements SupplierRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(supplier: Supplier): Promise<Supplier> {
    return this.prisma.proveedor.create({
      data: supplier as Prisma.ProveedorUncheckedCreateInput,
    });
  }

  async findAll(): Promise<Supplier[]> {
    return this.prisma.proveedor.findMany();
  }

  async findById(id: number): Promise<Supplier | null> {
    return this.prisma.proveedor.findUnique({ where: { id } });
  }

  async findByDocumento(documento: string): Promise<Supplier | null> {
    return this.prisma.proveedor.findUnique({ where: { documento } });
  }

  async findByEmail(correo: string): Promise<Supplier | null> {
    return this.prisma.proveedor.findUnique({ where: { correo } });
  }

  async update(id: number, supplier: Partial<Supplier>): Promise<Supplier> {
    return this.prisma.proveedor.update({
      where: { id },
      data: supplier,
    });
  }

  async delete(id: number): Promise<void> {
    await this.prisma.proveedor.delete({ where: { id } });
  }
}
