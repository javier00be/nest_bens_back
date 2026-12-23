import { NotFoundException } from '@nestjs/common';
import { HomeBlocksService } from '../../../src/modules/home-blocks/home-blocks.service';

function makePrisma() {
  const bloqueInicio = {
    findMany: jest.fn().mockResolvedValue([]),
    findUnique: jest.fn(),
    aggregate: jest.fn(),
    create: jest.fn((args) => Promise.resolve({ id: 99, ...args.data })),
    update: jest.fn((args) =>
      Promise.resolve({ id: args.where.id, ...args.data }),
    ),
    delete: jest.fn().mockResolvedValue({}),
  };
  const prisma = {
    bloqueInicio,
    $transaction: jest.fn((ops) => Promise.all(ops)),
  };
  return { prisma, bloqueInicio };
}

describe('HomeBlocksService', () => {
  it('pone un bloque nuevo al final de su tipo si no se indica orden', async () => {
    const { prisma, bloqueInicio } = makePrisma();
    bloqueInicio.aggregate.mockResolvedValue({ _max: { orden: 4 } });
    const service = new HomeBlocksService(prisma as never);
    const created = await service.create({
      tipo: 'BENEFICIO',
      titulo: 'Cambios fáciles',
    });
    expect(created.orden).toBe(5);
  });

  it('empieza en 1 cuando el tipo no tiene bloques', async () => {
    const { prisma, bloqueInicio } = makePrisma();
    bloqueInicio.aggregate.mockResolvedValue({ _max: { orden: null } });
    const service = new HomeBlocksService(prisma as never);
    const created = await service.create({ tipo: 'ANUNCIO', titulo: 'Nuevo' });
    expect(created.orden).toBe(1);
  });

  it('guarda el orden recibido como 1, 2, 3', async () => {
    const { prisma, bloqueInicio } = makePrisma();
    const service = new HomeBlocksService(prisma as never);
    await service.reorder([7, 3, 5]);
    expect(bloqueInicio.update).toHaveBeenNthCalledWith(1, {
      where: { id: 7 },
      data: { orden: 1 },
    });
    expect(bloqueInicio.update).toHaveBeenNthCalledWith(2, {
      where: { id: 3 },
      data: { orden: 2 },
    });
    expect(bloqueInicio.update).toHaveBeenNthCalledWith(3, {
      where: { id: 5 },
      data: { orden: 3 },
    });
  });

  it('responde 404 al editar o borrar un bloque que no existe', async () => {
    const { prisma, bloqueInicio } = makePrisma();
    bloqueInicio.findUnique.mockResolvedValue(null);
    const service = new HomeBlocksService(prisma as never);
    await expect(service.update(1, { titulo: 'x' })).rejects.toBeInstanceOf(
      NotFoundException,
    );
    await expect(service.remove(1)).rejects.toBeInstanceOf(NotFoundException);
  });
});
