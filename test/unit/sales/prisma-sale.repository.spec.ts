import { PrismaSaleRepository } from '../../../src/modules/sales/infrastructure/persistence/prisma-sale.repository';

const setup = (count: number) => {
  const tx = {
    venta: {
      findUnique: jest.fn().mockResolvedValue({ id: 1, pedidoId: 4 }),
      delete: jest.fn(),
    },
    pedido: { updateMany: jest.fn().mockResolvedValue({ count }) },
  };
  const prisma = { $transaction: (fn: (t: typeof tx) => unknown) => fn(tx) };
  return { tx, repo: new PrismaSaleRepository(prisma as never) };
};

describe('PrismaSaleRepository.delete()', () => {
  it('no anula la venta de un pedido despachado o entregado', async () => {
    const { tx, repo } = setup(0);
    await expect(repo.delete(1)).rejects.toThrow(
      'ya fue despachado o entregado',
    );
    expect(tx.venta.delete).not.toHaveBeenCalled();
  });

  it('anula la venta si el pedido sigue en almacén', async () => {
    const { tx, repo } = setup(1);
    await repo.delete(1);
    expect(tx.pedido.updateMany.mock.calls[0][0].where).toEqual({
      id: 4,
      estado: 'PAGADO',
    });
    expect(tx.venta.delete).toHaveBeenCalledTimes(1);
  });
});
