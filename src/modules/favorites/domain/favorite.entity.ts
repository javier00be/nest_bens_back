import { Product } from '../../products/domain/product.entity';

export interface Favorite {
  id?: number;
  clienteId: number;
  productoId: number;
  producto?: Product;
  createdAt?: Date;
}
