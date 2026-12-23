import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export const TIPOS_BLOQUE = ['ANUNCIO', 'BENEFICIO'] as const;
export type TipoBloque = (typeof TIPOS_BLOQUE)[number];

/** Íconos que el front sabe dibujar. Mantener igual a la lista del front. */
export const ICONOS_BLOQUE = [
  'truck',
  'shield',
  'refresh',
  'zap',
  'credit-card',
  'gift',
  'clock',
  'star',
  'heart',
  'package',
  'phone',
  'tag',
] as const;

export class CreateHomeBlockDto {
  @IsIn(TIPOS_BLOQUE)
  tipo!: TipoBloque;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  titulo!: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  descripcion?: string;

  @IsOptional()
  @IsIn(ICONOS_BLOQUE)
  icono?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  orden?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}

export class UpdateHomeBlockDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  titulo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  descripcion?: string | null;

  @IsOptional()
  @IsIn(ICONOS_BLOQUE)
  icono?: string | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  orden?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}

export class ReorderHomeBlocksDto {
  /** Ids en el orden en que deben mostrarse (de un mismo tipo). */
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  ids!: number[];
}
