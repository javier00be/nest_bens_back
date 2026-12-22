import { ApiTags, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles, Query } from '@nestjs/common';
import { ProductsService } from '../../application/products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CloudinaryService } from 'src/modules/cloudinary/cloudinary.service';
import { ErpAccess } from '../../../../common/decorators/roles.decorator';
import { Public } from '../../../../common/decorators/public.decorator';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Public()
  @Get()
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('nombre') nombre?: string,
    @Query('categoriaId') categoriaId?: string,
    @Query('marcaId') marcaId?: string,
    @Query('precioMin') precioMin?: string,
    @Query('precioMax') precioMax?: string,
    @Query('tallaId') tallaId?: string,
    @Query('colorId') colorId?: string,
  ) {
    return this.productsService.findAll({
      page: page ? +page : 1,
      limit: limit ? +limit : 10,
      nombre,
      categoriaId: categoriaId ? +categoriaId : undefined,
      marcaId: marcaId ? +marcaId : undefined,
      precioMin: precioMin ? +precioMin : undefined,
      precioMax: precioMax ? +precioMax : undefined,
      tallaId: tallaId ? +tallaId : undefined,
      colorId: colorId ? +colorId : undefined,
    });
  }

  @Public()
  @Get('featured/best-sellers')
  getBestSellers(@Query('limit') limit?: string) {
    return this.productsService.getBestSellers(limit ? +limit : 8);
  }

  @Public()
  @Get(':id/related')
  getRelated(@Param('id') id: string, @Query('limit') limit?: string) {
    return this.productsService.getRelated(+id, limit ? +limit : 8);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Post()
  @UseInterceptors(FilesInterceptor('imagenes'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nombre: { type: 'string' },
        descripcion: { type: 'string' },
        precio: { type: 'number' },
        categoriaId: { type: 'number' },
        marcaId: { type: 'number' },
        'color[]': { type: 'array', items: { type: 'string' } },
        'tallas[]': { type: 'array', items: { type: 'string' } },
        estado: { type: 'string', enum: ['ACTIVO', 'INACTIVO'] },
        sku: { type: 'string' },
        tieneDescuento: { type: 'boolean' },
        tipoDescuento: { type: 'string', enum: ['PORCENTAJE', 'VALOR_FIJO', 'SIN_DESCUENTO'] },
        valorDescuento: { type: 'number' },
        imagenes: { type: 'array', items: { type: 'string', format: 'binary' } },
      },
    },
  })
  private async processImages(
    imagenes?: any[],
    files?: Express.Multer.File[],
  ): Promise<string[]> {
    const urls: string[] = [];

    if (files && files.length > 0) {
      const results = await Promise.all(
        files.map((file) => this.cloudinaryService.uploadImage(file)),
      );
      results.forEach((res) => {
        if (res && 'secure_url' in res && res.secure_url) {
          urls.push(res.secure_url);
        }
      });
    }

    if (imagenes && Array.isArray(imagenes) && imagenes.length > 0) {
      const results = await Promise.all(
        imagenes.map(async (img) => {
          if (typeof img === 'string') {
            if (img.startsWith('data:image')) {
              try {
                const res = await this.cloudinaryService.uploadBase64(img);
                return 'secure_url' in res ? res.secure_url : null;
              } catch (error) {
                console.error('Error subiendo imagen base64 a Cloudinary:', error);
                return null;
              }
            }
            if (img.startsWith('http://') || img.startsWith('https://')) {
              return img;
            }
          }
          return null;
        }),
      );
      results.forEach((url) => {
        if (url) urls.push(url);
      });
    }

    return urls;
  }

  @Post()
  @UseInterceptors(FilesInterceptor('imagenes'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nombre: { type: 'string' },
        descripcion: { type: 'string' },
        precio: { type: 'number' },
        categoriaId: { type: 'number' },
        marcaId: { type: 'number' },
        'color[]': { type: 'array', items: { type: 'string' } },
        'tallas[]': { type: 'array', items: { type: 'string' } },
        estado: { type: 'string', enum: ['ACTIVO', 'INACTIVO'] },
        sku: { type: 'string' },
        tieneDescuento: { type: 'boolean' },
        tipoDescuento: { type: 'string', enum: ['PORCENTAJE', 'VALOR_FIJO', 'SIN_DESCUENTO'] },
        valorDescuento: { type: 'number' },
        imagenes: { type: 'array', items: { type: 'string', format: 'binary' } },
      },
    },
  })
  async create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const imagesUrls = await this.processImages(createProductDto.imagenes, files);
    createProductDto.imagenes = imagesUrls;
    return this.productsService.create(createProductDto);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    if (updateProductDto.imagenes && Array.isArray(updateProductDto.imagenes)) {
      const imagesUrls = await this.processImages(updateProductDto.imagenes);
      updateProductDto.imagenes = imagesUrls;
    }
    return this.productsService.update(+id, updateProductDto);
  }

  @ApiBearerAuth()
  @ErpAccess()
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
