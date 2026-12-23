import { IsBoolean } from 'class-validator';

export class UpdateCouponDto {
  @IsBoolean()
  activo!: boolean;
}
