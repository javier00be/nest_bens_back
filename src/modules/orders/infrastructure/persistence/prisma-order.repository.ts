import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../../../prisma/prisma.service';
import { Order } from '../../domain/order.entity';
import {
  OrderRepository,
  VarianteProducto,
} from '../../domain/order.repository';
import { moverStock } from '../../../../prisma/mover-stock';

@Injectable()
export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findVariants(productIds: number[]): Promise<VarianteProducto[]> {
    const rows = await this.prisma.inventario.findMany({
      where: { productoId: { in: productIds } },
      select: { productoId: true, tallaId: true, colorId: true, precio: true },
    });
    return rows.map((r) => ({ ...r, precio: Number(r.precio) }));
  }

  async save(order: Order): Promise<any> {
    return this.prisma.$transaction(async (tx) => {
      // 1. Localizar la variante de cada ítem. Se ordenan por id para que dos
      //    pedidos simultáneos bloqueen las filas en el mismo orden.
      const lineas: { inventarioId: number; cantidad: number }[] = [];
      for (const item of order.items) {
        const inv = await tx.inventario.findFirst({
          where: {
            productoId: item.productoId,
            tallaId: item.tallaId,
            colorId: item.colorId,
          },
          select: { id: true },
        });
        if (!inv) {
          throw new BadRequestException(
            `No existe registro de inventario para el producto ${item.productoId}`,
          );
        }
        lineas.push({ inventarioId: inv.id, cantidad: item.cantidad });
      }
      lineas.sort((x, y) => x.inventarioId - y.inventarioId);

      // 2. Consumir el cupón solo si todavía le quedan usos. Va antes de crear el
      //    pedido: al revés, dos pedidos con el mismo cupón se bloquean entre sí.
      if (order.cuponId) {
        const { count } = await tx.cupon.updateMany({
          where: {
            id: order.cuponId,
            activo: true,
            OR: [
              { usosMaximos: null },
              { usosActuales: { lt: tx.cupon.fields.usosMaximos } },
            ],
          },
          data: { usosActuales: { increment: 1 } },
        });
        if (count === 0) {
          throw new BadRequestException(
            'El cupón ya no tiene usos disponibles.',
          );
        }
      }

      // 3. Crear el pedido
      const savedOrder = await tx.pedido.create({
        data: {
          clienteId: order.clienteId,
          usuarioId: order.usuarioId,
          cuponId: order.cuponId,
          subtotal: order.subtotal,
          impuesto: order.impuesto,
          descuento: order.descuento,
          descuentoCupon: order.descuentoCupon,
          total: order.total,
          medioPagoId: order.medioPagoId,
          tipoComprobanteId: order.tipoComprobanteId,
          direccionEnvio: order.direccionEnvio,
          observaciones: order.observaciones,
          origen: order.origen,
          fechaEntrega: order.fechaEntrega
            ? new Date(order.fechaEntrega)
            : null,
          detalles: {
            create: order.items.map((item) => ({
              productoId: item.productoId,
              tallaId: item.tallaId,
              colorId: item.colorId,
              cantidad: item.cantidad,
              precioUnitario: item.precioUnitario,
              descuento: item.descuento,
              subtotal: item.subtotal,
            })),
          },
        },
      });

      // 4. Descontar stock y registrar movimiento (falla si no alcanza)
      for (const { inventarioId, cantidad } of lineas) {
        await moverStock(
          tx,
          inventarioId,
          -cantidad,
          'EGRESO',
          `PEDIDO-${savedOrder.id}`,
        );
      }

      // 5. Retornar con todas las relaciones
      return tx.pedido.findUnique({
        where: { id: savedOrder.id },
        include: {
          cliente: true,
          medioPago: true,
          tipoComprobante: true,
          cupon: true,
          detalles: {
            include: { producto: true, talla: true, color: true },
          },
        },
      });
    });
  }

  async findById(id: number): Promise<any> {
    return this.prisma.pedido.findUnique({
      where: { id },
      include: {
        cliente: true,
        medioPago: true,
        tipoComprobante: true,
        cupon: true,
        detalles: {
          include: { producto: true, talla: true, color: true },
        },
      },
    });
  }

  async findAll(): Promise<any[]> {
    return this.prisma.pedido.findMany({
      include: {
        cliente: true,
        medioPago: true,
        tipoComprobante: true,
        cupon: true,
        detalles: {
          include: { producto: true, talla: true, color: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async confirmPayment(
    id: number,
    medioPagoId: number,
    tipoComprobanteId?: number,
  ): Promise<any> {
    return this.prisma.$transaction(async (tx) => {
      const pedido = await tx.pedido.findUnique({
        where: { id },
        include: { detalles: true },
      });

      if (!pedido) throw new NotFoundException(`Pedido ${id} no encontrado`);
      if (pedido.estadoPago === 'PAGADO')
        throw new ConflictException(`El pedido ${id} ya fue pagado`);
      if (pedido.estado === 'CANCELADO')
        throw new ConflictException(`El pedido ${id} está cancelado`);

      // 1. Marcar pedido como PAGADO (si otra petición lo canceló o cobró antes, no se cobra)
      const { count } = await tx.pedido.updateMany({
        where: { id, estado: pedido.estado, estadoPago: pedido.estadoPago },
        data: { estado: 'PAGADO', estadoPago: 'PAGADO' },
      });
      if (count === 0)
        throw new ConflictException(
          `El pedido ${id} acaba de cambiar. Vuelve a cargarlo.`,
        );
      const updated = await tx.pedido.update({
        where: { id },
        data: {
          medioPagoId,
          ...(tipoComprobanteId && { tipoComprobanteId }),
        },
        include: {
          detalles: { include: { producto: true, talla: true, color: true } },
          medioPago: true,
          tipoComprobante: true,
          cliente: true,
          cupon: true,
        },
      });

      // 2. Crear Venta automáticamente
      await tx.venta.create({ data: { pedidoId: id } });

      return updated;
    });
  }

  async findByUsuarioId(usuarioId: number): Promise<unknown[]> {
    return this.prisma.pedido.findMany({
      where: { cliente: { usuarioId } },
      include: {
        detalles: { include: { producto: true, talla: true, color: true } },
        medioPago: true,
        cupon: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async cancel(id: number): Promise<any> {
    return this.prisma.$transaction(async (tx) => {
      const pedido = await tx.pedido.findUnique({
        where: { id },
        include: { detalles: true },
      });

      if (!pedido) throw new NotFoundException(`Pedido ${id} no encontrado`);
      if (pedido.estado === 'CANCELADO')
        throw new ConflictException(`El pedido ${id} ya está cancelado`);
      if (pedido.estado === 'ENTREGADO')
        throw new ConflictException(
          `No se puede cancelar un pedido ya entregado`,
        );
      if (pedido.estadoPago === 'PAGADO')
        throw new ConflictException(
          `No se puede cancelar un pedido pagado. Emite una devolución`,
        );

      // 1. Cancelar pedido (si otra petición lo cambió antes, no se devuelve stock dos veces)
      const { count } = await tx.pedido.updateMany({
        where: { id, estado: pedido.estado, estadoPago: pedido.estadoPago },
        data: { estado: 'CANCELADO' },
      });
      if (count === 0)
        throw new ConflictException(
          `El pedido ${id} acaba de cambiar. Vuelve a cargarlo.`,
        );
      const updated = await tx.pedido.update({
        where: { id },
        data: { estado: 'CANCELADO', estadoPago: 'FALLIDO' },
        include: {
          detalles: { include: { producto: true, talla: true, color: true } },
          medioPago: true,
          tipoComprobante: true,
          cliente: true,
          cupon: true,
        },
      });

      // 2. Devolver el uso del cupón
      if (pedido.cuponId) {
        await tx.cupon.updateMany({
          where: { id: pedido.cuponId, usosActuales: { gt: 0 } },
          data: { usosActuales: { decrement: 1 } },
        });
      }

      // 3. Devolver stock y registrar movimiento DEVOLUCION
      for (const item of pedido.detalles) {
        const inv = await tx.inventario.findFirst({
          where: {
            productoId: item.productoId,
            tallaId: item.tallaId ?? undefined,
            colorId: item.colorId ?? undefined,
          },
        });

        if (inv) {
          await moverStock(
            tx,
            inv.id,
            item.cantidad,
            'DEVOLUCION',
            `CANCELACION-PEDIDO-${id}`,
          );
        }
      }

      return updated;
    });
  }
}
