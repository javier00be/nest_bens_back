const fs = require('fs');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function exportSql() {
  const productos = await prisma.producto.findMany({
    where: { sku: { startsWith: 'BENS-' } },
    include: { colores: true, inventarios: true },
    orderBy: { id: 'asc' }
  });

  let sql = '-- ==========================================================\n';
  sql += '-- QUERY DE INSERCIÓN DE 50 PRODUCTOS PARA BENS (POSTGRESQL)\n';
  sql += '-- Incluye: Productos, Colores e Inventario con Stock\n';
  sql += '-- ==========================================================\n\n';
  sql += 'DO $$\nDECLARE\n  v_prod_id INT;\n  v_color_id INT;\nBEGIN\n\n';

  for (const p of productos) {
    const jsonImgs = JSON.stringify(p.imagenes).replace(/'/g, "''");
    const desc = (p.descripcion || '').replace(/'/g, "''");
    const nom = p.nombre.replace(/'/g, "''");
    const comp = (p.composicion || '').replace(/'/g, "''");
    const cuid = (p.cuidado || '').replace(/'/g, "''");
    const mod = (p.modelo || '').replace(/'/g, "''");
    const ent = (p.entalle || '').replace(/'/g, "''");

    sql += `  -- ${nom} (${p.sku})\n`;
    sql += `  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")\n`;
    sql += `  VALUES ('${nom}', '${desc}', ${p.precio}, ${p.categoriaId}, ${p.marcaId}, '${p.sku}', '${p.tipoDescuento}', ${p.valorDescuento}, '${mod}', '${ent}', '${comp}', 'PERÚ', '${cuid}', ${p.videoUrl ? `'${p.videoUrl}'` : 'NULL'}, 'ACTIVO', '${jsonImgs}'::jsonb, NOW(), NOW())\n`;
    sql += `  RETURNING "id" INTO v_prod_id;\n\n`;

    for (const c of p.colores) {
      sql += `  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")\n`;
      sql += `  VALUES ('${c.nombre}', v_prod_id, NOW(), NOW())\n`;
      sql += `  RETURNING "id" INTO v_color_id;\n\n`;

      const invs = p.inventarios.filter(i => i.colorId === c.id);
      for (const inv of invs) {
        sql += `  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")\n`;
        sql += `  VALUES (v_prod_id, v_color_id, ${inv.tallaId}, ${inv.stock}, ${inv.stockMinimo}, ${inv.precio}, NOW(), NOW());\n`;
      }
    }
    sql += '\n';
  }

  sql += "  RAISE NOTICE '50 productos insertados exitosamente.';\n";
  sql += 'END $$;\n';

  fs.writeFileSync('prisma/seed-50-productos.sql', sql, 'utf8');
  console.log(`Archivo SQL generado exitosamente: prisma/seed-50-productos.sql (${sql.length} caracteres)`);
}

exportSql().catch(console.error).finally(() => prisma.$disconnect());
