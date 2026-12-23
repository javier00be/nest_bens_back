import { PrismaProductionOrderRepository } from '../../../src/modules/production/infrastructure/persistence/prisma-production-order.repository';

const setup = (count: number) => {
  const tx = {
    ordenProduccion: {
      updateMany: jest.fn().mockResolvedValue({ count }),
      findUnique: jest.fn().mockResolvedValue({
        id: 1,
        productoId: 1,
        tallaId: 1,
        colorId: 1,
        producto: { receta: [] },
      }),
    },
    inventario: {
      findMany: jest
        .fn()
        .mockResolvedValue([{ id: 5, tallaId: 1, colorId: 1 }]),
      updateMany: jest.fn().mockResolvedValue({ count: 1 }),
      findUniqueOrThrow: jest.fn().mockResolvedValue({ stock: 3 }),
    },
    movimientoInventario: { create: jest.fn() },
  };
  const prisma = {
    ...tx,
    $transaction: (fn: (t: typeof tx) => unknown) => fn(tx),
  };
  return { tx, repo: new PrismaProductionOrderRepository(prisma as never) };
};

describe('PrismaProductionOrderRepository', () => {
  it('no suma stock si otra petición ya completó la orden', async () => {
    const { tx, repo } = setup(0);
    await expect(repo.complete(1, 3)).rejects.toThrow('acaba de cambiar');
    expect(tx.inventario.updateMany).not.toHaveBeenCalled();
  });

  it('completa solo una orden que está en proceso', async () => {
    const { tx, repo } = setup(1);
    await repo.complete(1, 3);
    expect(tx.ordenProduccion.updateMany.mock.calls[0][0].where).toEqual({
      id: 1,
      estado: { in: ['EN_PROCESO'] },
    });
    expect(tx.movimientoInventario.create).toHaveBeenCalledTimes(1);
  });

  it('no cancela una orden que se acaba de completar', async () => {
    const { repo } = setup(0);
    await expect(repo.cancel(1)).rejects.toThrow('acaba de cambiar');
  });
});
