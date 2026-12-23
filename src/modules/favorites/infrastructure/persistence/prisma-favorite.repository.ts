import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { FavoriteRepository } from '../../domain/favorite.repository';
import { Favorite } from '../../domain/favorite.entity';

@Injectable()
export class PrismaFavoriteRepository implements FavoriteRepository {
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

  async add(clienteId: number, productoId: number): Promise<Favorite> {
    const fav = await this.prisma.favorito.upsert({
      where: {
        clienteId_productoId: {
          clienteId,
          productoId,
        },
      },
      update: {},
      create: {
        clienteId,
        productoId,
      },
      include: {
        producto: {
          include: {
            categoria: true,
            marca: true,
            colores: true,
            inventarios: { include: { talla: true, color: true } },
          },
        },
      },
    });
    return fav as unknown as Favorite;
  }

  async remove(clienteId: number, productoId: number): Promise<void> {
    await this.prisma.favorito.deleteMany({
      where: {
        clienteId,
        productoId,
      },
    });
  }

  async findByClienteId(clienteId: number): Promise<Favorite[]> {
    const items = await this.prisma.favorito.findMany({
      where: { clienteId },
      include: {
        producto: {
          include: {
            categoria: true,
            marca: true,
            colores: true,
            inventarios: { include: { talla: true, color: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return items as unknown as Favorite[];
  }

  async isFavorite(clienteId: number, productoId: number): Promise<boolean> {
    const count = await this.prisma.favorito.count({
      where: { clienteId, productoId },
    });
    return count > 0;
  }
}
