import { moverStock } from '../../../src/prisma/mover-stock';

const makeTx = (count: number, stock: number) => ({
  inventario: {
    updateMany: jest.fn().mockResolvedValue({ count }),
    findUnique: jest.fn().mockResolvedValue({ producto: { nombre: 'CAMISA' } }),
    findUniqueOrThrow: jest.fn().mockResolvedValue({ stock }),
  },
  movimientoInventario: { create: jest.fn() },
});

describe('moverStock()', () => {
  it('descuenta solo si hay stock suficiente y registra el movimiento', async () => {
    const tx = makeTx(1, 3);
    await moverStock(tx as never, 1, -2, 'EGRESO', 'PEDIDO-1');
    expect(tx.inventario.updateMany.mock.calls[0][0].where).toEqual({
      id: 1,
      stock: { gte: 2 },
    });
    expect(tx.movimientoInventario.create.mock.calls[0][0].data).toMatchObject({
      cantidad: 2,
      stockAntes: 5,
      stockDespues: 3,
    });
  });

  it('falla sin registrar movimiento si no alcanza el stock', async () => {
    const tx = makeTx(0, 0);
    await expect(
      moverStock(tx as never, 1, -2, 'EGRESO', 'PEDIDO-1'),
    ).rejects.toThrow('Stock insuficiente');
    expect(tx.movimientoInventario.create).not.toHaveBeenCalled();
  });
});
