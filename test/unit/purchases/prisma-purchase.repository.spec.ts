import { PrismaPurchaseRepository } from '../../../src/modules/purchases/infrastructure/persistence/prisma-purchase.repository';

const setup = (vigente: number, conStock: number) => {
  const tx = {
    compra: {
      findUnique: jest.fn().mockResolvedValue({
        id: 1,
        tipo: 'PRODUCTO',
        estado: 'VIGENTE',
        detallesArticulo: [],
        detalles: [{ productoId: 1, tallaId: 1, colorId: 1, cantidad: 10 }],
      }),
      updateMany: jest.fn().mockResolvedValue({ count: vigente }),
    },
    inventario: {
      findFirst: jest.fn().mockResolvedValue({ id: 5 }),
      updateMany: jest.fn().mockResolvedValue({ count: conStock }),
      findUnique: jest
        .fn()
        .mockResolvedValue({ producto: { nombre: 'CAMISA' } }),
      findUniqueOrThrow: jest.fn().mockResolvedValue({ stock: 0 }),
    },
    movimientoInventario: { create: jest.fn() },
  };
  const prisma = { $transaction: (fn: (t: typeof tx) => unknown) => fn(tx) };
  return { tx, repo: new PrismaPurchaseRepository(prisma as never) };
};

describe('PrismaPurchaseRepository.anular()', () => {
  it('no anula si parte de las prendas ya se vendió', async () => {
    const { tx, repo } = setup(1, 0);
    await expect(repo.anular(1)).rejects.toThrow('ya se vendió o se usó');
    expect(tx.movimientoInventario.create).not.toHaveBeenCalled();
  });

  it('no revierte el stock dos veces si otra petición la anuló antes', async () => {
    const { tx, repo } = setup(0, 1);
    await expect(repo.anular(1)).rejects.toThrow('ya está anulada');
    expect(tx.inventario.updateMany).not.toHaveBeenCalled();
  });

  it('el kardex registra la salida completa', async () => {
    const { tx, repo } = setup(1, 1);
    await repo.anular(1);
    expect(tx.movimientoInventario.create.mock.calls[0][0].data).toMatchObject({
      cantidad: 10,
      stockAntes: 10,
      stockDespues: 0,
    });
  });
});
