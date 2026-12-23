import { round2 } from '../../../common/utils/money';
import { OrderItem } from './order-item.entity';
import { Coupon } from '../../coupons/domain/coupon.entity';

export class Order {
  constructor(
    public readonly clienteId: number,
    public readonly usuarioId: number | null,
    public readonly items: OrderItem[],
    public subtotal: number = 0,
    public impuesto: number = 0,
    public descuento: number = 0,
    public descuentoCupon: number = 0,
    public total: number = 0,
    public cuponId: number | null = null,
    public medioPagoId: number | null = null,
    public tipoComprobanteId: number | null = null,
    public direccionEnvio: string | null = null,
    public observaciones: string | null = null,
    public origen: 'ERP' | 'ECOMMERCE' = 'ERP',
    public fechaEntrega: string | null = null,
  ) {
    this.calculateTotals();
  }

  private calculateTotals(): void {
    // 1. Sumamos subtotales y descuentos de los productos individuales
    this.subtotal = round2(
      this.items.reduce((acc, item) => acc + item.subtotal, 0),
    );
    this.descuento = round2(
      this.items.reduce((acc, item) => acc + item.descuento, 0),
    );

    // Por defecto, el total es el subtotal
    this.total = this.subtotal;
  }

  applyCoupon(coupon: Coupon): void {
    if (!coupon.isValid()) {
      throw new Error(
        'El cupón no es válido, ya expiró o no tiene usos disponibles.',
      );
    }

    // El descuento del cupón se aplica sobre el subtotal que ya tiene los descuentos por producto
    this.descuentoCupon = round2(coupon.calculateDiscount(this.subtotal));
    this.descuento = round2(this.descuento + this.descuentoCupon);

    this.total = round2(this.total - this.descuentoCupon);
    this.cuponId = coupon.id;
  }

  /**
   * Los precios ya incluyen IGV: se calcula cuánto del total corresponde al
   * impuesto, sin sumarlo otra vez. Llamar después de aplicar el cupón.
   */
  desglosarIgv(tasa: number): void {
    this.impuesto = round2(this.total - this.total / (1 + tasa));
  }
}
