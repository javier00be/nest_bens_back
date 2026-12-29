import { BadRequestException } from '@nestjs/common';
import { BannersService } from '../../../src/modules/banners/banners.service';
import { PrismaReviewRepository } from '../../../src/modules/reviews/infrastructure/persistence/prisma-review.repository';

const setup = (guardado: unknown, activas = 2, subida: unknown = {}) => {
  const prisma = {
    $executeRawUnsafe: jest.fn(),
    $queryRawUnsafe: jest.fn((sql: string) =>
      Promise.resolve(
        sql.includes('COUNT')
          ? [{ total: 1n }]
          : guardado
            ? [{ value: JSON.stringify(guardado) }]
            : [],
      ),
    ),
    producto: { count: jest.fn().mockResolvedValue(activas) },
  };
  const nube = { uploadBase64: jest.fn().mockResolvedValue(subida) };
  return {
    prisma,
    service: new BannersService(prisma as never, nube as never),
  };
};
const look = {
  titulo: 'Look',
  imagenUrl: 'https://x.com/a.jpg',
  productoIds: [1, 2],
};

describe('BannersService: contenido del inicio', () => {
  it('ignora secciones antiguas y completa las nuevas', async () => {
    const { service } = setup({ hero: false, bannerPromo: true });
    const config = await service.getSectionsConfig();
    expect(config).toMatchObject({ hero: false, look: true, resenas: true });
    expect(config).not.toHaveProperty('bannerPromo');
  });

  it('rechaza un look con prendas inactivas', async () => {
    const { service } = setup(null, 1);
    await expect(service.updateLook(look)).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });

  it('no guarda si la foto no se pudo subir', async () => {
    const { service, prisma } = setup(null);
    await expect(
      service.updateLook({ ...look, imagenUrl: 'data:image/png;base64,AA' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.$executeRawUnsafe).not.toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO HomeConfig'),
      'look',
      expect.anything(),
      expect.anything(),
    );
  });
});

describe('PrismaReviewRepository.findRecientes()', () => {
  it('publica solo el nombre y la inicial del apellido', async () => {
    const prisma = {
      resena: {
        findMany: jest.fn().mockResolvedValue([
          {
            id: 1,
            calificacion: 4,
            comentario: 'Bien',
            cliente: { nombre: 'Ana', apellido: 'Quispe' },
            producto: { id: 3, nombre: 'Polo', imagenes: null },
          },
        ]),
        aggregate: jest
          .fn()
          .mockResolvedValue({ _avg: { calificacion: 4 }, _count: 1 }),
      },
    };
    const res = await new PrismaReviewRepository(prisma as never).findRecientes(
      5,
    );
    expect(res).toMatchObject({ promedio: 4, total: 1 });
    expect(res.resenas[0].autor).toBe('Ana Q.');
    expect(JSON.stringify(res)).not.toContain('Quispe');
  });
});
