import { buscarVariante } from '../../../src/prisma/buscar-variante';

const makeTx = (filas: object[]) => ({
  inventario: { findMany: jest.fn().mockResolvedValue(filas) },
  producto: { findUnique: jest.fn().mockResolvedValue({ nombre: 'CAMISA' }) },
});
const M = { id: 1, tallaId: 2, colorId: 3 };

describe('buscarVariante()', () => {
  it('devuelve la fila de inventario de esa talla y color', async () => {
    await expect(
      buscarVariante(makeTx([M]) as never, 9, 2, 3),
    ).resolves.toEqual(M);
  });

  it('avisa si la talla y color no están en Inventario', async () => {
    await expect(buscarVariante(makeTx([]) as never, 9, 5, 3)).rejects.toThrow(
      'no tiene esa talla y color',
    );
  });

  it('no elige una talla al azar cuando hay varias', async () => {
    await expect(
      buscarVariante(makeTx([M, { ...M, id: 2 }]) as never, 9),
    ).rejects.toThrow('Elige la talla');
  });
});
