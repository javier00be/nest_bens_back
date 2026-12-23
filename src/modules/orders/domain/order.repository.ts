import { Order } from './order.entity';

export interface VarianteProducto {
  productoId: number;
  tallaId: number;
  colorId: number;
  precio: number;
}

export interface OrderRepository {
  findVariants(productIds: number[]): Promise<VarianteProducto[]>;
  save(order: Order): Promise<unknown>;
  findById(id: number): Promise<unknown>;
  findAll(): Promise<unknown[]>;
  confirmPayment(
    id: number,
    medioPagoId: number,
    tipoComprobanteId?: number,
  ): Promise<unknown>;
  cancel(id: number): Promise<unknown>;
  findByUsuarioId(usuarioId: number): Promise<unknown[]>;
}
