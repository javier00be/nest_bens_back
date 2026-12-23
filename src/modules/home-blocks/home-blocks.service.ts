import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import type {
  CreateHomeBlockDto,
  UpdateHomeBlockDto,
} from './dto/home-block.dto';

@Injectable()
export class HomeBlocksService {
  constructor(private readonly prisma: PrismaService) {}

  /** Bloques visibles en la tienda, en su orden. */
  findActive() {
    return this.prisma.bloqueInicio.findMany({
      where: { activo: true },
      orderBy: [{ tipo: 'asc' }, { orden: 'asc' }, { id: 'asc' }],
    });
  }

  /** Todos los bloques, activos o no, para el ERP. */
  findAll() {
    return this.prisma.bloqueInicio.findMany({
      orderBy: [{ tipo: 'asc' }, { orden: 'asc' }, { id: 'asc' }],
    });
  }

  async create(dto: CreateHomeBlockDto) {
    // Si no se indica orden, el bloque nuevo va al final de su tipo.
    const orden =
      dto.orden ??
      ((
        await this.prisma.bloqueInicio.aggregate({
          where: { tipo: dto.tipo },
          _max: { orden: true },
        })
      )._max.orden ?? 0) + 1;
    return this.prisma.bloqueInicio.create({ data: { ...dto, orden } });
  }

  async update(id: number, dto: UpdateHomeBlockDto) {
    await this.ensureExists(id);
    return this.prisma.bloqueInicio.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.ensureExists(id);
    await this.prisma.bloqueInicio.delete({ where: { id } });
    return { id, eliminado: true };
  }

  /** Guarda el nuevo orden en una sola transacción. */
  async reorder(ids: number[]) {
    await this.prisma.$transaction(
      ids.map((id, i) =>
        this.prisma.bloqueInicio.update({
          where: { id },
          data: { orden: i + 1 },
        }),
      ),
    );
    return this.findAll();
  }

  private async ensureExists(id: number) {
    const found = await this.prisma.bloqueInicio.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!found) throw new NotFoundException(`Bloque ${id} no encontrado`);
  }
}
