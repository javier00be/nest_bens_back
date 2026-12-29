/**
 * Preparación al arrancar en producción. Es segura de correr en cada arranque.
 *
 * 1. Si no existe ningún ADMINISTRADOR y están ADMIN_EMAIL y ADMIN_PASSWORD,
 *    crea ese primer administrador (para poder entrar al ERP).
 * 2. Si SEED_BASE_DATA=true, carga los datos base que necesita la tienda:
 *    tipos de documento, comprobantes, categorías, marcas, tallas y medios de pago.
 *    No borra ni cambia lo que ya exista. Quita la variable después del primer arranque.
 *
 * Usa solo @prisma/client y bcrypt, que están en las dependencias de producción.
 */
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function crearAdmin() {
  const correo = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const yaHay = await prisma.usuario.count({ where: { rol: 'ADMINISTRADOR' } });
  if (yaHay > 0) return console.log('bootstrap: ya hay un administrador, no se crea otro');
  if (!correo || !password) {
    return console.warn('bootstrap: no hay administrador; define ADMIN_EMAIL y ADMIN_PASSWORD para crear el primero');
  }
  if (password.length < 8) throw new Error('bootstrap: ADMIN_PASSWORD debe tener al menos 8 caracteres');
  const hash = await bcrypt.hash(password, 10);
  await prisma.usuario.upsert({
    where: { correo },
    update: { rol: 'ADMINISTRADOR', password: hash },
    create: { correo, password: hash, rol: 'ADMINISTRADOR' },
  });
  console.log(`bootstrap: administrador creado (${correo})`);
}

async function datosBase() {
  if (process.env.SEED_BASE_DATA !== 'true') return;
  const porNombre = async (modelo, nombres) => {
    for (const nombre of nombres) await prisma[modelo].upsert({ where: { nombre }, update: {}, create: { nombre } });
  };
  const porAbrev = async (modelo, filas) => {
    for (const f of filas) await prisma[modelo].upsert({ where: { abreviatura: f.abreviatura }, update: {}, create: f });
  };
  await porAbrev('tipoDocumento', [
    { nombre: 'Documento Nacional de Identidad', abreviatura: 'DNI' },
    { nombre: 'Registro Único de Contribuyentes', abreviatura: 'RUC' },
    { nombre: 'Carnet de Extranjería', abreviatura: 'CE' },
    { nombre: 'Pasaporte', abreviatura: 'PASAPORTE' },
  ]);
  await porAbrev('tipoComprobante', [
    { nombre: 'Boleta de Venta', abreviatura: 'BOL' },
    { nombre: 'Factura', abreviatura: 'FAC' },
  ]);
  await porNombre('categoria', ['CAMISAS', 'PANTALONES', 'VESTIDOS', 'POLOS', 'CHAQUETAS', 'ACCESORIOS']);
  await porNombre('marca', ['BENS', 'GENÉRICA', 'PREMIUM', 'CLÁSICA']);
  await porNombre('talla', ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'ÚNICO']);
  await porNombre('medioPago', ['EFECTIVO', 'TARJETA', 'TRANSFERENCIA', 'YAPE', 'PLIN']);
  console.log('bootstrap: datos base cargados (puedes quitar SEED_BASE_DATA)');
}

try {
  await crearAdmin();
  await datosBase();
} finally {
  await prisma.$disconnect();
}
