import {
  IsArray,
  IsHexColor,
  IsIn,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateProductDto {
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  nombre: string;

  @IsString()
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  descripcion?: string;

  @IsNumber()
  @IsPositive()
  precio: number;

  @IsNumber()
  categoriaId: number;

  @IsNumber()
  marcaId: number;

  @IsArray()
  @IsHexColor({ each: true })
  @IsOptional()
  color?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tallas?: string[];

  @IsIn(['ACTIVO', 'INACTIVO'])
  @IsOptional()
  estado?: 'ACTIVO' | 'INACTIVO';

  @IsString()
  @IsOptional()
  sku?: string;

  @IsIn(['PORCENTAJE', 'VALOR_FIJO', 'SIN_DESCUENTO'])
  @IsOptional()
  tipoDescuento?: 'PORCENTAJE' | 'VALOR_FIJO' | 'SIN_DESCUENTO';

  @IsNumber()
  @Min(0)
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => (value ? Number(value) : value))
  valorDescuento?: number;

  @IsArray()
  @IsOptional()
  imagenes?: string[];

  @IsString()
  @IsOptional()
  modelo?: string;

  @IsString()
  @IsOptional()
  entalle?: string;

  @IsString()
  @IsOptional()
  composicion?: string;

  @IsString()
  @IsOptional()
  hechoEn?: string;

  @IsString()
  @IsOptional()
  cuidado?: string;

  @IsString()
  @IsOptional()
  videoUrl?: string;
}
