import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateBannerDto, UpdateBannerDto } from './dto/banner.dto';
import { LookDto, TallerDto } from './dto/contenido.dto';

export interface BannerItem {
  id: number;
  tag: string;
  titulo: string;
  subtitulo: string;
  imagenUrl: string;
  linkUrl: string;
  botonTexto: string;
  orden: number;
  activo: boolean | number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SectionsConfig {
  hero: boolean;
  beneficios: boolean;
  categorias: boolean;
  descuentos: boolean;
  topVentas: boolean;
  masVendidos: boolean;
  look: boolean;
  taller: boolean;
  resenas: boolean;
}

const DEFAULT_SECTIONS: SectionsConfig = {
  hero: true,
  beneficios: true,
  categorias: true,
  descuentos: true,
  topVentas: true,
  masVendidos: true,
  look: true,
  taller: true,
  resenas: true,
};

@Injectable()
export class BannersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  /** Sube la foto si llega en base64. Avisa si falla, en vez de guardar una imagen rota. */
  private async processImage(imagen: string): Promise<string> {
    if (!imagen.startsWith('data:')) return imagen;
    try {
      const res = await this.cloudinaryService.uploadBase64(imagen);
      if ('secure_url' in res) return res.secure_url as string;
    } catch (err) {
      console.error('Error subiendo imagen del inicio a Cloudinary:', err);
    }
    throw new BadRequestException(
      'No se pudo subir la foto. Inténtalo otra vez.',
    );
  }

  async findAll(onlyActive: boolean = false): Promise<BannerItem[]> {
    const query = onlyActive
      ? 'SELECT * FROM Banner WHERE activo = 1 ORDER BY orden ASC, id ASC'
      : 'SELECT * FROM Banner ORDER BY orden ASC, id ASC';
    return this.prisma.$queryRawUnsafe<BannerItem[]>(query);
  }

  async findOne(id: number): Promise<BannerItem | null> {
    const rows = await this.prisma.$queryRawUnsafe<BannerItem[]>(
      'SELECT * FROM Banner WHERE id = ? LIMIT 1',
      id,
    );
    return rows[0] || null;
  }

  async create(dto: CreateBannerDto): Promise<BannerItem> {
    const finalImage = await this.processImage(dto.imagenUrl);
    const activoVal = dto.activo !== undefined ? (dto.activo ? 1 : 0) : 1;

    await this.prisma.$executeRawUnsafe(
      `INSERT INTO Banner (tag, titulo, subtitulo, imagenUrl, linkUrl, botonTexto, orden, activo)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      dto.tag ?? 'COLECCIÓN',
      dto.titulo,
      dto.subtitulo ?? '',
      finalImage,
      dto.linkUrl ?? '/catalog',
      dto.botonTexto ?? 'Ver colección',
      dto.orden ?? 0,
      activoVal,
    );

    // Obtener el último insertado
    const rows = await this.prisma.$queryRawUnsafe<BannerItem[]>(
      'SELECT * FROM Banner ORDER BY id DESC LIMIT 1',
    );
    return rows[0];
  }

  async update(id: number, dto: UpdateBannerDto): Promise<BannerItem> {
    const current = await this.findOne(id);
    if (!current) throw new NotFoundException('Banner no encontrado');

    let finalImage = current.imagenUrl;
    if (dto.imagenUrl && dto.imagenUrl !== current.imagenUrl) {
      finalImage = await this.processImage(dto.imagenUrl);
    }

    const activoVal =
      dto.activo !== undefined ? (dto.activo ? 1 : 0) : current.activo ? 1 : 0;

    await this.prisma.$executeRawUnsafe(
      `UPDATE Banner
       SET tag = ?,
           titulo = ?,
           subtitulo = ?,
           imagenUrl = ?,
           linkUrl = ?,
           botonTexto = ?,
           orden = ?,
           activo = ?
       WHERE id = ?`,
      dto.tag !== undefined ? dto.tag : current.tag,
      dto.titulo !== undefined ? dto.titulo : current.titulo,
      dto.subtitulo !== undefined ? dto.subtitulo : current.subtitulo,
      finalImage,
      dto.linkUrl !== undefined ? dto.linkUrl : current.linkUrl,
      dto.botonTexto !== undefined ? dto.botonTexto : current.botonTexto,
      dto.orden !== undefined ? dto.orden : current.orden,
      activoVal,
      id,
    );

    const updated = await this.findOne(id);
    return updated!;
  }

  async remove(id: number): Promise<{ success: boolean }> {
    await this.prisma.$executeRawUnsafe('DELETE FROM Banner WHERE id = ?', id);
    return { success: true };
  }

  /** Lee un valor JSON de HomeConfig; null si no existe. */
  private async leerConfig<T>(key: string): Promise<T | null> {
    const rows = await this.prisma.$queryRawUnsafe<{ value: string | T }[]>(
      'SELECT value FROM HomeConfig WHERE `key` = ? LIMIT 1',
      key,
    );
    const value = rows[0]?.value;
    if (!value) return null;
    return typeof value === 'string' ? (JSON.parse(value) as T) : value;
  }

  private async guardarConfig(key: string, value: unknown): Promise<void> {
    const json = JSON.stringify(value);
    await this.prisma.$executeRawUnsafe(
      'INSERT INTO HomeConfig (`key`, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = ?',
      key,
      json,
      json,
    );
  }

  async getSectionsConfig(): Promise<SectionsConfig> {
    const guardado = await this.leerConfig<Partial<SectionsConfig>>(
      'sections',
    ).catch(() => null);
    // Solo las secciones vigentes: ignora claves de secciones que ya no existen
    const config = { ...DEFAULT_SECTIONS };
    for (const key of Object.keys(config) as (keyof SectionsConfig)[]) {
      const valor = guardado?.[key];
      if (typeof valor === 'boolean') config[key] = valor;
    }
    return config;
  }

  async updateSectionsConfig(
    config: Partial<SectionsConfig>,
  ): Promise<SectionsConfig> {
    const current = await this.getSectionsConfig();
    await this.guardarConfig('sections', { ...current, ...config });
    return this.getSectionsConfig();
  }

  /** Contenido de "Completa tu look" y "Hecho en nuestro taller". */
  async getContenido() {
    const [look, taller, producidas] = await Promise.all([
      this.leerConfig<LookDto>('look'),
      this.leerConfig<TallerDto>('taller'),
      this.prisma.ordenProduccion.aggregate({
        _sum: { cantidadProducida: true },
        where: { estado: 'COMPLETADO' },
      }),
    ]);
    return {
      look,
      taller,
      prendasProducidas: producidas._sum.cantidadProducida ?? 0,
    };
  }

  async updateLook(dto: LookDto): Promise<LookDto> {
    const activas = await this.prisma.producto.count({
      where: { id: { in: dto.productoIds }, estado: 'ACTIVO' },
    });
    if (activas !== dto.productoIds.length) {
      throw new BadRequestException(
        'Alguna de las prendas elegidas ya no está activa.',
      );
    }
    const look = { ...dto, imagenUrl: await this.processImage(dto.imagenUrl) };
    await this.guardarConfig('look', look);
    return look;
  }

  async updateTaller(dto: TallerDto): Promise<TallerDto> {
    const taller = {
      ...dto,
      imagenUrl: await this.processImage(dto.imagenUrl),
    };
    await this.guardarConfig('taller', taller);
    return taller;
  }
}
