import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Controller, Get, Post, Delete, Param, ParseIntPipe, Request } from '@nestjs/common';
import { FavoritesService } from '../../application/favorites.service';
import { EcommerceAccess } from '../../../../common/decorators/roles.decorator';

@ApiTags('Favorites')
@ApiBearerAuth()
@EcommerceAccess()
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  getMyFavorites(@Request() req) {
    return this.favoritesService.getMyFavorites(req.user.userId);
  }

  @Post(':productId')
  addFavorite(@Param('productId', ParseIntPipe) productId: number, @Request() req) {
    return this.favoritesService.addFavorite(req.user.userId, productId);
  }

  @Post(':productId/toggle')
  toggleFavorite(@Param('productId', ParseIntPipe) productId: number, @Request() req) {
    return this.favoritesService.toggleFavorite(req.user.userId, productId);
  }

  @Delete(':productId')
  removeFavorite(@Param('productId', ParseIntPipe) productId: number, @Request() req) {
    return this.favoritesService.removeFavorite(req.user.userId, productId);
  }

  @Get('check/:productId')
  checkIsFavorite(@Param('productId', ParseIntPipe) productId: number, @Request() req) {
    return this.favoritesService.checkIsFavorite(req.user.userId, productId);
  }
}
