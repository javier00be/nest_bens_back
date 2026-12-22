import { Module } from '@nestjs/common';
import { FavoritesController } from './infrastructure/http/favorites.controller';
import { FavoritesService } from './application/favorites.service';
import { PrismaFavoriteRepository } from './infrastructure/persistence/prisma-favorite.repository';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [FavoritesController],
  providers: [
    {
      provide: 'FavoriteRepository',
      useClass: PrismaFavoriteRepository,
    },
    FavoritesService,
  ],
  exports: [FavoritesService],
})
export class FavoritesModule {}
