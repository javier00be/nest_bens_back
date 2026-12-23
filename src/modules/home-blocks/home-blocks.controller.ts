import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { HomeBlocksService } from './home-blocks.service';
import {
  CreateHomeBlockDto,
  ReorderHomeBlocksDto,
  UpdateHomeBlockDto,
} from './dto/home-block.dto';

@ApiTags('Bloques del inicio')
@Controller('home-blocks')
export class HomeBlocksController {
  constructor(private readonly service: HomeBlocksService) {}

  // Tienda: solo los activos
  @Public()
  @Get()
  findActive() {
    return this.service.findActive();
  }

  // ERP: lo que ve el cliente en la tienda lo decide solo un administrador
  @ApiBearerAuth()
  @Roles('ADMINISTRADOR')
  @Get('admin/all')
  findAll() {
    return this.service.findAll();
  }

  @ApiBearerAuth()
  @Roles('ADMINISTRADOR')
  @Post()
  create(@Body() dto: CreateHomeBlockDto) {
    return this.service.create(dto);
  }

  // Va antes de ':id' para que "reorder" no se lea como un id
  @ApiBearerAuth()
  @Roles('ADMINISTRADOR')
  @Patch('reorder')
  reorder(@Body() dto: ReorderHomeBlocksDto) {
    return this.service.reorder(dto.ids);
  }

  @ApiBearerAuth()
  @Roles('ADMINISTRADOR')
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateHomeBlockDto,
  ) {
    return this.service.update(id, dto);
  }

  @ApiBearerAuth()
  @Roles('ADMINISTRADOR')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
