import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { InventoryRepository } from '../domain/inventory.repository';

@Injectable()
export class InventoryService {
  constructor(
    @Inject('InventoryRepository')
    private readonly repo: InventoryRepository,
  ) {}

  async create(data: {
    productoId: number;
    colorId: number;
    tallaId: number;
    stock: number;
    stockMinimo: number;
    precio: number;
  }) {
    try {
      return await this.repo.create(data);
    } catch {
      throw new ConflictException(
        'Ya existe un registro de inventario para esa combinación producto/color/talla',
      );
    }
  }

  findAll() {
    return this.repo.findAll();
  }

  async findOne(id: number) {
    const inv = await this.repo.findById(id);
    if (!inv)
      throw new NotFoundException(`Inventario con ID ${id} no encontrado`);
    return inv;
  }

  findByProduct(productoId: number) {
    return this.repo.findByProduct(productoId);
  }

  findLowStock() {
    return this.repo.findLowStock();
  }

  async update(
    id: number,
    stock: number,
    stockMinimo?: number,
    precio?: number,
  ) {
    const inv = await this.findOne(id);
    if (stock < 0)
      throw new BadRequestException('El stock no puede ser negativo');
    const updated = await this.repo.update(id, stock, stockMinimo, precio);
    if (stock !== inv.stock) {
      await this.repo.logMovement({
        inventarioId: id,
        tipo: stock > inv.stock ? 'INGRESO' : 'EGRESO',
        cantidad: Math.abs(stock - inv.stock),
        stockAntes: inv.stock,
        stockDespues: stock,
        referencia: 'AJUSTE-MANUAL',
      });
    }
    return updated;
  }

  getMovements(inventarioId: number) {
    return this.repo.getMovements(inventarioId);
  }

  /**
   * Elimina un registro de inventario solo si no tiene stock ni historial.
   * Si ya tuvo movimientos, se conserva para no perder el kardex: en ese caso
   * lo correcto es dejar el stock en 0 desde el ajuste manual.
   */
  async remove(id: number) {
    const inv = await this.findOne(id);
    if (inv.stock > 0) {
      throw new ConflictException(
        'No se puede eliminar: la variante todavía tiene stock. Ajusta el stock a 0 primero.',
      );
    }
    const movimientos = await this.repo.countMovements(id);
    if (movimientos > 0) {
      throw new ConflictException(
        'No se puede eliminar: la variante tiene movimientos registrados en el kardex.',
      );
    }
    await this.repo.remove(id);
    return { id, eliminado: true };
  }
}
