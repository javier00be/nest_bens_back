import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { OrdersService } from '../../../src/modules/orders/application/orders.service';
import { CreateOrderDto } from '../../../src/modules/orders/infrastructure/http/dto/create-order.dto';

const producto = {
  id: 1,
  nombre: 'CAMISA',
  precio: 100,
  tipoDescuento: 'SIN_DESCUENTO',
  valorDescuento: 0,
};
const variantes = [
  { productoId: 1, tallaId: 1, colorId: 1, precio: 120 },
  { productoId: 1, tallaId: 2, colorId: 1, precio: 0 },
];

function makeService(overrides: Partial<typeof producto> = {}) {
  const orders = {
    save: jest.fn((o) => Promise.resolve(o)),
    findVariants: jest.fn().mockResolvedValue(variantes),
  };
  const products = {
    findManyByIds: jest.fn().mockResolvedValue([{ ...producto, ...overrides }]),
  };
  const coupons = { findByCode: jest.fn().mockResolvedValue(null) };
  return new OrdersService(
    orders as never,
    coupons as never,
    products as never,
  );
}
const pedir = (s: OrdersService, detalle: object) =>
  s.create({
    clienteId: 1,
    detalles: [{ productoId: 1, cantidad: 2, ...detalle }],
  }) as Promise<any>;

describe('OrdersService.create()', () => {
  it('cobra el precio de la variante, con el IGV incluido', async () => {
    const order = await pedir(makeService(), { tallaId: 1, colorId: 1 });
    expect(order.total).toBe(240);
    expect(order.impuesto).toBe(36.61);
  });

  it('usa el precio del producto si la variante no tiene precio propio', async () => {
    expect((await pedir(makeService(), { tallaId: 2, colorId: 1 })).total).toBe(
      200,
    );
  });

  it('un descuento fijo mayor al precio deja el total en 0, nunca negativo', async () => {
    const s = makeService({ tipoDescuento: 'VALOR_FIJO', valorDescuento: 500 });
    expect((await pedir(s, { tallaId: 1, colorId: 1 })).total).toBe(0);
  });

  it('pide elegir talla y color si hay varias variantes', async () => {
    await expect(pedir(makeService(), {})).rejects.toThrow('Elige la talla');
  });

  it('rechaza una variante que no existe', async () => {
    await expect(
      pedir(makeService(), { tallaId: 9, colorId: 1 }),
    ).rejects.toThrow('no está disponible');
  });
});

describe('CreateOrderDto', () => {
  const errores = (detalles: object[]) =>
    validateSync(plainToInstance(CreateOrderDto, { clienteId: 1, detalles }))
      .length;

  it.each([-5, 0])('rechaza la cantidad %i', (cantidad) => {
    expect(errores([{ productoId: 1, cantidad }])).toBe(1);
  });
  it('rechaza un pedido sin productos', () => expect(errores([])).toBe(1));
  it('acepta un pedido válido', () =>
    expect(errores([{ productoId: 1, cantidad: 1 }])).toBe(0));
});
