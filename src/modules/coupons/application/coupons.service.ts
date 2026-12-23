import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCouponDto } from '../infrastructure/http/dto/create-coupon.dto';
import type { CouponRepository } from '../domain/coupon.repository';

@Injectable()
export class CouponsService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject('CouponRepository')
    private readonly couponRepository: CouponRepository,
  ) {}

  async create(createCouponDto: CreateCouponDto) {
    const tipo = createCouponDto.tipo ?? 'PORCENTAJE';
    if (tipo === 'PORCENTAJE' && createCouponDto.valor > 100) {
      throw new BadRequestException(
        'Un cupón de porcentaje no puede superar el 100 %.',
      );
    }
    return this.prisma.cupon.create({
      data: {
        codigo: createCouponDto.codigo,
        descripcion: createCouponDto.descripcion,
        valor: createCouponDto.valor,
        tipo,
        usosMaximos: createCouponDto.usosMaximos,
        fechaExpiracion: createCouponDto.fechaExpiracion
          ? new Date(createCouponDto.fechaExpiracion)
          : null,
        activo: createCouponDto.activo ?? true,
      },
    });
  }

  async findAll() {
    return this.prisma.cupon.findMany({ orderBy: { createdAt: 'desc' } });
  }

  /** Activa o desactiva un cupón (no se borra: puede tener pedidos asociados). */
  async setActive(id: number, activo: boolean) {
    return this.prisma.cupon.update({ where: { id }, data: { activo } });
  }

  async findOne(codigo: string) {
    const coupon = await this.couponRepository.findByCode(
      codigo.trim().toUpperCase(),
    );
    if (!coupon) {
      throw new NotFoundException(`Cupón con código ${codigo} no encontrado`);
    }
    if (!coupon.isValid()) {
      throw new BadRequestException(
        'El cupón no es válido, ya expiró o no tiene usos disponibles.',
      );
    }
    return coupon;
  }
}
