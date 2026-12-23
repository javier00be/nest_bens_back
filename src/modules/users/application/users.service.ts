import { Inject, Injectable } from '@nestjs/common';
import type { UserRepository } from '../domain/user.repository';
import type { User } from '../domain/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @Inject('UserRepository')
    private readonly repo: UserRepository,
  ) {}

  async create(data: {
    correo: string;
    password: string;
    rol?: string;
  }): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return this.repo.create({
      correo: data.correo,
      rol: data.rol,
      password: hashedPassword,
    });
  }

  findAll(): Promise<User[]> {
    return this.repo.findAll();
  }

  findOne(id: number): Promise<User | null> {
    return this.repo.findById(id);
  }

  async update(
    id: number,
    data: Partial<User> & { password?: string },
  ): Promise<User> {
    const { password, ...user } = data;
    if (!password) return this.repo.update(id, user);
    return this.repo.update(id, {
      ...user,
      password: await bcrypt.hash(password, 10),
    } as Partial<User>);
  }

  remove(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
