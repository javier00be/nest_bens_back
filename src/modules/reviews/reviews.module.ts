import { Module } from '@nestjs/common';
import { ReviewsController } from './infrastructure/http/reviews.controller';
import { ReviewsService } from './application/reviews.service';
import { PrismaReviewRepository } from './infrastructure/persistence/prisma-review.repository';

@Module({
  controllers: [ReviewsController],
  providers: [
    ReviewsService,
    {
      provide: 'ReviewRepository',
      useClass: PrismaReviewRepository,
    },
  ],
  exports: [ReviewsService],
})
export class ReviewsModule {}
