"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toDomainProduct = toDomainProduct;
function toDomainProduct(raw) {
    return {
        id: raw.id,
        nombre: raw.nombre,
        descripcion: raw.descripcion ?? null,
        precio: Number(raw.precio),
        categoriaId: raw.categoriaId,
        marcaId: raw.marcaId,
        imagenes: Array.isArray(raw.imagenes) ? raw.imagenes : [],
        sku: raw.sku ?? undefined,
        tipoDescuento: raw.tipoDescuento ?? 'SIN_DESCUENTO',
        valorDescuento: raw.valorDescuento != null ? Number(raw.valorDescuento) : undefined,
        createdAt: raw.createdAt,
        categoria: raw.categoria ?? undefined,
        marca: raw.marca ?? undefined,
        color: raw.colores?.map((c) => c.nombre) ?? [],
    };
}
//# sourceMappingURL=product.mapper.js.map