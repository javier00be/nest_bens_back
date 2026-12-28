import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type {
  ResenasRecientes,
  ReviewRepository,
  ReviewStats,
} from '../domain/review.repository';
import type { Review } from '../domain/review.entity';
import { CreateReviewDto } from '../infrastructure/http/dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @Inject('ReviewRepository')
    private readonly repo: ReviewRepository,
  ) {}

  async getReviewsForProduct(productId: number): Promise<ReviewStats> {
    return this.repo.findByProductId(productId);
  }

  getRecientes(limit = 9): Promise<ResenasRecientes> {
    return this.repo.findRecientes(Math.min(Math.max(limit, 1), 20));
  }

  async createReview(usuarioId: number, dto: CreateReviewDto): Promise<Review> {
    const clienteId = await this.repo.findClienteIdByUsuarioId(usuarioId);
    if (!clienteId) {
      throw new NotFoundException(
        'No se encontró el cliente asociado a este usuario',
      );
    }
    if (!(await this.repo.hasPurchased(clienteId, dto.productoId))) {
      throw new ForbiddenException(
        'Solo puedes opinar sobre productos que hayas comprado.',
      );
    }
    return this.repo.create(clienteId, dto);
  }
}
