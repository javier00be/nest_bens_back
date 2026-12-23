import { PrismaOrderRepository } from '../../../src/modules/orders/infrastructure/persistence/prisma-order.repository';

const setup = (count: number) => {
  const pedido = {
    id: 1,
    estado: 'PENDIENTE',
    estadoPago: 'PENDIENTE',
    cuponId: 7,
    detalles: [],
  };
  const tx = {
    pedido: {
      findUnique: jest.fn().mockResolvedValue(pedido),
      updateMany: jest.fn().mockResolvedValue({ count }),
      update: jest.fn().mockResolvedValue(pedido),
    },
    venta: { create: jest.fn() },
    cupon: { updateMany: jest.fn() },
  };
  const prisma = { $transaction: (fn: (t: typeof tx) => unknown) => fn(tx) };
  return { tx, repo: new PrismaOrderRepository(prisma as never) };
};

describe('PrismaOrderRepository', () => {
  it('no cobra ni registra la venta si el pedido cambió entre medias', async () => {
    const { tx, repo } = setup(0);
    await expect(repo.confirmPayment(1, 1)).rejects.toThrow('acaba de cambiar');
    expect(tx.pedido.update).not.toHaveBeenCalled();
    expect(tx.venta.create).not.toHaveBeenCalled();
  });

  it('cobra solo si el pedido sigue en el estado que se leyó', async () => {
    const { tx, repo } = setup(1);
    await repo.confirmPayment(1, 1);
    expect(tx.pedido.updateMany.mock.calls[0][0].where).toEqual({
      id: 1,
      estado: 'PENDIENTE',
      estadoPago: 'PENDIENTE',
    });
    expect(tx.venta.create).toHaveBeenCalledTimes(1);
  });

  it('devuelve el uso del cupón al cancelar', async () => {
    const { tx, repo } = setup(1);
    await repo.cancel(1);
    expect(tx.cupon.updateMany).toHaveBeenCalledWith({
      where: { id: 7, usosActuales: { gt: 0 } },
      data: { usosActuales: { decrement: 1 } },
    });
  });
});
