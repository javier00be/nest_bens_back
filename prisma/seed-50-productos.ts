import { PrismaClient, TipoDescuento, EstadoProducto } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

interface ProductoSeed {
  nombre: string;
  categoriaNombre: string;
  marcaNombre: string;
  precio: number;
  tipoDescuento: TipoDescuento;
  valorDescuento: number;
  sku: string;
  modelo: string;
  entalle: string;
  composicion: string;
  hechoEn: string;
  cuidado: string;
  videoUrl?: string;
  descripcion: string;
  colores: string[]; // hex codes
  tallas: string[];
  imagenes: string[];
}

const PRODUCTOS_50: ProductoSeed[] = [
  // ─── 1 a 10: TERNOS Y SACOS ──────────────────────────────────────────────
  {
    nombre: "Terno Slim Fit Milán Navy",
    categoriaNombre: "TERNO",
    marcaNombre: "BENS",
    precio: 389.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 20,
    sku: "BENS-TER-001",
    modelo: "MILAN-2026",
    entalle: "SLIM FIT",
    composicion: "70% LANA MERINO, 30% POLIÉSTER PREMIUM",
    hechoEn: "PERÚ",
    cuidado: "LAVAR EN SECO, PLANCHAR A TEMPERATURA MEDIA, NO USAR BLANQUEADOR.",
    videoUrl: "https://www.tiktok.com/@jav_tech_/video/7513998113225460998",
    descripcion: "Elegante terno corte italiano estructurado con caída impecable. Ideal para recepciones de gala, eventos corporativos y ocasiones formales.",
    colores: ["#1A2952", "#111827"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Terno Smoking Ceremonia Black Tuxedo",
    categoriaNombre: "TERNO",
    marcaNombre: "PREMIUM",
    precio: 450.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-TER-002",
    modelo: "TUX-BLACK-01",
    entalle: "TAILORED FIT",
    composicion: "80% LANA MERINO, 20% SEDA NATURAL EN SOLAPA",
    hechoEn: "PERÚ",
    cuidado: "LAVADO ESPECIALIZADO EN SECO ÚNICAMENTE.",
    descripcion: "Smoking de etiqueta rigurosa con solapa en satín de seda y forro interior jacquard de tacto ultrasuave.",
    colores: ["#111827"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Terno Modern Fit Gris Oxford",
    categoriaNombre: "TERNO",
    marcaNombre: "CLÁSICA",
    precio: 349.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-TER-003",
    modelo: "OXFORD-GRIS",
    entalle: "MODERN FIT",
    composicion: "65% POLIÉSTER, 35% VISCOSA REFORZADA",
    hechoEn: "PERÚ",
    cuidado: "LAVADO EN SECO, NO EXPRIMIR.",
    descripcion: "El aliado diario para el ejecutivo moderno. Resistente a las arrugas, ligero y con alta durabilidad tras jornadas exigentes.",
    colores: ["#475569", "#111827"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Terno Classic Fit Azul Rey Royal",
    categoriaNombre: "TERNO",
    marcaNombre: "BENS",
    precio: 360.00,
    tipoDescuento: "VALOR_FIJO",
    valorDescuento: 50,
    sku: "BENS-TER-004",
    modelo: "ROYAL-BLUE-26",
    entalle: "REGULAR FIT",
    composicion: "75% LANA, 25% POLIÉSTER",
    hechoEn: "PERÚ",
    cuidado: "LAVAR EN SECO, PLANCHAR A TEMPERATURA BAJA.",
    descripcion: "Tono azul vibrante y sofisticado. Brinda gran distinción y una presencia imponente en eventos diurnos y al aire libre.",
    colores: ["#1E3A8A"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Saco Blazer Lino Beige Capri",
    categoriaNombre: "TERNO",
    marcaNombre: "PREMIUM",
    precio: 239.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-BLA-005",
    modelo: "CAPRI-LINO",
    entalle: "SLIM FIT",
    composicion: "100% LINO EUROPEO DE ALTA CALIDAD",
    hechoEn: "PERÚ",
    cuidado: "LAVADO A MANO O EN SECO CON AGUA FRÍA.",
    descripcion: "Blazer desestructurado ultra fresco con textura natural de lino y botones de carey genuinos.",
    colores: ["#E7E5E4", "#D6D3D1"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1555069519-127aadedf1ee?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Terno Espiga Marrón Colonial",
    categoriaNombre: "TERNO",
    marcaNombre: "CLÁSICA",
    precio: 395.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-TER-006",
    modelo: "ESPIGA-BROWN",
    entalle: "MODERN FIT",
    composicion: "80% LANA ESPIGADA, 20% POLIAMIDA",
    hechoEn: "PERÚ",
    cuidado: "SOLO LAVANDERÍA ESPECIALIZADA.",
    descripcion: "Tejido tramado estilo espiga británica en tono marrón tabaco. Calidez, porte distinguido y distinción vintage.",
    colores: ["#78350F"],
    tallas: ["M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Blazer Casual Terciopelo Burdeos",
    categoriaNombre: "TERNO",
    marcaNombre: "BENS",
    precio: 280.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 25,
    sku: "BENS-BLA-007",
    modelo: "VELVET-WINE",
    entalle: "SLIM FIT",
    composicion: "95% ALGODÓN ATERCIOPELADO, 5% ELASTANO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR EN SECO, NO PLANCHAR DIRECTAMENTE.",
    descripcion: "Acabado en terciopelo suave con tono vino borgoña profundo. La prenda perfecta para cócteles y fiestas nocturnas.",
    colores: ["#881337"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Terno Ejecutivo Microdiseño Antracita",
    categoriaNombre: "TERNO",
    marcaNombre: "PREMIUM",
    precio: 410.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-TER-008",
    modelo: "MICRO-ANTRACITA",
    entalle: "SLIM FIT",
    composicion: "90% LANA FRÍA 120S, 10% SEDA",
    hechoEn: "PERÚ",
    cuidado: "LAVADO PROFESIONAL EN SECO.",
    descripcion: "Confeccionado en lana fría super 120s con microdiseño geométrico sutil para reuniones de alto nivel.",
    colores: ["#334155"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Saco Sport Cuadros Príncipe de Gales",
    categoriaNombre: "TERNO",
    marcaNombre: "BENS",
    precio: 265.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-BLA-009",
    modelo: "WALES-CHECK",
    entalle: "MODERN FIT",
    composicion: "60% LANA, 40% ALGODÓN",
    hechoEn: "PERÚ",
    cuidado: "LAVAR EN SECO.",
    descripcion: "Inspirado en el clásico patrón de cuadros inglés. Fácilmente combinable con pantalones drill o vaqueros oscuros.",
    colores: ["#475569"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Terno Minimalista Negro Matte",
    categoriaNombre: "TERNO",
    marcaNombre: "CLÁSICA",
    precio: 320.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-TER-010",
    modelo: "MATTE-BLACK",
    entalle: "SLIM FIT",
    composicion: "70% POLIÉSTER RECICLADO, 30% RAYÓN",
    hechoEn: "PERÚ",
    cuidado: "LAVAR EN SECO O DELICADO.",
    descripcion: "Corte limpio y sobrio en acabado mate antimanchas. El básico indispensable en todo guardarropa masculino formal.",
    colores: ["#09090B"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80"
    ]
  },

  // ─── 11 a 20: CAMISAS ───────────────────────────────────────────────────
  {
    nombre: "Camisa Oxford Clásica Blanca",
    categoriaNombre: "CAMISAS",
    marcaNombre: "BENS",
    precio: 129.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 20,
    sku: "BENS-CAM-011",
    modelo: "OXFORD-WHITE",
    entalle: "REGULAR FIT",
    composicion: "100% ALGODÓN TANGÜIS PERUANO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MÁQUINA MÁX 30°C, PLANCHA CALIENTE.",
    descripcion: "Tejido Oxford grueso y respirable de máxima resistencia. Cuello abotonado resistente a múltiples jornadas de lavado.",
    colores: ["#FFFFFF"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Slim Fit Lino Celeste Mar",
    categoriaNombre: "CAMISAS",
    marcaNombre: "PREMIUM",
    precio: 149.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-CAM-012",
    modelo: "LINO-CELESTE",
    entalle: "SLIM FIT",
    composicion: "100% LINO PURO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MANO CON DETERGENTE SUAVE, SECAR A LA SOMBRA.",
    descripcion: "Frescura inigualable para días soleados o climas templados. Cuello italiano estilizado y costuras reforzadas.",
    colores: ["#93C5FD", "#FFFFFF"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Cuello Mao Nerú Beige",
    categoriaNombre: "CAMISAS",
    marcaNombre: "BENS",
    precio: 139.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-CAM-013",
    modelo: "NERU-SAND",
    entalle: "MODERN FIT",
    composicion: "60% LINO, 40% ALGODÓN PIMA",
    hechoEn: "PERÚ",
    cuidado: "LAVADO DELICADO, PLANCHA TEMPERATURA MEDIA.",
    descripcion: "Diseño contemporáneo sin cuello tradicional. Perfecta para un estilo 'smart casual' relajado pero distinguido.",
    colores: ["#F5F5F4", "#E7E5E4"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Formal Popelina Azul Marino",
    categoriaNombre: "CAMISAS",
    marcaNombre: "CLÁSICA",
    precio: 119.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-CAM-014",
    modelo: "POPELIN-NAVY",
    entalle: "SLIM FIT",
    composicion: "100% ALGODÓN PIMA PEINADO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON COLORES OSCUROS, PLANCHAR DEL REVÉS.",
    descripcion: "Tacto sedoso con brillo natural de algodón Pima. Fácil planchado y máxima conservación de tono tras lavados.",
    colores: ["#1A2952"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Rayas Finas Mil Rayas Gris",
    categoriaNombre: "CAMISAS",
    marcaNombre: "BENS",
    precio: 135.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-CAM-015",
    modelo: "STRIPES-GREY",
    entalle: "SLIM FIT",
    composicion: "100% ALGODÓN PIMA 50/1",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MÁQUINA, NO USAR LEJÍA.",
    descripcion: "Patrón atemporal de rayas milimétricas que alarga la silueta y combina excelente con corbatas lisas o sacos.",
    colores: ["#E2E8F0", "#475569"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Denim Chambray Índigo",
    categoriaNombre: "CAMISAS",
    marcaNombre: "BENS",
    precio: 145.00,
    tipoDescuento: "VALOR_FIJO",
    valorDescuento: 25,
    sku: "BENS-CAM-016",
    modelo: "CHAMBRAY-INDIGO",
    entalle: "REGULAR FIT",
    composicion: "100% ALGODÓN DENIM LIGERO 5 OZ",
    hechoEn: "PERÚ",
    cuidado: "LAVAR POR SEPARADO EN EL PRIMER LAVADO.",
    descripcion: "Estilo rústico urbano confeccionado en chambray ligero y botones en tono perla contrastante.",
    colores: ["#2563EB"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa de Lino Manga Corta Verde Olivo",
    categoriaNombre: "CAMISAS",
    marcaNombre: "PREMIUM",
    precio: 125.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-CAM-017",
    modelo: "SHORT-LINO-OLIVE",
    entalle: "RELAXED FIT",
    composicion: "100% LINO PRELAVADO",
    hechoEn: "PERÚ",
    cuidado: "SECAR TENDIDO, NO USAR SECADORA.",
    descripcion: "Silueta holgada y fresca pensada para fines de semana, playa o eventos informales de verano.",
    colores: ["#3F6212"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Cuadros Vichy Azul y Blanco",
    categoriaNombre: "CAMISAS",
    marcaNombre: "CLÁSICA",
    precio: 115.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-CAM-018",
    modelo: "VICHY-BLUE",
    entalle: "MODERN FIT",
    composicion: "100% ALGODÓN TWILL",
    hechoEn: "PERÚ",
    cuidado: "LAVADO NORMAL A 30°C.",
    descripcion: "Clásico estampado de cuadros vichy de tamaño medio. Dinamismo y sobriedad para un look casual de viernes.",
    colores: ["#1E40AF", "#FFFFFF"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Formal Gala Cuello Francés Blanca",
    categoriaNombre: "CAMISAS",
    marcaNombre: "PREMIUM",
    precio: 165.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 20,
    sku: "BENS-CAM-019",
    modelo: "FRENCH-COLLAR-W",
    entalle: "TAILORED FIT",
    composicion: "100% ALGODÓN EGIPCIO DOBLE CABO",
    hechoEn: "PERÚ",
    cuidado: "LAVADO DELICADO, PLANCHA A VAPOR.",
    descripcion: "La camisa de máxima jerarquía. Incluye ojalillos dobles para gemelos y solapa oculta para botones.",
    colores: ["#FFFFFF"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Camisa Casual Estampada Flores Noche",
    categoriaNombre: "CAMISAS",
    marcaNombre: "BENS",
    precio: 130.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-CAM-020",
    modelo: "FLORAL-DARK",
    entalle: "SLIM FIT",
    composicion: "100% VISCOSA DE BAMBÚ",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA, NO EXPRIMIR.",
    descripcion: "Estampado botánico nocturno con fondo oscuro y caída sumamente fluida que se amolda con naturalidad.",
    colores: ["#0F172A"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1620012253295-c15c429fbb41?w=800&auto=format&fit=crop&q=80"
    ]
  },

  // ─── 21 a 30: PANTALONES ────────────────────────────────────────────────
  {
    nombre: "Pantalón Drill Chino Beige Camel",
    categoriaNombre: "PANTALONES",
    marcaNombre: "BENS",
    precio: 139.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-PAN-021",
    modelo: "CHINO-CAMEL-01",
    entalle: "SLIM FIT",
    composicion: "98% ALGODÓN TWILL, 2% SPANDEX",
    hechoEn: "PERÚ",
    cuidado: "LAVAR AL REVÉS CON AGUA FRÍA, PLANCHAR A TEMPERATURA MEDIA.",
    descripcion: "El pantalón comodín imprescindible. Flexibilidad para todo el día con bolsillos tipo ojal y pretina reforzada.",
    colores: ["#D97706", "#78350F"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Pantalón de Vestir Lana Fría Azul Noche",
    categoriaNombre: "PANTALONES",
    marcaNombre: "PREMIUM",
    precio: 189.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-PAN-022",
    modelo: "WOOL-NAVY-02",
    entalle: "TAILORED FIT",
    composicion: "100% LANA FRÍA ITALIANA",
    hechoEn: "PERÚ",
    cuidado: "LAVAR ÚNICAMENTE EN SECO.",
    descripcion: "Pantalón de etiqueta con raya central marcada, forro interno hasta la rodilla y ajuste lateral sin presillas.",
    colores: ["#1A2952"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Pantalón Chino Drill Negro Ónix",
    categoriaNombre: "PANTALONES",
    marcaNombre: "CLÁSICA",
    precio: 129.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 20,
    sku: "BENS-PAN-023",
    modelo: "CHINO-BLACK-03",
    entalle: "MODERN FIT",
    composicion: "97% ALGODÓN, 3% ELASTANO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON COLORES OSCUROS.",
    descripcion: "Tratamiento especial de tinte profundo 'Stay Black' que resiste lavados continuos sin desteñir.",
    colores: ["#18181B"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Jeans Slim Denim Azul Índigo Clásico",
    categoriaNombre: "PANTALONES",
    marcaNombre: "BENS",
    precio: 159.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-PAN-024",
    modelo: "DENIM-INDIGO-04",
    entalle: "SLIM FIT",
    composicion: "99% ALGODÓN DENIM 12 OZ, 1% ELASTANO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA DEL REVÉS.",
    descripcion: "Lavado suave que resalta los matices del índigo con remaches de latón inoxidable.",
    colores: ["#1E3A8A"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Pantalón de Lino Casual Blanco Ibiza",
    categoriaNombre: "PANTALONES",
    marcaNombre: "PREMIUM",
    precio: 175.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-PAN-025",
    modelo: "LINO-WHITE-05",
    entalle: "REGULAR FIT",
    composicion: "100% LINO EUROPEO LAVADO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MANO, NO RETORCER.",
    descripcion: "Cintura elástica con cordón de ajuste interior y corte recto ideal para climas cálidos.",
    colores: ["#FFFFFF", "#F5F5F4"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Pantalón Jogger Urbano Gris Melange",
    categoriaNombre: "PANTALONES",
    marcaNombre: "BENS",
    precio: 119.00,
    tipoDescuento: "VALOR_FIJO",
    valorDescuento: 20,
    sku: "BENS-PAN-026",
    modelo: "JOGGER-GREY-06",
    entalle: "SLIM FIT",
    composicion: "80% ALGODÓN FRANELA, 20% POLIÉSTER",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MÁQUINA A TEMPERATURA BAJA.",
    descripcion: "Máximo confort deportivo con acabados prolijos para un estilo athleisure sofisticado.",
    colores: ["#64748B"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Pantalón Cargo Drill Verde Militar",
    categoriaNombre: "PANTALONES",
    marcaNombre: "BENS",
    precio: 149.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-PAN-027",
    modelo: "CARGO-OLIVE-07",
    entalle: "REGULAR TAPERED",
    composicion: "100% ALGODÓN RIPSTOP ANTIRRASGADURAS",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MÁQUINA, SECADO RÁPIDO.",
    descripcion: "Bolsillos fuelle laterales funcionales y confección reforzada para uso diario rudo.",
    colores: ["#14532D"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Pantalón de Vestir Cuadros Gris Antracita",
    categoriaNombre: "PANTALONES",
    marcaNombre: "CLÁSICA",
    precio: 169.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-PAN-028",
    modelo: "CHECK-PANTS-08",
    entalle: "SLIM FIT",
    composicion: "70% POLIÉSTER, 30% VISCOSA",
    hechoEn: "PERÚ",
    cuidado: "LAVAR EN SECO.",
    descripcion: "Diseño microcheck que añade dinamismo visual a trajes separados o blazers monocromáticos.",
    colores: ["#334155"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Pantalón Chino Terracota Rústico",
    categoriaNombre: "PANTALONES",
    marcaNombre: "BENS",
    precio: 135.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-PAN-029",
    modelo: "CHINO-TERRA-09",
    entalle: "SLIM FIT",
    composicion: "98% ALGODÓN, 2% ELASTANO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR DEL REVÉS CON AGUA FRÍA.",
    descripcion: "Tono terracota que resalta sobre camisas blancas o suéteres en azul marino.",
    colores: ["#9A3412"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Jeans Rígidos Raw Denim Selvedge",
    categoriaNombre: "PANTALONES",
    marcaNombre: "PREMIUM",
    precio: 210.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-PAN-030",
    modelo: "SELVEDGE-RAW-10",
    entalle: "STRAIGHT FIT",
    composicion: "100% ALGODÓN DENIM JAPONÉS SELVEDGE 14.5 OZ",
    hechoEn: "PERÚ",
    cuidado: "LAVAR LO MENOS POSIBLE, CON AGUA FRÍA.",
    descripcion: "Denim crudo sin lavar que crea desgastes únicos y personalizados con el uso diario.",
    colores: ["#0284C7"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80"
    ]
  },

  // ─── 31 a 38: POLOS ─────────────────────────────────────────────────────
  {
    nombre: "Polo Piqué Cuello Camisero Blanco",
    categoriaNombre: "POLOS",
    marcaNombre: "BENS",
    precio: 89.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-POL-031",
    modelo: "PIQUE-WHITE-01",
    entalle: "REGULAR FIT",
    composicion: "100% ALGODÓN PIMA PIQUÉ 24/1",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MÁQUINA CON AGUA TIBIA, SECAR AL AIRE.",
    descripcion: "Textura piqué transpirable con tapeta de dos botones de concha nácar y cuello estructurado.",
    colores: ["#FFFFFF"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Polo Pima Cuello Redondo Negro Matte",
    categoriaNombre: "POLOS",
    marcaNombre: "BENS",
    precio: 69.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-POL-032",
    modelo: "PIMA-CREW-BLACK",
    entalle: "SLIM FIT",
    composicion: "100% ALGODÓN PIMA PEINADO 50/1",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MANO O MÁQUINA DELICADO.",
    descripcion: "Suavidad excepcional y caída impecable que no encoge ni deforma con el paso del tiempo.",
    colores: ["#18181B"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Polo Boxy Fit Oversized Crudo",
    categoriaNombre: "POLOS",
    marcaNombre: "BENS",
    precio: 79.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 20,
    sku: "BENS-POL-033",
    modelo: "BOXY-RAW",
    entalle: "OVERSIZED FIT",
    composicion: "100% ALGODÓN PESADO 240 GSM",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA, NO SECAR A MÁQUINA.",
    descripcion: "Corte amplio de hombros caídos y cuello cerrado de estilo streetwear contemporáneo.",
    colores: ["#F5F5F4"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Polo Piqué Slim Azul Marino",
    categoriaNombre: "POLOS",
    marcaNombre: "CLÁSICA",
    precio: 89.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-POL-034",
    modelo: "PIQUE-NAVY-04",
    entalle: "SLIM FIT",
    composicion: "100% ALGODÓN PIMA PIQUÉ",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON ROPA OSCURA.",
    descripcion: "Ajuste elegante en brazos y pecho sin sacrificar ventilación.",
    colores: ["#1A2952"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Polo Manga Larga Algodón Pima Gris Perla",
    categoriaNombre: "POLOS",
    marcaNombre: "PREMIUM",
    precio: 95.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-POL-035",
    modelo: "LONG-PIMA-GREY",
    entalle: "REGULAR FIT",
    composicion: "100% ALGODÓN PIMA JERSEY",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A TEMPERATURA MÁX 30°C.",
    descripcion: "Ideal para usar debajo de chaquetas o suéteres en temporadas de media estación.",
    colores: ["#94A3B8"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Polo Cuello V Pima Borgoña",
    categoriaNombre: "POLOS",
    marcaNombre: "BENS",
    precio: 72.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-POL-036",
    modelo: "V-NECK-BURGUNDY",
    entalle: "SLIM FIT",
    composicion: "100% ALGODÓN PIMA",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA.",
    descripcion: "Escote en V moderado que añade estilo y frescura a cualquier conjunto diario.",
    colores: ["#881337"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Polo Piqué Rayas Náuticas Navy y Blanco",
    categoriaNombre: "POLOS",
    marcaNombre: "CLÁSICA",
    precio: 92.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-POL-037",
    modelo: "NAUTIC-STRIPES",
    entalle: "REGULAR FIT",
    composicion: "100% ALGODÓN TANGÜIS",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON COLORES AFINES.",
    descripcion: "Inspiración marina en franjas horizontales clásicas que nunca pasan de moda.",
    colores: ["#1E3A8A", "#FFFFFF"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Polo Cuello Camisero Verde Bosque",
    categoriaNombre: "POLOS",
    marcaNombre: "BENS",
    precio: 89.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-POL-038",
    modelo: "PIQUE-FOREST-08",
    entalle: "MODERN FIT",
    composicion: "100% ALGODÓN PIMA",
    hechoEn: "PERÚ",
    cuidado: "SECAR TENDIDO A LA SOMBRA.",
    descripcion: "Tono verde profundo distintivo con ribetes acanalados en cuello y mangas.",
    colores: ["#065F46"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"
    ]
  },

  // ─── 39 a 44: CHAQUETAS ─────────────────────────────────────────────────
  {
    nombre: "Casaca Cuero Biker Negra",
    categoriaNombre: "CHAQUETAS",
    marcaNombre: "PREMIUM",
    precio: 490.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-CHA-039",
    modelo: "BIKER-LEATHER-01",
    entalle: "SLIM FIT",
    composicion: "100% CUERO VACUNO GENUINO DE PRIMERA FLOR, FORRO POLIÉSTER SATINADO",
    hechoEn: "PERÚ",
    cuidado: "LIMPIEZA CON PRODUCTOS ESPECIALES PARA CUERO.",
    descripcion: "Cremalleras metálicas YKK reforzadas, solapa cruzada y bolsillo diagonal clásico.",
    colores: ["#18181B"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Chaqueta Bomber Acolchada Verde Militar",
    categoriaNombre: "CHAQUETAS",
    marcaNombre: "BENS",
    precio: 219.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 20,
    sku: "BENS-CHA-040",
    modelo: "BOMBER-ARMY",
    entalle: "REGULAR FIT",
    composicion: "100% NYLON REPELENTE AL AGUA, RELLENO TÉRMICO PLUMÓN SINTÉTICO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MÁQUINA CICLO SUAVE.",
    descripcion: "Protección térmica contra el viento con cuello, puños y basta en tejido canalé elástico.",
    colores: ["#14532D"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Casaca Denim Sherpa Vintage",
    categoriaNombre: "CHAQUETAS",
    marcaNombre: "BENS",
    precio: 249.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-CHA-041",
    modelo: "SHERPA-DENIM",
    entalle: "REGULAR FIT",
    composicion: "100% ALGODÓN DENIM GRUESO, FORRO INTERNO CORDERITO SHERPA",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA, NO PLANCHAR EL INTERIOR.",
    descripcion: "Clásica campera de jean con abrigo térmico interior para noches de frío intenso.",
    colores: ["#2563EB"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Abrigo Largo Lana Chesterfield Camel",
    categoriaNombre: "CHAQUETAS",
    marcaNombre: "PREMIUM",
    precio: 420.00,
    tipoDescuento: "VALOR_FIJO",
    valorDescuento: 50,
    sku: "BENS-CHA-042",
    modelo: "COAT-CAMEL-04",
    entalle: "TAILORED FIT",
    composicion: "75% LANA, 20% CASHMERE, 5% POLIAMIDA",
    hechoEn: "PERÚ",
    cuidado: "LAVADO PROFESIONAL EN SECO.",
    descripcion: "Silueta estructurada de tres cuartos con solapa ancha y botonadura simple de tres botones.",
    colores: ["#D97706"],
    tallas: ["S", "M", "L", "XL"],
    imagenes: [
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Chaqueta Cortavientos Impermeable Azul Marino",
    categoriaNombre: "CHAQUETAS",
    marcaNombre: "CLÁSICA",
    precio: 169.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-CHA-043",
    modelo: "WINDBREAKER-NAVY",
    entalle: "REGULAR FIT",
    composicion: "100% POLIÉSTER RESISTENTE AL AGUA",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA, NO USAR PLANCHA.",
    descripcion: "Ultraligera y plegable en su propio bolsillo. Capucha oculta y costuras selladas.",
    colores: ["#1A2952"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Sobrecamisa de Pana Gruesa Marrón Tabaco",
    categoriaNombre: "CHAQUETAS",
    marcaNombre: "BENS",
    precio: 185.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-CHA-044",
    modelo: "CORDUROY-SHIRT-JACKET",
    entalle: "RELAXED FIT",
    composicion: "100% ALGODÓN PANA CANAL ANCHO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR DEL REVÉS CON CICLO SUAVE.",
    descripcion: "Versátil prenda de entretiempo con textura acanalada de pana y bolsillos pectorales.",
    colores: ["#78350F"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80"
    ]
  },

  // ─── 45 a 47: VESTIDOS ──────────────────────────────────────────────────
  {
    nombre: "Vestido Midi Camisero Lino Terracota",
    categoriaNombre: "VESTIDOS",
    marcaNombre: "BENS",
    precio: 199.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 20,
    sku: "BENS-VES-045",
    modelo: "SHIRT-DRESS-LINO",
    entalle: "REGULAR FIT",
    composicion: "100% LINO ORGÁNICO",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA, SECADO TENDIDO.",
    descripcion: "Silueta camisera con cinturón lazada en la misma tela y abertura sutil en la falda.",
    colores: ["#9A3412"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Vestido Gala Noche Satín Negro",
    categoriaNombre: "VESTIDOS",
    marcaNombre: "PREMIUM",
    precio: 320.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-VES-046",
    modelo: "SATIN-NIGHT-02",
    entalle: "SLIM FIT",
    composicion: "95% POLIÉSTER SATINADO DE ALTA DENSIDAD, 5% SPANDEX",
    hechoEn: "PERÚ",
    cuidado: "LAVAR A MANO CON DETERGENTE PARA ROPA FINA.",
    descripcion: "Caída sedosa de gran brillo con escote drapeado y espalda descubierta.",
    colores: ["#18181B"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Vestido Corto Cruzado Wrap Estampado Floral",
    categoriaNombre: "VESTIDOS",
    marcaNombre: "CLÁSICA",
    precio: 159.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 15,
    sku: "BENS-VES-047",
    modelo: "WRAP-FLORAL-03",
    entalle: "FIT & FLARE",
    composicion: "100% VISCOSA CREPÉ",
    hechoEn: "PERÚ",
    cuidado: "LAVAR CON AGUA FRÍA, NO CENTRIFUGAR.",
    descripcion: "Favorecedor amarre envolvente que realza la cintura con falda de vuelo ligero.",
    colores: ["#881337", "#1E3A8A"],
    tallas: ["S", "M", "L"],
    imagenes: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80"
    ]
  },

  // ─── 48 a 50: ACCESORIOS ────────────────────────────────────────────────
  {
    nombre: "Cinturón Cuero Reversible Negro / Café",
    categoriaNombre: "ACCESORIOS",
    marcaNombre: "PREMIUM",
    precio: 89.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-ACC-048",
    modelo: "BELT-REV-01",
    entalle: "AJUSTABLE",
    composicion: "100% CUERO VACUNO LEGÍTIMO, HEBILLA ACERO INOXIDABLE GIRATORIA",
    hechoEn: "PERÚ",
    cuidado: "LIMPIAR CON PAÑO HÚMEDO, APLICAR CERA NUTRITIVA.",
    descripcion: "Dos cinturones en uno: gira la hebilla para alternar entre negro y café chocolate.",
    colores: ["#18181B"],
    tallas: ["ÚNICO"],
    imagenes: [
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Corbata Seda Jacquard Azul Marino Geométrica",
    categoriaNombre: "ACCESORIOS",
    marcaNombre: "BENS",
    precio: 65.00,
    tipoDescuento: "PORCENTAJE",
    valorDescuento: 10,
    sku: "BENS-ACC-049",
    modelo: "TIE-SILK-NAVY",
    entalle: "CLÁSICO (7.5 CM)",
    composicion: "100% SEDA NATURAL TEJIDA EN JACQUARD",
    hechoEn: "PERÚ",
    cuidado: "LAVADO EN SECO ÚNICAMENTE.",
    descripcion: "Nudo firme y estructura interna con entretela de lana para conservar la forma ideal.",
    colores: ["#1A2952"],
    tallas: ["ÚNICO"],
    imagenes: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80"
    ]
  },
  {
    nombre: "Gemelos de Acero Quirúrgico con Ónix Negro",
    categoriaNombre: "ACCESORIOS",
    marcaNombre: "PREMIUM",
    precio: 75.00,
    tipoDescuento: "SIN_DESCUENTO",
    valorDescuento: 0,
    sku: "BENS-ACC-050",
    modelo: "CUFFLINKS-ONYX",
    entalle: "UNIVERSAL",
    composicion: "ACERO QUIRÚRGICO 316L CON PIEDRA ÓNIX NATURAL",
    hechoEn: "PERÚ",
    cuidado: "LIMPIAR CON PAÑO DE MICROFIBRA SECO.",
    descripcion: "El detalle de distinción final para camisas de puño francés en eventos de gala.",
    colores: ["#111827"],
    tallas: ["ÚNICO"],
    imagenes: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80"
    ]
  }
];

async function main() {
  console.log('🚀 Iniciando creación de los 50 productos para Bens...');

  // 1. Obtener o crear mapa de categorías
  const categoriasDb = await prisma.categoria.findMany();
  const catMap = new Map<string, number>();
  for (const c of categoriasDb) catMap.set(c.nombre.toUpperCase(), c.id);

  // Asegurar que existan las necesarias
  const neededCats = ['TERNO', 'CAMISAS', 'PANTALONES', 'POLOS', 'CHAQUETAS', 'VESTIDOS', 'ACCESORIOS'];
  for (const nc of neededCats) {
    if (!catMap.has(nc)) {
      const created = await prisma.categoria.create({ data: { nombre: nc } });
      catMap.set(nc, created.id);
    }
  }

  // 2. Obtener marcas
  const marcasDb = await prisma.marca.findMany();
  const marcaMap = new Map<string, number>();
  for (const m of marcasDb) marcaMap.set(m.nombre.toUpperCase(), m.id);

  const neededMarcas = ['BENS', 'PREMIUM', 'CLÁSICA', 'GENÉRICA'];
  for (const nm of neededMarcas) {
    if (!marcaMap.has(nm)) {
      const created = await prisma.marca.create({ data: { nombre: nm } });
      marcaMap.set(nm, created.id);
    }
  }

  // 3. Obtener tallas
  const tallasDb = await prisma.talla.findMany();
  const tallaMap = new Map<string, number>();
  for (const t of tallasDb) tallaMap.set(t.nombre.toUpperCase(), t.id);

  // 4. Crear los 50 productos
  let creados = 0;
  for (const p of PRODUCTOS_50) {
    const categoriaId = catMap.get(p.categoriaNombre.toUpperCase()) ?? 1;
    const marcaId = marcaMap.get(p.marcaNombre.toUpperCase()) ?? 1;

    // Verificar si ya existe por SKU para no duplicar
    const existente = await prisma.producto.findUnique({ where: { sku: p.sku } });
    if (existente) {
      console.log(`⏩ Producto ${p.sku} (${p.nombre}) ya existe. Saltando...`);
      continue;
    }

    // Crear producto con colores e inventario
    const nuevoProducto = await prisma.producto.create({
      data: {
        nombre: p.nombre,
        descripcion: p.descripcion,
        precio: p.precio,
        categoriaId,
        marcaId,
        sku: p.sku,
        tipoDescuento: p.tipoDescuento,
        valorDescuento: p.valorDescuento,
        modelo: p.modelo,
        entalle: p.entalle,
        composicion: p.composicion,
        hechoEn: p.hechoEn,
        cuidado: p.cuidado,
        videoUrl: p.videoUrl,
        estado: EstadoProducto.ACTIVO,
        imagenes: p.imagenes,
        colores: {
          create: p.colores.map((hex) => ({ nombre: hex })),
        },
      },
      include: {
        colores: true,
      },
    });

    // Crear inventario para cada combinación de color y talla
    for (const col of nuevoProducto.colores) {
      for (const tNombre of p.tallas) {
        const tallaId = tallaMap.get(tNombre.toUpperCase());
        if (!tallaId) continue;

        await prisma.inventario.create({
          data: {
            productoId: nuevoProducto.id,
            colorId: col.id,
            tallaId,
            stock: Math.floor(Math.random() * 20) + 8, // Entre 8 y 28 unidades en stock
            stockMinimo: 3,
            precio: p.precio,
          },
        });
      }
    }

    creados++;
    console.log(`✅ [${creados}/50] Creado: ${p.nombre} (${p.sku})`);
  }

  console.log(`\n🎉 Proceso completado exitosamente. Se crearon ${creados} nuevos productos con sus variantes e inventario.`);
}

main()
  .catch((e) => {
    console.error('Error durante la creación:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
