import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { HomeBlocksController } from './home-blocks.controller';
import { HomeBlocksService } from './home-blocks.service';

@Module({
  imports: [PrismaModule],
  controllers: [HomeBlocksController],
  providers: [HomeBlocksService],
})
export class HomeBlocksModule {}
