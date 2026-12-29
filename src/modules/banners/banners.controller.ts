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
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BannersService, SectionsConfig } from './banners.service';
import { CreateBannerDto, UpdateBannerDto } from './dto/banner.dto';
import { LookDto, TallerDto } from './dto/contenido.dto';
import { Public } from '../../common/decorators/public.decorator';
import { ErpAccess } from '../../common/decorators/roles.decorator';

@ApiTags('Banners & Inicio')
@Controller('banners')
export class BannersController {
  constructor(private readonly bannersService: BannersService) {}

  // ─── Rutas Públicas (Ecommerce) ──────────────────────────────────────────

  @Public()
  @Get()
  findActive() {
    return this.bannersService.findAll(true);
  }

  @Public()
  @Get('sections')
  getSectionsConfig() {
    return this.bannersService.getSectionsConfig();
  }

  @Public()
  @Get('contenido')
  getContenido() {
    return this.bannersService.getContenido();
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
  @Put('contenido/look')
  updateLook(@Body() dto: LookDto) {
    return this.bannersService.updateLook(dto);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Put('contenido/taller')
  updateTaller(@Body() dto: TallerDto) {
    return this.bannersService.updateTaller(dto);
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
