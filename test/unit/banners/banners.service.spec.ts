import { BannersService } from '../../../src/modules/banners/banners.service';

function makePrisma(opts: { hasColumn: boolean; franjas: number }) {
  const executed: string[] = [];
  const prisma = {
    $executeRawUnsafe: jest.fn((sql: string) => {
      executed.push(sql);
      return Promise.resolve(0);
    }),
    $queryRawUnsafe: jest.fn((sql: string) => {
      if (sql.includes('information_schema.COLUMNS'))
        return Promise.resolve([{ total: BigInt(opts.hasColumn ? 1 : 0) }]);
      if (sql.includes("ubicacion = 'FRANJA'"))
        return Promise.resolve([{ total: BigInt(opts.franjas) }]);
      if (sql.includes('COUNT(*)'))
        return Promise.resolve([{ total: BigInt(3) }]);
      return Promise.resolve([]);
    }),
  };
  return { prisma, executed };
}

describe('BannersService', () => {
  it('agrega la columna ubicacion y crea las 3 franjas si faltan', async () => {
    const { prisma, executed } = makePrisma({ hasColumn: false, franjas: 0 });
    const service = new BannersService(prisma as never, {} as never);
    await service.ensureTablesExist();
    expect(executed.some((s) => s.includes('ADD COLUMN ubicacion'))).toBe(true);
    expect(
      executed.filter(
        (s) => s.includes('INSERT INTO Banner') && s.includes("'FRANJA'"),
      ),
    ).toHaveLength(3);
  });

  it('no repite la columna ni las franjas cuando ya existen', async () => {
    const { prisma, executed } = makePrisma({ hasColumn: true, franjas: 3 });
    const service = new BannersService(prisma as never, {} as never);
    await service.ensureTablesExist();
    await service.ensureTablesExist();
    expect(executed.some((s) => s.includes('ADD COLUMN'))).toBe(false);
    expect(executed.some((s) => s.includes('INSERT INTO Banner'))).toBe(false);
    // la segunda llamada no vuelve a tocar la base
    expect(executed.filter((s) => s.includes('CREATE TABLE'))).toHaveLength(2);
  });

  it('filtra por ubicacion y por activos', async () => {
    const { prisma } = makePrisma({ hasColumn: true, franjas: 3 });
    const service = new BannersService(prisma as never, {} as never);
    await service.findAll(true, 'FRANJA');
    const last = prisma.$queryRawUnsafe.mock.calls.at(-1) as unknown[];
    expect(last[0]).toContain('WHERE activo = 1 AND ubicacion = ?');
    expect(last[1]).toBe('FRANJA');
  });
});
