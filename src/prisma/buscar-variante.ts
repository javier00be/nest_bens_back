import { BadRequestException } from '@nestjs/common';
import type { Prisma } from '@prisma/client';

/**
 * Localiza la fila de inventario de una talla y color. Falla con un mensaje claro
 * si no existe o si faltan datos para saber cuál es: así ninguna entrada de
 * mercadería se registra sin que suba el stock.
 */
export async function buscarVariante(
  tx: Prisma.TransactionClient,
  productoId: number | null | undefined,
  tallaId?: number | null,
  colorId?: number | null,
): Promise<{ id: number; tallaId: number; colorId: number }> {
  if (!productoId) throw new BadRequestException('Elige el producto.');

  const variantes = await tx.inventario.findMany({
    where: {
      productoId,
      ...(tallaId != null && { tallaId }),
      ...(colorId != null && { colorId }),
    },
    select: { id: true, tallaId: true, colorId: true },
    take: 2,
  });
  if (variantes.length === 1) return variantes[0];

  const producto = await tx.producto.findUnique({
    where: { id: productoId },
    select: { nombre: true },
  });
  const nombre = producto?.nombre ?? `producto ${productoId}`;
  throw new BadRequestException(
    variantes.length === 0
      ? `"${nombre}" no tiene esa talla y color en Inventario. Regístrala antes de ingresar stock.`
      : `Elige la talla y el color de "${nombre}".`,
  );
}
