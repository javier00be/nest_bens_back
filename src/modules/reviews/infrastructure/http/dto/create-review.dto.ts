import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreateReviewDto {
  @ApiProperty({ description: 'ID del producto' })
  @IsInt()
  productoId: number;

  @ApiProperty({ description: 'Calificación de 1 a 5', minimum: 1, maximum: 5 })
  @IsInt()
  @Min(1)
  @Max(5)
  calificacion: number;

  @ApiProperty({ description: 'Comentario u opinión sobre la prenda' })
  @IsString()
  @IsNotEmpty()
  comentario: string;
}
