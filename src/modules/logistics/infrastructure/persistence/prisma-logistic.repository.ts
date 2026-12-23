import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { LogisticRepository } from '../../domain/logistic.repository';
import { DeliverData, Logistic } from '../../domain/logistic.entity';

const PEDIDO_INCLUDE = {
  cliente: true,
  medioPago: true,
  detalles: {
    include: { producto: true, talla: true, color: true },
  },
};

@Injectable()
export class PrismaLogisticRepository implements LogisticRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findPending(): Promise<Logistic[]> {
    return this.prisma.pedido.findMany({
      where: { estado: 'PAGADO' },
      include: PEDIDO_INCLUDE,
      orderBy: { createdAt: 'asc' },
    }) as unknown as Logistic[];
  }

  async findAll(): Promise<Logistic[]> {
    return this.prisma.pedido.findMany({
      where: { estado: { in: ['EN_CAMINO', 'ENTREGADO'] } },
      include: PEDIDO_INCLUDE,
      orderBy: { updatedAt: 'desc' },
    }) as unknown as Logistic[];
  }

  async findById(id: number): Promise<Logistic | null> {
    return this.prisma.pedido.findUnique({
      where: { id },
      include: PEDIDO_INCLUDE,
    }) as unknown as Logistic | null;
  }

  async dispatch(id: number): Promise<Logistic> {
    const { count } = await this.prisma.pedido.updateMany({
      where: { id, estado: 'PAGADO' },
      data: { estado: 'EN_CAMINO' },
    });
    return this.trasCambio(id, count);
  }

  async deliver(id: number, data: DeliverData): Promise<Logistic> {
    const { count } = await this.prisma.pedido.updateMany({
      where: { id, estado: { in: ['PAGADO', 'EN_CAMINO'] } },
      data: {
        estado: 'ENTREGADO',
        fechaEntrega: data.fechaEntrega ? new Date(data.fechaEntrega) : new Date(),
        ...(data.direccionEnvio && { direccionEnvio: data.direccionEnvio }),
        ...(data.observaciones && { observaciones: data.observaciones }),
      },
    });
    return this.trasCambio(id, count);
  }

  /** Si nadie cambió el pedido entre la comprobación y el guardado, lo devuelve. */
  private async trasCambio(id: number, count: number): Promise<Logistic> {
    if (count === 0)
      throw new ConflictException(`El pedido ${id} acaba de cambiar. Vuelve a cargarlo.`);
    return (await this.findById(id)) as Logistic;
  }
}
