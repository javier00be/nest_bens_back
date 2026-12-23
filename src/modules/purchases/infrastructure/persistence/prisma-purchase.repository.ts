import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import type { Prisma } from '@prisma/client';
import { buscarVariante } from 'src/prisma/buscar-variante';
import { moverStock } from 'src/prisma/mover-stock';
import { PurchaseRepository } from '../../domain/purchase.repository';
import { Purchase } from '../../domain/purchase.entity';

@Injectable()
export class PrismaPurchaseRepository implements PurchaseRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(purchase: Purchase): Promise<Purchase> {
    return this.prisma.$transaction(async (tx) => {
      const total = purchase.detalles.reduce(
        (sum, d) => sum + d.cantidad * d.precio,
        0,
      );

      const compra = await tx.compra.create({
        data: { tipo: purchase.tipo, proveedorId: purchase.proveedorId, total },
      });

      if (purchase.tipo === 'PRODUCTO') {
        for (const detalle of purchase.detalles) {
          const inv = await buscarVariante(
            tx,
            detalle.productoId,
            detalle.tallaId,
            detalle.colorId,
          );
          await tx.detalle_Compra.create({
            data: {
              compraId: compra.id,
              productoId: detalle.productoId!,
              tallaId: inv.tallaId,
              colorId: inv.colorId,
              cantidad: detalle.cantidad,
              precio: detalle.precio,
              subtotal: detalle.cantidad * detalle.precio,
            },
          });

          await moverStock(
            tx,
            inv.id,
            detalle.cantidad,
            'INGRESO',
            `COMPRA-${compra.id}`,
          );
        }
      } else {
        for (const detalle of purchase.detalles) {
          await tx.detalle_Compra_Articulo.create({
            data: {
              compraId: compra.id,
              articuloId: detalle.articuloId!,
              cantidad: detalle.cantidad,
              precio: detalle.precio,
              subtotal: detalle.cantidad * detalle.precio,
            },
          });

          await tx.articulo.update({
            where: { id: detalle.articuloId! },
            data: { cantidad: { increment: detalle.cantidad } },
          });
        }
      }

      return tx.compra.findUnique({
        where: { id: compra.id },
        include: {
          proveedor: true,
          detalles: { include: { producto: true, talla: true, color: true } },
          detallesArticulo: { include: { articulo: true } },
        },
      });
    }) as unknown as Purchase;
  }

  async findAll(): Promise<Purchase[]> {
    return this.prisma.compra.findMany({
      include: {
        proveedor: true,
        detalles: { include: { producto: true, talla: true, color: true } },
        detallesArticulo: { include: { articulo: true } },
      },
    }) as unknown as Purchase[];
  }

  async findById(id: number): Promise<Purchase | null> {
    return this.prisma.compra.findUnique({
      where: { id },
      include: {
        proveedor: true,
        detalles: { include: { producto: true, talla: true, color: true } },
        detallesArticulo: { include: { articulo: true } },
      },
    }) as unknown as Purchase | null;
  }

  async anular(id: number): Promise<Purchase> {
    return this.prisma.$transaction(async (tx) => {
      const compra = await tx.compra.findUnique({
        where: { id },
        include: { detalles: true, detallesArticulo: true },
      });

      if (!compra) throw new NotFoundException(`Compra ${id} no encontrada`);
      if (compra.estado === 'ANULADO')
        throw new ConflictException(`La compra ${id} ya está anulada`);

      // Marcar como ANULADO sin eliminar (si otra petición la anuló antes, no se revierte dos veces)
      const { count } = await tx.compra.updateMany({
        where: { id, estado: 'VIGENTE' },
        data: { estado: 'ANULADO' },
      });
      if (count === 0)
        throw new ConflictException(`La compra ${id} ya está anulada`);
      await this.revertirStock(tx, compra);

      return tx.compra.findUnique({
        where: { id },
        include: {
          proveedor: true,
          detalles: { include: { producto: true, talla: true, color: true } },
          detallesArticulo: { include: { articulo: true } },
        },
      }) as unknown as Purchase;
    });
  }

  /** Saca del almacén lo que ingresó la compra; si ya no está todo, no se puede anular. */
  private async revertirStock(
    tx: Prisma.TransactionClient,
    compra: Prisma.CompraGetPayload<{
      include: { detalles: true; detallesArticulo: true };
    }>,
  ): Promise<void> {
    const yaSalio = new ConflictException(
      `No se puede anular la compra ${compra.id}: parte de lo comprado ya se vendió o se usó.`,
    );

    for (const detalle of compra.detalles) {
      const inv = await tx.inventario.findFirst({
        where: {
          productoId: detalle.productoId,
          ...(detalle.tallaId && { tallaId: detalle.tallaId }),
          ...(detalle.colorId && { colorId: detalle.colorId }),
        },
        select: { id: true },
      });
      // Compras antiguas de una variante sin inventario: nunca sumaron stock
      if (!inv) continue;
      try {
        await moverStock(
          tx,
          inv.id,
          -detalle.cantidad,
          'EGRESO',
          `ANULACION-COMPRA-${compra.id}`,
        );
      } catch (e) {
        throw e instanceof BadRequestException ? yaSalio : e;
      }
    }

    for (const detalle of compra.detallesArticulo) {
      const { count } = await tx.articulo.updateMany({
        where: { id: detalle.articuloId, cantidad: { gte: detalle.cantidad } },
        data: { cantidad: { decrement: detalle.cantidad } },
      });
      if (count === 0) throw yaSalio;
    }
  }

  async delete(id: number): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      const compra = await tx.compra.findUnique({
        where: { id },
        include: { detalles: true, detallesArticulo: true },
      });
      if (!compra) throw new NotFoundException(`Compra ${id} no encontrada`);

      // Una compra anulada ya devolvió su stock
      if (compra.estado === 'VIGENTE') await this.revertirStock(tx, compra);

      await tx.compra.delete({ where: { id } });
    });
  }
}
