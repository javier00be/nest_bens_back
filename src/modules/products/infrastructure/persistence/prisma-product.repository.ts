import type { Prisma } from '@prisma/client';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  ProductFilters,
  ProductRepository,
} from '../../domain/product.repository';
import { Product } from '../../domain/product.entity';

@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(product: Product): Promise<Product> {
    const {
      color,
      tallas,
      categoria: _c,
      marca: _m,
      ...productoData
    } = product;

    return this.prisma.$transaction(async (tx) => {
      const created = await tx.producto.create({
        data: productoData,
      });

      if (color && color.length > 0) {
        for (const nombreColor of color) {
          const colorRecord = await tx.color.create({
            data: { nombre: nombreColor, productoId: created.id },
          });

          if (tallas && tallas.length > 0) {
            for (const nombreTalla of tallas) {
              const tallaRegistro = await tx.talla.upsert({
                where: { nombre: nombreTalla.toUpperCase() },
                update: {},
                create: { nombre: nombreTalla.toUpperCase() },
              });

              await tx.inventario.create({
                data: {
                  productoId: created.id,
                  colorId: colorRecord.id,
                  tallaId: tallaRegistro.id,
                  stock: 0,
                  precio: created.precio,
                },
              });
            }
          }
        }
      }

      return tx.producto.findUnique({
        where: { id: created.id },
        include: {
          colores: true,
          inventarios: {
            include: {
              talla: true,
              color: true,
            },
          },
          categoria: true,
          marca: true,
        },
      });
    }) as unknown as Product;
  }

  async findAll(
    filters: ProductFilters = {},
  ): Promise<{ data: Product[]; total: number }> {
    const {
      page,
      limit,
      nombre,
      categoriaId,
      marcaId,
      precioMin,
      precioMax,
      tallaId,
      colorId,
    } = filters;
    const skip = page && limit ? (page - 1) * limit : undefined;
    const take = limit;

    const where = {
      ...(nombre && { nombre: { contains: nombre } }),
      ...(categoriaId && { categoriaId }),
      ...(marcaId && { marcaId }),
      ...(precioMin !== undefined || precioMax !== undefined
        ? { precio: { gte: precioMin, lte: precioMax } }
        : {}),
      ...(tallaId || colorId
        ? {
            inventarios: {
              some: {
                ...(tallaId && { tallaId }),
                ...(colorId && { colorId }),
              },
            },
          }
        : {}),
    };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.producto.findMany({
        where,
        skip,
        take,
        include: {
          categoria: true,
          marca: true,
          colores: true,
          inventarios: { include: { talla: true, color: true } },
        },
      }),
      this.prisma.producto.count({ where }),
    ]);

    return { data: data as unknown as Product[], total };
  }

  async findById(id: number): Promise<Product | null> {
    return this.prisma.producto.findUnique({
      where: { id },
      include: {
        categoria: true,
        marca: true,
        colores: true,
        inventarios: {
          include: { talla: true, color: true },
        },
      },
    }) as unknown as Product | null;
  }

  async update(id: number, product: Partial<Product>): Promise<Product> {
    const {
      color,
      tallas,
      id: _id,
      categoria: _c,
      marca: _m,
      ...productoData
    } = product;
    return this.prisma.$transaction(async (tx) => {
      const antes = await tx.producto.findUnique({
        where: { id },
        select: { precio: true },
      });
      if (!antes)
        throw new NotFoundException(`Producto con ID ${id} no encontrado`);
      const actualizado = await tx.producto.update({
        where: { id },
        data: productoData,
      });
      // Las variantes que usaban el precio base lo siguen; las de precio propio no cambian.
      if (productoData.precio !== undefined) {
        await tx.inventario.updateMany({
          where: { productoId: id, precio: antes.precio },
          data: { precio: productoData.precio },
        });
      }
      await this.agregarVariantes(
        tx,
        id,
        color ?? [],
        tallas ?? [],
        actualizado.precio,
      );
      return actualizado;
    }) as unknown as Product;
  }

  /**
   * Crea en Inventario (con stock 0) las combinaciones de los colores y tallas nuevos.
   * No borra las que ya existen ni repone las que se eliminaron desde Inventario.
   */
  private async agregarVariantes(
    tx: Prisma.TransactionClient,
    productoId: number,
    nombresColor: string[],
    nombresTalla: string[],
    precio: Prisma.Decimal,
  ): Promise<void> {
    const colores = await tx.color.findMany({ where: { productoId } });
    const inventarios = await tx.inventario.findMany({
      where: { productoId },
      include: { talla: true },
    });
    const tallas = new Map(inventarios.map((i) => [i.tallaId, i.talla]));
    const coloresNuevos = new Set<number>();
    const tallasNuevas = new Set<number>();

    for (const nombre of new Set(nombresColor)) {
      if (colores.some((c) => c.nombre.toLowerCase() === nombre.toLowerCase()))
        continue;
      const creado = await tx.color.create({ data: { nombre, productoId } });
      colores.push(creado);
      coloresNuevos.add(creado.id);
    }
    for (const nombre of new Set(nombresTalla.map((t) => t.toUpperCase()))) {
      const talla = await tx.talla.upsert({
        where: { nombre },
        update: {},
        create: { nombre },
      });
      if (tallas.has(talla.id)) continue;
      tallas.set(talla.id, talla);
      tallasNuevas.add(talla.id);
    }

    const data = colores.flatMap((c) =>
      [...tallas.keys()]
        .filter(
          (tallaId) => coloresNuevos.has(c.id) || tallasNuevas.has(tallaId),
        )
        .map((tallaId) => ({
          productoId,
          colorId: c.id,
          tallaId,
          stock: 0,
          precio,
        })),
    );
    if (data.length > 0) await tx.inventario.createMany({ data });
  }

  async findManyByIds(ids: number[]): Promise<Product[]> {
    return this.prisma.producto.findMany({
      where: { id: { in: ids } },
    }) as unknown as Product[];
  }

  async findBestSellers(limit: number = 8): Promise<Product[]> {
    const topSales = await this.prisma.detalle_Pedido.groupBy({
      by: ['productoId'],
      _sum: { cantidad: true },
      orderBy: { _sum: { cantidad: 'desc' } },
      take: limit,
    });

    const topProductIds = topSales.map((s) => s.productoId);

    let products: Product[] = [];
    if (topProductIds.length > 0) {
      const dbProducts = await this.prisma.producto.findMany({
        where: { id: { in: topProductIds }, estado: 'ACTIVO' },
        include: {
          categoria: true,
          marca: true,
          colores: true,
          inventarios: { include: { talla: true, color: true } },
        },
      });
      products = topProductIds
        .map((id) => dbProducts.find((p) => p.id === id))
        .filter(Boolean) as unknown as Product[];
    }

    if (products.length < limit) {
      const remainingLimit = limit - products.length;
      const excludeIds = products
        .map((p) => p.id)
        .filter((id): id is number => typeof id === 'number');
      const fallbackProducts = await this.prisma.producto.findMany({
        where: {
          ...(excludeIds.length > 0 ? { id: { notIn: excludeIds } } : {}),
          estado: 'ACTIVO',
        },
        take: remainingLimit,
        orderBy: [{ tipoDescuento: 'desc' }, { createdAt: 'desc' }],
        include: {
          categoria: true,
          marca: true,
          colores: true,
          inventarios: { include: { talla: true, color: true } },
        },
      });
      products = [...products, ...(fallbackProducts as unknown as Product[])];
    }

    return products;
  }

  async findRelated(productId: number, limit: number = 8): Promise<Product[]> {
    const current = await this.prisma.producto.findUnique({
      where: { id: productId },
      select: { categoriaId: true, marcaId: true },
    });

    if (!current) return [];

    return this.prisma.producto.findMany({
      where: {
        id: { not: productId },
        estado: 'ACTIVO',
        OR: [
          { categoriaId: current.categoriaId },
          { marcaId: current.marcaId },
        ],
      },
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        categoria: true,
        marca: true,
        colores: true,
        inventarios: { include: { talla: true, color: true } },
      },
    }) as unknown as Product[];
  }

  async delete(id: number): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      const usos = await tx.producto.findUnique({
        where: { id },
        select: {
          _count: {
            select: {
              detallesPedido: true,
              detallesCompra: true,
              ordenesProduccion: true,
            },
          },
        },
      });
      if (!usos)
        throw new NotFoundException(`Producto con ID ${id} no encontrado`);
      const movimientos = await tx.movimientoInventario.count({
        where: { inventario: { productoId: id } },
      });
      const { detallesPedido, detallesCompra, ordenesProduccion } = usos._count;
      if (
        detallesPedido + detallesCompra + ordenesProduccion + movimientos >
        0
      ) {
        throw new ConflictException(
          'No se puede eliminar: el producto ya tiene ventas, compras o movimientos. Márcalo como INACTIVO.',
        );
      }
      await tx.producto_Articulo.deleteMany({ where: { productoId: id } });
      await tx.inventario.deleteMany({ where: { productoId: id } });
      await tx.color.deleteMany({ where: { productoId: id } });
      await tx.producto.delete({ where: { id } });
    });
  }
}
