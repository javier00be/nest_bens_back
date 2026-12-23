import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsEnum,
  IsOptional,
  IsBoolean,
  IsDateString,
  IsInt,
  IsPositive,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { TipoCupon } from '@prisma/client';

export class CreateCouponDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  codigo: string;

  @IsString()
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  descripcion?: string;

  @IsNumber()
  @IsPositive()
  valor: number;

  @IsEnum(TipoCupon)
  @IsOptional()
  tipo?: TipoCupon;

  // null = usos ilimitados
  @IsInt()
  @Min(1)
  @IsOptional()
  usosMaximos?: number | null;

  @IsDateString()
  @IsOptional()
  fechaExpiracion?: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
