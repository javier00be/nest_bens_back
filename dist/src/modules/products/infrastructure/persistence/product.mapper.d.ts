import { Product } from '../../domain/product.entity';
type PrismaProductRaw = {
    id: number;
    nombre: string;
    descripcion?: string | null;
    precio: {
        toString(): string;
    } | number;
    categoriaId: number;
    marcaId: number;
    imagenes?: unknown;
    sku?: string | null;
    tipoDescuento?: string;
    valorDescuento?: {
        toString(): string;
    } | number | null;
    createdAt?: Date;
    categoria?: {
        id: number;
        nombre: string;
    } | null;
    marca?: {
        id: number;
        nombre: string;
    } | null;
    colores?: Array<{
        nombre: string;
    }>;
};
export declare function toDomainProduct(raw: PrismaProductRaw): Product;
export {};
