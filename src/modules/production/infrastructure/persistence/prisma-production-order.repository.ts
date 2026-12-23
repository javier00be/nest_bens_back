import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { buscarVariante } from 'src/prisma/buscar-variante';
import { moverStock } from 'src/prisma/mover-stock';
import { ProductionOrderRepository } from '../../domain/production-order.repository';
import { ProductionOrder } from '../../domain/production-order.entity';

const ORDER_INCLUDE = {
  producto: { select: { id: true, nombre: true } },
  talla: { select: { id: true, nombre: true } },
  color: { select: { id: true, nombre: true } },
  usuario: { select: { id: true, correo: true } },
};

@Injectable()
export class PrismaProductionOrderRepository implements ProductionOrderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(order: ProductionOrder): Promise<ProductionOrder> {
    const variante = await buscarVariante(
      this.prisma,
      order.productoId,
      order.tallaId,
      order.colorId,
    );
    return this.prisma.ordenProduccion.create({
      data: {
        productoId: order.productoId,
        tallaId: variante.tallaId,
        colorId: variante.colorId,
        cantidadPlanificada: order.cantidadPlanificada,
        cantidadProducida: 0,
        estado: 'PENDIENTE',
        usuarioId: order.usuarioId ?? null,
        observaciones: order.observaciones ?? null,
      },
      include: ORDER_INCLUDE,
    }) as unknown as ProductionOrder;
  }

  async findAll(): Promise<ProductionOrder[]> {
    return this.prisma.ordenProduccion.findMany({
      include: ORDER_INCLUDE,
      orderBy: { createdAt: 'desc' },
    }) as unknown as ProductionOrder[];
  }

  async findById(id: number): Promise<ProductionOrder | null> {
    return this.prisma.ordenProduccion.findUnique({
      where: { id },
      include: ORDER_INCLUDE,
    }) as unknown as ProductionOrder | null;
  }

  async start(id: number): Promise<ProductionOrder> {
    return this.prisma.ordenProduccion.update({
      where: { id },
      data: { estado: 'EN_PROCESO', fechaInicio: new Date() },
      include: ORDER_INCLUDE,
    }) as unknown as ProductionOrder;
  }

  async complete(id: number, cantidadProducida: number): Promise<ProductionOrder> {
    return this.prisma.$transaction(async (tx) => {
      // 1. Cargar la orden con la receta completa del producto
      const orden = await tx.ordenProduccion.findUnique({
        where: { id },
        include: {
          producto: {
            include: {
              receta: { include: { articulo: true } },
            },
          },
        },
      });

      if (!orden) throw new NotFoundException(`Orden ${id} no encontrada`);

      // 2. Verificar disponibilidad de materiales
      for (const item of orden.producto.receta) {
        const necesario = Number(item.cantidad) * cantidadProducida;
        const disponible = Number(item.articulo.cantidad);
        if (disponible < necesario) {
          throw new BadRequestException(
            `Material insuficiente: "${item.articulo.nombre}". ` +
            `Disponible: ${disponible} ${item.articulo.unidad}, ` +
            `necesario: ${necesario} ${item.articulo.unidad}`,
          );
        }
      }

      // 3. Descontar materiales del stock de artículos
      for (const item of orden.producto.receta) {
        const necesario = Number(item.cantidad) * cantidadProducida;
        const { count } = await tx.articulo.updateMany({
          where: { id: item.articuloId, cantidad: { gte: necesario } },
          data: { cantidad: { decrement: necesario } },
        });
        if (count === 0) {
          throw new BadRequestException(`Material insuficiente: "${item.articulo.nombre}".`);
        }
      }

      // 4. Agregar stock al inventario de la variante producida
      const inventario = await buscarVariante(tx, orden.productoId, orden.tallaId, orden.colorId);
      await moverStock(tx, inventario.id, cantidadProducida, 'INGRESO', `PRODUCCION-${id}`);

      // 5. Cerrar la orden de producción
      return tx.ordenProduccion.update({
        where: { id },
        data: {
          cantidadProducida,
          estado: 'COMPLETADO',
          fechaFin: new Date(),
        },
        include: ORDER_INCLUDE,
      }) as unknown as ProductionOrder;
    });
  }

  async cancel(id: number): Promise<ProductionOrder> {
    return this.prisma.ordenProduccion.update({
      where: { id },
      data: { estado: 'CANCELADO' },
      include: ORDER_INCLUDE,
    }) as unknown as ProductionOrder;
  }
}
