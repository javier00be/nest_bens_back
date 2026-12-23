import { ForbiddenException } from '@nestjs/common';
import { ReviewsService } from '../../../src/modules/reviews/application/reviews.service';

const dto = { productoId: 1, calificacion: 5, comentario: 'Buena' };
const makeRepo = (compro: boolean) => ({
  findClienteIdByUsuarioId: jest.fn().mockResolvedValue(7),
  hasPurchased: jest.fn().mockResolvedValue(compro),
  create: jest.fn().mockResolvedValue({ id: 1 }),
});

describe('ReviewsService.createReview()', () => {
  it('rechaza a quien no compró el producto', async () => {
    const repo = makeRepo(false);
    await expect(
      new ReviewsService(repo as never).createReview(1, dto),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('acepta a quien lo compró', async () => {
    const repo = makeRepo(true);
    await new ReviewsService(repo as never).createReview(1, dto);
    expect(repo.create).toHaveBeenCalledWith(7, dto);
  });
});
