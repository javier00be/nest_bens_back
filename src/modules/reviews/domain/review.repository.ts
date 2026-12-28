import { Review } from './review.entity';

export interface ReviewStats {
  reviews: Review[];
  average: number;
  total: number;
}

/** Reseña para el inicio de la tienda: sin apellido completo ni ids del cliente. */
export interface ResenaPublica {
  id: number;
  calificacion: number;
  comentario: string;
  autor: string;
  createdAt: Date;
  producto: { id: number; nombre: string; imagen: string | null };
}

export interface ResenasRecientes {
  resenas: ResenaPublica[];
  promedio: number | null;
  total: number;
}

export interface ReviewRepository {
  findRecientes(limit: number): Promise<ResenasRecientes>;
  create(
    clienteId: number,
    data: { productoId: number; calificacion: number; comentario: string },
  ): Promise<Review>;
  hasPurchased(clienteId: number, productoId: number): Promise<boolean>;
  findByProductId(productoId: number): Promise<ReviewStats>;
  findClienteIdByUsuarioId(usuarioId: number): Promise<number | null>;
}
