import { round2 } from '../../../common/utils/money';

export class OrderItem {
  constructor(
    public readonly productoId: number,
    public readonly tallaId: number | undefined,
    public readonly colorId: number | undefined,
    public readonly cantidad: number,
    public readonly precioUnitario: number,
    public readonly descuento: number,
    public readonly subtotal: number,
  ) {}

  static create(
    productoId: number,
    tallaId: number | undefined,
    colorId: number | undefined,
    cantidad: number,
    precio: number,
    tipoDescuento: 'PORCENTAJE' | 'VALOR_FIJO' | 'SIN_DESCUENTO',
    valorDescuentoProducto: number,
  ): OrderItem {
    let descuentoUnitario = 0;

    if (tipoDescuento === 'PORCENTAJE') {
      descuentoUnitario = precio * (valorDescuentoProducto / 100);
    } else if (tipoDescuento === 'VALOR_FIJO') {
      descuentoUnitario = valorDescuentoProducto;
    }

    // El descuento nunca puede superar el precio; los importes van en céntimos exactos.
    descuentoUnitario = round2(Math.min(descuentoUnitario, precio));
    const subtotal = round2((precio - descuentoUnitario) * cantidad);

    return new OrderItem(
      productoId,
      tallaId,
      colorId,
      cantidad,
      precio,
      round2(descuentoUnitario * cantidad),
      subtotal,
    );
  }
}
