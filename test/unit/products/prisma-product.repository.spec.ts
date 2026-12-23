import { PrismaProductRepository } from '../../../src/modules/products/infrastructure/persistence/prisma-product.repository';

const S = { id: 1, nombre: 'S' };
const M = { id: 2, nombre: 'M' };
const setup = () => {
  const tx = {
    producto: {
      findUnique: jest.fn().mockResolvedValue({ precio: 10 }),
      update: jest.fn().mockResolvedValue({ id: 9, precio: 12 }),
    },
    color: {
      findMany: jest.fn().mockResolvedValue([{ id: 5, nombre: '#ff0000' }]),
      create: jest.fn().mockResolvedValue({ id: 6, nombre: '#0000ff' }),
    },
    talla: {
      upsert: jest.fn(({ where }) =>
        Promise.resolve(where.nombre === 'S' ? S : M),
      ),
    },
    inventario: {
      findMany: jest
        .fn()
        .mockResolvedValue([{ tallaId: 1, colorId: 5, talla: S }]),
      createMany: jest.fn(),
      updateMany: jest.fn(),
    },
  };
  const prisma = { $transaction: (fn: (t: typeof tx) => unknown) => fn(tx) };
  return { tx, repo: new PrismaProductRepository(prisma as never) };
};

describe('PrismaProductRepository.update()', () => {
  it('agrega al inventario las tallas y colores nuevos, con stock 0', async () => {
    const { tx, repo } = setup();
    await repo.update(9, { color: ['#FF0000', '#0000ff'], tallas: ['S', 'm'] });
    const filas = tx.inventario.createMany.mock.calls[0][0].data as {
      colorId: number;
      tallaId: number;
    }[];
    expect(filas.map((f) => [f.colorId, f.tallaId])).toEqual([
      [5, 2],
      [6, 1],
      [6, 2],
    ]);
    expect(filas[0]).toMatchObject({ stock: 0, precio: 12 });
  });

  it('no toca el inventario si no hay tallas ni colores nuevos', async () => {
    const { tx, repo } = setup();
    await repo.update(9, { color: ['#ff0000'], tallas: ['S'] });
    expect(tx.inventario.createMany).not.toHaveBeenCalled();
  });
});
