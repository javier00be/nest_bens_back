import { Favorite } from './favorite.entity';

export interface FavoriteRepository {
  findClienteIdByUsuarioId(usuarioId: number): Promise<number | null>;
  add(clienteId: number, productoId: number): Promise<Favorite>;
  remove(clienteId: number, productoId: number): Promise<void>;
  findByClienteId(clienteId: number): Promise<Favorite[]>;
  isFavorite(clienteId: number, productoId: number): Promise<boolean>;
}
