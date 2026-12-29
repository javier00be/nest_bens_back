import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateBannerDto, UpdateBannerDto } from './dto/banner.dto';
import type { BannerUbicacion } from './banner-ubicacion';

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
  ubicacion: BannerUbicacion;
  createdAt: Date;
  updatedAt: Date;
}

const FRANJAS_INICIALES = [
  {
    tag: 'SASTRERÍA',
    titulo: 'Colección Formal',
    imagenUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&auto=format&fit=crop&q=80',
    orden: 1,
  },
  {
    tag: 'ACCESORIOS',
    titulo: 'Edición Cuero',
    imagenUrl:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1600&auto=format&fit=crop&q=80',
    orden: 2,
  },
  {
    tag: 'TEMPORADA',
    titulo: 'Colección Casual',
    imagenUrl:
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1600&auto=format&fit=crop&q=80',
    orden: 3,
  },
];

export interface SectionsConfig {
  hero: boolean;
  beneficios: boolean;
  categorias: boolean;
  masVendidos: boolean;
  bannerPromo: boolean;
}

const DEFAULT_SECTIONS: SectionsConfig = {
  hero: true,
  beneficios: true,
  categorias: true,
  masVendidos: true,
  bannerPromo: true,
};

@Injectable()
export class BannersService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async onModuleInit() {
    await this.ensureTablesExist();
  }

  private tablesReady = false;

  async ensureTablesExist() {
    if (this.tablesReady) return;
    try {
      // MariaDB/MySQL compatible syntax
      await this.prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS Banner (
          id INT AUTO_INCREMENT PRIMARY KEY,
          tag VARCHAR(255) DEFAULT 'COLECCION',
          titulo VARCHAR(255) NOT NULL,
          subtitulo TEXT,
          imagenUrl TEXT NOT NULL,
          linkUrl VARCHAR(255) DEFAULT '/catalog',
          botonTexto VARCHAR(100) DEFAULT 'Ver coleccion',
          orden INT DEFAULT 0,
          activo TINYINT(1) DEFAULT 1,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);

      await this.prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS HomeConfig (
          id INT AUTO_INCREMENT PRIMARY KEY,
          \`key\` VARCHAR(100) UNIQUE NOT NULL,
          value JSON NOT NULL,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);

      // Verificar si hay banners iniciales
      const countRes = await this.prisma.$queryRawUnsafe<{ total: bigint }[]>(
        'SELECT COUNT(*) as total FROM Banner',
      );
      const total = Number(countRes[0]?.total ?? 0);

      if (total === 0) {
        const initialBanners = [
          {
            tag: 'PURPOSE COLLECTION 2026',
            titulo: 'PURPOSE EDITION',
            subtitulo:
              'Inspirada en la fe, el propósito y la elegancia moderna. Diseñada para destacar con distinción.',
            imagenUrl:
              'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1600&auto=format&fit=crop&q=80',
            linkUrl: '/catalog',
            botonTexto: 'Ver colección',
            orden: 1,
          },
          {
            tag: 'NUEVA TEMPORADA',
            titulo: 'CAMISERÍA EN LINO ITALIANO',
            subtitulo:
              'Frescura, ligereza y confección artesanal peruana en cortes Slim y Cuello Nerú.',
            imagenUrl:
              'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1600&auto=format&fit=crop&q=80',
            linkUrl: '/catalog',
            botonTexto: 'Explorar camisas',
            orden: 2,
          },
          {
            tag: 'OFERTAS EXCLUSIVAS',
            titulo: 'URBAN DENIM & CASUAL',
            subtitulo:
              'Pantalones chinos, drill stretch y chaquetas de alto impacto con hasta 30% de descuento.',
            imagenUrl:
              'https://images.unsplash.com/photo-1542272604-780c96856592?w=1600&auto=format&fit=crop&q=80',
            linkUrl: '/catalog',
            botonTexto: 'Comprar ahora',
            orden: 3,
          },
        ];

        for (const b of initialBanners) {
          await this.prisma.$executeRawUnsafe(
            `INSERT INTO Banner (tag, titulo, subtitulo, imagenUrl, linkUrl, botonTexto, orden, activo)
             VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
            b.tag,
            b.titulo,
            b.subtitulo,
            b.imagenUrl,
            b.linkUrl,
            b.botonTexto,
            b.orden,
          );
        }
      }

      await this.ensureUbicacion();
      this.tablesReady = true;
    } catch (error) {
      console.error('Error al inicializar tablas de banners:', error);
    }
  }

  /** Agrega la columna ubicacion si falta y crea las franjas iniciales una sola vez. */
  private async ensureUbicacion() {
    const cols = await this.prisma.$queryRawUnsafe<{ total: bigint }[]>(
      `SELECT COUNT(*) AS total FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Banner' AND COLUMN_NAME = 'ubicacion'`,
    );
    if (Number(cols[0]?.total ?? 0) === 0) {
      await this.prisma.$executeRawUnsafe(
        "ALTER TABLE Banner ADD COLUMN ubicacion VARCHAR(20) NOT NULL DEFAULT 'CARRUSEL'",
      );
    }

    const franjas = await this.prisma.$queryRawUnsafe<{ total: bigint }[]>(
      "SELECT COUNT(*) AS total FROM Banner WHERE ubicacion = 'FRANJA'",
    );
    if (Number(franjas[0]?.total ?? 0) === 0) {
      for (const f of FRANJAS_INICIALES) {
        await this.prisma.$executeRawUnsafe(
          `INSERT INTO Banner (tag, titulo, subtitulo, imagenUrl, linkUrl, botonTexto, orden, activo, ubicacion)
           VALUES (?, ?, '', ?, '/catalog', 'Ver colección', ?, 1, 'FRANJA')`,
          f.tag,
          f.titulo,
          f.imagenUrl,
          f.orden,
        );
      }
    }
  }

  private async processImage(imagen: string): Promise<string> {
    if (
      imagen &&
      typeof imagen === 'string' &&
      imagen.startsWith('data:image')
    ) {
      try {
        const res = await this.cloudinaryService.uploadBase64(imagen);
        return 'secure_url' in res ? (res.secure_url as string) : imagen;
      } catch (err) {
        console.error('Error subiendo imagen de banner a Cloudinary:', err);
      }
    }
    return imagen;
  }

  async findAll(
    onlyActive: boolean = false,
    ubicacion?: BannerUbicacion,
  ): Promise<BannerItem[]> {
    await this.ensureTablesExist();
    const where: string[] = [];
    const params: string[] = [];
    if (onlyActive) where.push('activo = 1');
    if (ubicacion) {
      where.push('ubicacion = ?');
      params.push(ubicacion);
    }
    const query = `SELECT * FROM Banner${
      where.length ? ` WHERE ${where.join(' AND ')}` : ''
    } ORDER BY orden ASC, id ASC`;
    return this.prisma.$queryRawUnsafe<BannerItem[]>(query, ...params);
  }

  async findOne(id: number): Promise<BannerItem | null> {
    await this.ensureTablesExist();
    const rows = await this.prisma.$queryRawUnsafe<BannerItem[]>(
      'SELECT * FROM Banner WHERE id = ? LIMIT 1',
      id,
    );
    return rows[0] || null;
  }

  async create(dto: CreateBannerDto): Promise<BannerItem> {
    await this.ensureTablesExist();
    const finalImage = await this.processImage(dto.imagenUrl);
    const activoVal = dto.activo !== undefined ? (dto.activo ? 1 : 0) : 1;

    await this.prisma.$executeRawUnsafe(
      `INSERT INTO Banner (tag, titulo, subtitulo, imagenUrl, linkUrl, botonTexto, orden, activo, ubicacion)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      dto.tag ?? 'COLECCIÓN',
      dto.titulo,
      dto.subtitulo ?? '',
      finalImage,
      dto.linkUrl ?? '/catalog',
      dto.botonTexto ?? 'Ver colección',
      dto.orden ?? 0,
      activoVal,
      dto.ubicacion ?? 'CARRUSEL',
    );

    // Obtener el último insertado
    const rows = await this.prisma.$queryRawUnsafe<BannerItem[]>(
      'SELECT * FROM Banner ORDER BY id DESC LIMIT 1',
    );
    return rows[0];
  }

  async update(id: number, dto: UpdateBannerDto): Promise<BannerItem> {
    await this.ensureTablesExist();
    const current = await this.findOne(id);
    if (!current) throw new Error('Banner no encontrado');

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
           activo = ?,
           ubicacion = ?
       WHERE id = ?`,
      dto.tag !== undefined ? dto.tag : current.tag,
      dto.titulo !== undefined ? dto.titulo : current.titulo,
      dto.subtitulo !== undefined ? dto.subtitulo : current.subtitulo,
      finalImage,
      dto.linkUrl !== undefined ? dto.linkUrl : current.linkUrl,
      dto.botonTexto !== undefined ? dto.botonTexto : current.botonTexto,
      dto.orden !== undefined ? dto.orden : current.orden,
      activoVal,
      dto.ubicacion ?? current.ubicacion ?? 'CARRUSEL',
      id,
    );

    const updated = await this.findOne(id);
    return updated!;
  }

  async remove(id: number): Promise<{ success: boolean }> {
    await this.ensureTablesExist();
    await this.prisma.$executeRawUnsafe('DELETE FROM Banner WHERE id = ?', id);
    return { success: true };
  }

  async getSectionsConfig(): Promise<SectionsConfig> {
    await this.ensureTablesExist();
    try {
      const rows = await this.prisma.$queryRawUnsafe<
        { value: string | Partial<SectionsConfig> }[]
      >("SELECT value FROM HomeConfig WHERE `key` = 'sections' LIMIT 1");
      if (rows && rows.length > 0 && rows[0].value) {
        const parsed =
          typeof rows[0].value === 'string'
            ? (JSON.parse(rows[0].value) as Partial<SectionsConfig>)
            : rows[0].value;
        return { ...DEFAULT_SECTIONS, ...parsed };
      }
    } catch {
      // fallback a defaults
    }
    return DEFAULT_SECTIONS;
  }

  async updateSectionsConfig(
    config: Partial<SectionsConfig>,
  ): Promise<SectionsConfig> {
    await this.ensureTablesExist();
    const current = await this.getSectionsConfig();
    const updated = { ...current, ...config };
    const jsonStr = JSON.stringify(updated);

    // MariaDB/MySQL: INSERT ... ON DUPLICATE KEY UPDATE
    await this.prisma.$executeRawUnsafe(
      "INSERT INTO HomeConfig (`key`, value) VALUES ('sections', ?) ON DUPLICATE KEY UPDATE value = ?",
      jsonStr,
      jsonStr,
    );

    return updated;
  }
}
