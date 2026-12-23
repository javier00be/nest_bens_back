import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { FavoriteRepository } from '../domain/favorite.repository';
import type { Favorite } from '../domain/favorite.entity';

@Injectable()
export class FavoritesService {
  constructor(
    @Inject('FavoriteRepository')
    private readonly repo: FavoriteRepository,
  ) {}

  private async resolveClienteId(usuarioId: number): Promise<number> {
    const clienteId = await this.repo.findClienteIdByUsuarioId(usuarioId);
    if (!clienteId)
      throw new NotFoundException(
        'No se encontró un cliente asociado a este usuario',
      );
    return clienteId;
  }

  async getMyFavorites(usuarioId: number): Promise<Favorite[]> {
    const clienteId = await this.resolveClienteId(usuarioId);
    return this.repo.findByClienteId(clienteId);
  }

  async addFavorite(usuarioId: number, productoId: number): Promise<Favorite> {
    const clienteId = await this.resolveClienteId(usuarioId);
    return this.repo.add(clienteId, productoId);
  }

  async removeFavorite(
    usuarioId: number,
    productoId: number,
  ): Promise<{ success: boolean }> {
    const clienteId = await this.resolveClienteId(usuarioId);
    await this.repo.remove(clienteId, productoId);
    return { success: true };
  }

  async toggleFavorite(
    usuarioId: number,
    productoId: number,
  ): Promise<{ isFavorite: boolean }> {
    const clienteId = await this.resolveClienteId(usuarioId);
    const exists = await this.repo.isFavorite(clienteId, productoId);
    if (exists) {
      await this.repo.remove(clienteId, productoId);
      return { isFavorite: false };
    } else {
      await this.repo.add(clienteId, productoId);
      return { isFavorite: true };
    }
  }

  async checkIsFavorite(
    usuarioId: number,
    productoId: number,
  ): Promise<{ isFavorite: boolean }> {
    const clienteId = await this.repo.findClienteIdByUsuarioId(usuarioId);
    if (!clienteId) return { isFavorite: false };
    const isFavorite = await this.repo.isFavorite(clienteId, productoId);
    return { isFavorite };
  }
}
