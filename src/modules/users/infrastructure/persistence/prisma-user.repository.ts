import type { Prisma, Rol } from '@prisma/client';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserRepository } from '../../domain/user.repository';
import { User } from '../../domain/user.entity';

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: User & { password: string }): Promise<User> {
    const user = await this.prisma.usuario.create({
      data: {
        correo: data.correo,
        password: data.password,
        ...(data.rol && { rol: data.rol as Rol }),
      },
      select: { id: true, correo: true, rol: true, createdAt: true },
    });
    return user;
  }

  async findAll(): Promise<User[]> {
    return this.prisma.usuario.findMany({
      select: { id: true, correo: true, rol: true, createdAt: true },
    });
  }

  async findById(id: number): Promise<User | null> {
    return this.prisma.usuario.findUnique({
      where: { id },
      select: { id: true, correo: true, rol: true, createdAt: true },
    });
  }

  async findByEmail(
    correo: string,
  ): Promise<(User & { password: string }) | null> {
    return this.prisma.usuario.findUnique({ where: { correo } });
  }

  async update(id: number, user: Partial<User>): Promise<User> {
    return this.prisma.usuario.update({
      where: { id },
      data: user as Prisma.UsuarioUncheckedUpdateInput,
      select: { id: true, correo: true, rol: true, createdAt: true },
    });
  }

  async delete(id: number): Promise<void> {
    await this.prisma.usuario.delete({ where: { id } });
  }
}
