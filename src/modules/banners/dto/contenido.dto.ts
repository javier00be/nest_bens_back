import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

/** "Completa tu look": una foto y las prendas que la forman. */
export class LookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  titulo: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  descripcion?: string;

  @IsString()
  @IsNotEmpty()
  imagenUrl: string;

  @IsArray()
  @ArrayMaxSize(4)
  @ArrayUnique()
  @IsInt({ each: true })
  productoIds: number[]; // La tienda lo muestra con 2 o más; con menos queda como borrador
}

export class DatoTallerDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  titulo: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  detalle: string;
}

/** "Hecho en nuestro taller": foto o video y hasta 3 datos cortos. */
export class TallerDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  titulo: string;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  descripcion?: string;

  @IsString()
  @IsNotEmpty()
  imagenUrl: string;

  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  videoUrl?: string;

  @IsArray()
  @ArrayMaxSize(3)
  @ValidateNested({ each: true })
  @Type(() => DatoTallerDto)
  datos: DatoTallerDto[];
}
