export interface OrderItemInput {
    productoId: number;
    tallaId?: number;
    colorId?: number;
    cantidad: number;
    precioUnitario?: number;
    omitirDescuento?: boolean;
}
export interface CreateOrderInput {
    clienteId: number;
    usuarioId?: number;
    medioPagoId?: number;
    tipoComprobanteId?: number;
    direccionEnvio?: string;
    observaciones?: string;
    origen?: 'ERP' | 'ECOMMERCE';
    cuponCodigo?: string;
    fechaEntrega?: string;
    detalles: OrderItemInput[];
}
