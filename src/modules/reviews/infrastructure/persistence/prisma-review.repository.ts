import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  ResenasRecientes,
  ReviewRepository,
  ReviewStats,
} from '../../domain/review.repository';
import { Review } from '../../domain/review.entity';

@Injectable()
export class PrismaReviewRepository implements ReviewRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findClienteIdByUsuarioId(usuarioId: number): Promise<number | null> {
    const cliente = await this.prisma.cliente.findUnique({
      where: { usuarioId },
      select: { id: true },
    });
    if (cliente) return cliente.id;

    const user = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
    });
    if (!user) return null;

    const linked = await this.prisma.cliente.upsert({
      where: { correo: user.correo },
      update: { usuarioId: user.id },
      create: {
        usuarioId: user.id,
        nombre: 'Usuario',
        apellido: '',
        correo: user.correo,
      },
      select: { id: true },
    });
    return linked.id;
  }

  async hasPurchased(clienteId: number, productoId: number): Promise<boolean> {
    const compra = await this.prisma.detalle_Pedido.findFirst({
      where: { productoId, pedido: { clienteId, estadoPago: 'PAGADO' } },
      select: { id: true },
    });
    return compra !== null;
  }

  async create(
    clienteId: number,
    data: { productoId: number; calificacion: number; comentario: string },
  ): Promise<Review> {
    const created = await this.prisma.resena.create({
      data: {
        clienteId,
        productoId: data.productoId,
        calificacion: data.calificacion,
        comentario: data.comentario,
      },
      include: {
        cliente: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
          },
        },
      },
    });

    return created;
  }

  async findRecientes(limit: number): Promise<ResenasRecientes> {
    const where = { producto: { estado: 'ACTIVO' as const } };
    const [filas, totales] = await Promise.all([
      this.prisma.resena.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: limit,
        include: {
          cliente: { select: { nombre: true, apellido: true } },
          producto: { select: { id: true, nombre: true, imagenes: true } },
        },
      }),
      this.prisma.resena.aggregate({
        where,
        _avg: { calificacion: true },
        _count: true,
      }),
    ]);
    const promedio = totales._avg.calificacion;

    return {
      promedio: promedio === null ? null : Number(promedio.toFixed(1)),
      total: totales._count,
      resenas: filas.map((r) => {
        const inicial = r.cliente.apellido.trim().charAt(0);
        const imagenes = r.producto.imagenes as string[] | null;
        return {
          id: r.id,
          calificacion: r.calificacion,
          comentario: r.comentario,
          autor: `${r.cliente.nombre}${inicial ? ` ${inicial}.` : ''}`,
          createdAt: r.createdAt,
          producto: {
            id: r.producto.id,
            nombre: r.producto.nombre,
            imagen: imagenes?.[0] ?? null,
          },
        };
      }),
    };
  }

  async findByProductId(productoId: number): Promise<ReviewStats> {
    const reviews = await this.prisma.resena.findMany({
      where: { productoId },
      include: {
        cliente: {
          select: {
            id: true,
            nombre: true,
            apellido: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const total = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.calificacion, 0);
    const average = total > 0 ? Number((sum / total).toFixed(1)) : 5.0;

    return {
      reviews: reviews as unknown as Review[],
      average,
      total,
    };
  }
}
