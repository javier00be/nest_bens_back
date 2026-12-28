import {
  IsString,
  IsOptional,
  IsBoolean,
  IsNumber,
  MaxLength,
} from 'class-validator';

export class CreateBannerDto {
  @IsString()
  @MaxLength(255)
  titulo: string;

  @IsOptional()
  @IsString()
  subtitulo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  tag?: string;

  @IsString()
  imagenUrl: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  linkUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  botonTexto?: string;

  @IsOptional()
  @IsNumber()
  orden?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}

export class UpdateBannerDto {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  titulo?: string;

  @IsOptional()
  @IsString()
  subtitulo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  tag?: string;

  @IsOptional()
  @IsString()
  imagenUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  linkUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  botonTexto?: string;

  @IsOptional()
  @IsNumber()
  orden?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
