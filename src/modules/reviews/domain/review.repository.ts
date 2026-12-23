import { Review } from './review.entity';

export interface ReviewStats {
  reviews: Review[];
  average: number;
  total: number;
}

export interface ReviewRepository {
  create(
    clienteId: number,
    data: { productoId: number; calificacion: number; comentario: string },
  ): Promise<Review>;
  hasPurchased(clienteId: number, productoId: number): Promise<boolean>;
  findByProductId(productoId: number): Promise<ReviewStats>;
  findClienteIdByUsuarioId(usuarioId: number): Promise<number | null>;
}
