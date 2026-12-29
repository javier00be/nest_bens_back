import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Put,
  Body,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BannersService, SectionsConfig } from './banners.service';
import { BANNER_UBICACIONES } from './banner-ubicacion';
import type { BannerUbicacion } from './banner-ubicacion';
import { CreateBannerDto, UpdateBannerDto } from './dto/banner.dto';
import { Public } from '../../common/decorators/public.decorator';
import { ErpAccess } from '../../common/decorators/roles.decorator';

@ApiTags('Banners & Inicio')
@Controller('banners')
export class BannersController {
  constructor(private readonly bannersService: BannersService) {}

  // ─── Rutas Públicas (Ecommerce) ──────────────────────────────────────────

  // Sin ?ubicacion devuelve solo el carrusel, como antes, para no mezclar las franjas.
  @Public()
  @Get()
  findActive(@Query('ubicacion') ubicacion?: string) {
    const u = (BANNER_UBICACIONES as readonly string[]).includes(
      ubicacion ?? '',
    )
      ? (ubicacion as BannerUbicacion)
      : 'CARRUSEL';
    return this.bannersService.findAll(true, u);
  }

  @Public()
  @Get('sections')
  getSectionsConfig() {
    return this.bannersService.getSectionsConfig();
  }

  // ─── Rutas de Administración (ERP) ───────────────────────────────────────

  @ApiBearerAuth()
  @ErpAccess()
  @Get('admin/all')
  findAll() {
    return this.bannersService.findAll(false);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Put('sections')
  updateSections(@Body() config: Partial<SectionsConfig>) {
    return this.bannersService.updateSectionsConfig(config);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Post()
  create(@Body() dto: CreateBannerDto) {
    return this.bannersService.create(dto);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBannerDto) {
    return this.bannersService.update(id, dto);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bannersService.remove(id);
  }
}
