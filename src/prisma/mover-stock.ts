import { BadRequestException } from '@nestjs/common';
import type { Prisma, TipoMovimiento } from '@prisma/client';

/**
 * Suma o resta stock en una sola sentencia y deja el movimiento en el kardex.
 * La condición `stock >= cantidad` la evalúa la base de datos con la fila
 * bloqueada, así que dos compras simultáneas no pueden vender la misma unidad.
 */
export async function moverStock(
  tx: Prisma.TransactionClient,
  inventarioId: number,
  delta: number,
  tipo: TipoMovimiento,
  referencia: string,
): Promise<void> {
  const cantidad = Math.abs(delta);
  const { count } = await tx.inventario.updateMany({
    where: { id: inventarioId, ...(delta < 0 && { stock: { gte: cantidad } }) },
    data: { stock: { increment: delta } },
  });

  if (count === 0) {
    const inv = await tx.inventario.findUnique({
      where: { id: inventarioId },
      select: { producto: { select: { nombre: true } } },
    });
    throw new BadRequestException(
      `Stock insuficiente de "${inv?.producto.nombre ?? `inventario ${inventarioId}`}" para ${cantidad} unidad(es).`,
    );
  }

  const { stock } = await tx.inventario.findUniqueOrThrow({
    where: { id: inventarioId },
    select: { stock: true },
  });
  await tx.movimientoInventario.create({
    data: {
      inventarioId,
      tipo,
      cantidad,
      stockAntes: stock - delta,
      stockDespues: stock,
      referencia,
    },
  });
}
