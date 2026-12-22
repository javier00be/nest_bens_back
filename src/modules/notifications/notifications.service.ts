import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findMine(usuarioId: number) {
    const user = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
      include: { cliente: true },
    });

    const clienteId = user?.cliente?.id;

    let notifications = await this.prisma.notificacion.findMany({
      where: {
        OR: [
          { usuarioId },
          ...(clienteId ? [{ clienteId }] : []),
        ],
      },
      orderBy: { createdAt: 'desc' },
    });

    // Si no tiene notificaciones aún, creamos notificaciones de bienvenida iniciales
    if (notifications.length === 0) {
      const defaultNotifs = [
        {
          usuarioId,
          clienteId: clienteId || null,
          titulo: '¡Bienvenido a Bens!',
          mensaje: 'Tu cuenta ha sido creada exitosamente. Explora nuestras prendas exclusivas y disfruta de la mejor calidad textil.',
          tipo: 'INFO',
          enlace: '/catalog',
        },
        {
          usuarioId,
          clienteId: clienteId || null,
          titulo: 'Configura tus direcciones de entrega',
          mensaje: 'Agrega tu dirección principal en tu perfil para agilizar tus compras en el checkout.',
          tipo: 'SISTEMA',
          enlace: '/profile',
        },
        {
          usuarioId,
          clienteId: clienteId || null,
          titulo: 'Colección de temporada disponible',
          mensaje: 'Revisa las nuevas camisas de lino y ternos con acabados de alta costura.',
          tipo: 'PROMO',
          enlace: '/catalog',
        },
      ];

      for (const n of defaultNotifs) {
        await this.prisma.notificacion.create({ data: n });
      }

      notifications = await this.prisma.notificacion.findMany({
        where: {
          OR: [
            { usuarioId },
            ...(clienteId ? [{ clienteId }] : []),
          ],
        },
        orderBy: { createdAt: 'desc' },
      });
    }

    return notifications;
  }

  async markAsRead(id: number, usuarioId: number) {
    await this.prisma.notificacion.updateMany({
      where: {
        id,
        OR: [
          { usuarioId },
          { cliente: { usuarioId } },
        ],
      },
      data: { leida: true },
    });
    return { ok: true };
  }

  async markAllAsRead(usuarioId: number) {
    await this.prisma.notificacion.updateMany({
      where: {
        OR: [
          { usuarioId },
          { cliente: { usuarioId } },
        ],
      },
      data: { leida: true },
    });
    return { ok: true };
  }
}
