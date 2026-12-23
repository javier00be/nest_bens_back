import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { CreateOrderInput } from './create-order.input';
import { Order } from '../domain/order.entity';
import { OrderItem } from '../domain/order-item.entity';
import type { OrderRepository } from '../domain/order.repository';
import type { CouponRepository } from '../../coupons/domain/coupon.repository';
import type { ProductRepository } from '../../products/domain/product.repository';

/** IGV vigente en Perú, ya incluido en los precios de venta. */
const IGV = 0.18;

@Injectable()
export class OrdersService {
  constructor(
    @Inject('OrderRepository')
    private readonly orderRepository: OrderRepository,
    @Inject('CouponRepository')
    private readonly couponRepository: CouponRepository,
    @Inject('ProductRepository')
    private readonly productRepository: ProductRepository,
  ) {}

  async create(dto: CreateOrderInput): Promise<unknown> {
    // 1. Obtener datos de productos (precios y descuentos)
    const productIds = dto.detalles.map((d) => d.productoId);
    const uniqueProductIds = [...new Set(productIds)];
    const products =
      await this.productRepository.findManyByIds(uniqueProductIds);

    if (products.length !== uniqueProductIds.length) {
      throw new NotFoundException('Uno o más productos no fueron encontrados.');
    }

    // 2. Resolver la variante (talla/color): define el stock y el precio
    const variantes = await this.orderRepository.findVariants(uniqueProductIds);
    const elegir = (d: CreateOrderInput['detalles'][number]) => {
      const posibles = variantes.filter(
        (v) =>
          v.productoId === d.productoId &&
          (d.tallaId === undefined || v.tallaId === d.tallaId) &&
          (d.colorId === undefined || v.colorId === d.colorId),
      );
      const nombre = products.find((p) => p.id === d.productoId)!.nombre;
      if (posibles.length === 0) {
        throw new BadRequestException(
          `"${nombre}" no está disponible en esa talla y color.`,
        );
      }
      if (posibles.length > 1) {
        throw new BadRequestException(
          `Elige la talla y el color de "${nombre}".`,
        );
      }
      return posibles[0];
    };

    // 3. Crear los ítems del pedido con precios y descuentos reales
    const orderItems = dto.detalles.map((detail) => {
      const product = products.find((p) => p.id === detail.productoId)!;
      const variante = elegir(detail);
      // Precio pactado por un vendedor en el ERP; si no viene, el de la
      // variante y, si esta no tiene precio propio, el del producto.
      const precio =
        detail.precioUnitario ??
        (variante.precio > 0 ? variante.precio : Number(product.precio));
      const tipoDescuento = detail.omitirDescuento
        ? 'SIN_DESCUENTO'
        : (product.tipoDescuento ?? 'SIN_DESCUENTO');
      const valorDescuento = detail.omitirDescuento
        ? 0
        : Number(product.valorDescuento ?? 0);
      return OrderItem.create(
        product.id!,
        variante.tallaId,
        variante.colorId,
        detail.cantidad,
        precio,
        tipoDescuento,
        valorDescuento,
      );
    });

    // 4. Crear la entidad Order (calcula subtotales automáticamente)
    const order = new Order(
      dto.clienteId,
      dto.usuarioId ?? null,
      orderItems,
      0,
      0,
      0,
      0,
      0,
      null,
      dto.medioPagoId ?? null,
      dto.tipoComprobanteId ?? null,
      dto.direccionEnvio ?? null,
      dto.observaciones ?? null,
      dto.origen ?? 'ERP',
      dto.fechaEntrega ?? null,
    );

    // 5. Aplicar cupón si existe
    if (dto.cuponCodigo) {
      const coupon = await this.couponRepository.findByCode(dto.cuponCodigo);
      if (!coupon)
        throw new BadRequestException('El código de cupón no existe.');
      try {
        order.applyCoupon(coupon);
      } catch (error) {
        throw new BadRequestException((error as Error).message);
      }
    }

    // 6. Desglosar el IGV incluido en el total
    order.desglosarIgv(IGV);

    // 7. Persistir (el repositorio valida stock y descuenta inventario en transacción)
    return this.orderRepository.save(order);
  }

  findAll(): Promise<unknown[]> {
    return this.orderRepository.findAll();
  }

  findOne(id: number): Promise<unknown> {
    return this.orderRepository.findById(id);
  }

  confirmPayment(
    id: number,
    medioPagoId: number,
    tipoComprobanteId?: number,
  ): Promise<unknown> {
    return this.orderRepository.confirmPayment(
      id,
      medioPagoId,
      tipoComprobanteId,
    );
  }

  cancel(id: number): Promise<unknown> {
    return this.orderRepository.cancel(id);
  }

  findMyOrders(usuarioId: number): Promise<unknown[]> {
    return this.orderRepository.findByUsuarioId(usuarioId);
  }
}
