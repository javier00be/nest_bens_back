import { Coupon } from '../../../src/modules/coupons/domain/coupon.entity';
import { CouponsService } from '../../../src/modules/coupons/application/coupons.service';

const makeService = (coupon: Coupon | null) => {
  const repo = { findByCode: jest.fn().mockResolvedValue(coupon) };
  const prisma = { cupon: { create: jest.fn() } };
  return {
    repo,
    prisma,
    service: new CouponsService(prisma as never, repo as never),
  };
};

describe('CouponsService', () => {
  it('encuentra el cupón aunque se escriba en minúsculas', async () => {
    const { repo, service } = makeService(
      new Coupon(1, 'DIEZ', 10, 'PORCENTAJE', null, 0, true, null),
    );
    await service.findOne(' diez ');
    expect(repo.findByCode).toHaveBeenCalledWith('DIEZ');
  });

  it('rechaza un cupón agotado al validarlo', async () => {
    const { service } = makeService(
      new Coupon(1, 'DIEZ', 10, 'PORCENTAJE', 1, 1, true, null),
    );
    await expect(service.findOne('DIEZ')).rejects.toThrow('no es válido');
  });

  it('no permite un porcentaje mayor a 100', async () => {
    const { service, prisma } = makeService(null);
    await expect(
      service.create({ codigo: 'X', valor: 150, tipo: 'PORCENTAJE' }),
    ).rejects.toThrow('100');
    expect(prisma.cupon.create).not.toHaveBeenCalled();
  });
});
