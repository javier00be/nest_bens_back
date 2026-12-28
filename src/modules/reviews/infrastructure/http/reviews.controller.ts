import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  Controller,
  DefaultValuePipe,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Query,
  Request,
} from '@nestjs/common';
import { ReviewsService } from '../../application/reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { EcommerceAccess } from '../../../../common/decorators/roles.decorator';
import { Public } from '../../../../common/decorators/public.decorator';
import type { AuthRequest } from '../../../../common/types/auth-request';

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Public()
  @ApiOperation({
    summary: 'Obtener todas las valoraciones y promedio de un producto',
  })
  @Get('product/:productId')
  getReviewsForProduct(@Param('productId', ParseIntPipe) productId: number) {
    return this.reviewsService.getReviewsForProduct(productId);
  }

  @Public()
  @ApiOperation({ summary: 'Últimas reseñas de la tienda y promedio general' })
  @Get('recientes')
  getRecientes(
    @Query('limit', new DefaultValuePipe(9), ParseIntPipe) limit: number,
  ) {
    return this.reviewsService.getRecientes(limit);
  }

  @ApiBearerAuth()
  @EcommerceAccess()
  @ApiOperation({ summary: 'Crear una valoración y reseña de un producto' })
  @Post()
  createReview(@Body() dto: CreateReviewDto, @Request() req: AuthRequest) {
    return this.reviewsService.createReview(req.user.userId, dto);
  }
}
