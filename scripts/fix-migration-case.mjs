/**
 * Corrige mayúsculas y minúsculas de los nombres de tabla en las migraciones.
 *
 * Por qué: las migraciones se generaron en Windows, donde MySQL no distingue
 * mayúsculas. Allí Prisma escribe `ALTER TABLE \`producto\`` aunque la tabla se
 * creó como `Producto`. En Linux (Railway y casi cualquier hosting) MySQL sí las
 * distingue y la migración falla con "Table 'producto' doesn't exist".
 *
 * Qué hace: toma el nombre exacto de cada tabla de su CREATE TABLE y lo usa en
 * todas las demás referencias (ALTER, DROP, REFERENCES, INSERT INTO, UPDATE,
 * ON ... para índices). Es idempotente: correrlo dos veces da el mismo resultado.
 *
 * Se corre solo dentro de la imagen de Docker, antes de `prisma migrate deploy`.
 * En tu computadora no hace falta.
 *
 * Uso: node scripts/fix-migration-case.mjs [carpeta-de-migraciones]
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'prisma/migrations';
const files = readdirSync(dir)
  .filter((d) => statSync(join(dir, d)).isDirectory())
  .sort()
  .map((d) => join(dir, d, 'migration.sql'))
  .filter((f) => {
    try {
      return statSync(f).isFile();
    } catch {
      return false;
    }
  });

// 1. Nombre canónico de cada tabla: el del primer CREATE TABLE.
const canonical = new Map();
for (const f of files) {
  for (const m of readFileSync(f, 'utf8').matchAll(/CREATE TABLE (?:IF NOT EXISTS )?`([^`]+)`/gi)) {
    const key = m[1].toLowerCase();
    if (!canonical.has(key)) canonical.set(key, m[1]);
  }
}

// 2. Reemplazar solo en posiciones donde va un nombre de tabla.
const ref = /\b(TABLE(?: IF EXISTS| IF NOT EXISTS)?|REFERENCES|INTO|UPDATE|FROM|JOIN|ON)(\s+)`([^`]+)`/gi;
let changed = 0;
for (const f of files) {
  const before = readFileSync(f, 'utf8');
  const after = before.replace(ref, (all, kw, sp, name) => {
    const fixed = canonical.get(name.toLowerCase());
    return fixed && fixed !== name ? `${kw}${sp}\`${fixed}\`` : all;
  });
  if (after !== before) {
    writeFileSync(f, after);
    changed++;
  }
}
console.log(`fix-migration-case: ${changed} de ${files.length} migraciones corregidas`);
