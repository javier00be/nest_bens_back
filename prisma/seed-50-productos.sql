-- ==========================================================
-- QUERY DE INSERCIÓN DE 50 PRODUCTOS PARA BENS (POSTGRESQL)
-- Incluye: Productos, Colores e Inventario con Stock
-- ==========================================================

DO $$
DECLARE
  v_prod_id INT;
  v_color_id INT;
BEGIN

  -- Terno Slim Fit Milán Navy (BENS-TER-001)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Terno Slim Fit Milán Navy', 'Elegante terno corte italiano estructurado con caída impecable. Ideal para recepciones de gala, eventos corporativos y ocasiones formales.', 389, 7, 1, 'BENS-TER-001', 'PORCENTAJE', 20, 'MILAN-2026', 'SLIM FIT', '70% LANA MERINO, 30% POLIÉSTER PREMIUM', 'PERÚ', 'LAVAR EN SECO, PLANCHAR A TEMPERATURA MEDIA, NO USAR BLANQUEADOR.', 'https://www.tiktok.com/@jav_tech_/video/7513998113225460998', 'ACTIVO', '["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1A2952', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 26, 3, 389, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 23, 3, 389, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 18, 3, 389, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 19, 3, 389, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#111827', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 10, 3, 389, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 24, 3, 389, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 15, 3, 389, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 26, 3, 389, NOW(), NOW());

  -- Terno Smoking Ceremonia Black Tuxedo (BENS-TER-002)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Terno Smoking Ceremonia Black Tuxedo', 'Smoking de etiqueta rigurosa con solapa en satín de seda y forro interior jacquard de tacto ultrasuave.', 450, 7, 3, 'BENS-TER-002', 'SIN_DESCUENTO', 0, 'TUX-BLACK-01', 'TAILORED FIT', '80% LANA MERINO, 20% SEDA NATURAL EN SOLAPA', 'PERÚ', 'LAVADO ESPECIALIZADO EN SECO ÚNICAMENTE.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#111827', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 10, 3, 450, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 16, 3, 450, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 25, 3, 450, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 25, 3, 450, NOW(), NOW());

  -- Terno Modern Fit Gris Oxford (BENS-TER-003)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Terno Modern Fit Gris Oxford', 'El aliado diario para el ejecutivo moderno. Resistente a las arrugas, ligero y con alta durabilidad tras jornadas exigentes.', 349, 7, 4, 'BENS-TER-003', 'PORCENTAJE', 15, 'OXFORD-GRIS', 'MODERN FIT', '65% POLIÉSTER, 35% VISCOSA REFORZADA', 'PERÚ', 'LAVADO EN SECO, NO EXPRIMIR.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=800&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#475569', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 10, 3, 349, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 9, 3, 349, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 26, 3, 349, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 23, 3, 349, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#111827', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 25, 3, 349, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 13, 3, 349, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 25, 3, 349, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 16, 3, 349, NOW(), NOW());

  -- Terno Classic Fit Azul Rey Royal (BENS-TER-004)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Terno Classic Fit Azul Rey Royal', 'Tono azul vibrante y sofisticado. Brinda gran distinción y una presencia imponente en eventos diurnos y al aire libre.', 360, 7, 1, 'BENS-TER-004', 'VALOR_FIJO', 50, 'ROYAL-BLUE-26', 'REGULAR FIT', '75% LANA, 25% POLIÉSTER', 'PERÚ', 'LAVAR EN SECO, PLANCHAR A TEMPERATURA BAJA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1E3A8A', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 10, 3, 360, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 23, 3, 360, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 20, 3, 360, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 26, 3, 360, NOW(), NOW());

  -- Saco Blazer Lino Beige Capri (BENS-BLA-005)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Saco Blazer Lino Beige Capri', 'Blazer desestructurado ultra fresco con textura natural de lino y botones de carey genuinos.', 239, 7, 3, 'BENS-BLA-005', 'PORCENTAJE', 10, 'CAPRI-LINO', 'SLIM FIT', '100% LINO EUROPEO DE ALTA CALIDAD', 'PERÚ', 'LAVADO A MANO O EN SECO CON AGUA FRÍA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1555069519-127aadedf1ee?w=800&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#E7E5E4', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 27, 3, 239, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 15, 3, 239, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 27, 3, 239, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 16, 3, 239, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#D6D3D1', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 25, 3, 239, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 16, 3, 239, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 19, 3, 239, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 23, 3, 239, NOW(), NOW());

  -- Terno Espiga Marrón Colonial (BENS-TER-006)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Terno Espiga Marrón Colonial', 'Tejido tramado estilo espiga británica en tono marrón tabaco. Calidez, porte distinguido y distinción vintage.', 395, 7, 4, 'BENS-TER-006', 'SIN_DESCUENTO', 0, 'ESPIGA-BROWN', 'MODERN FIT', '80% LANA ESPIGADA, 20% POLIAMIDA', 'PERÚ', 'SOLO LAVANDERÍA ESPECIALIZADA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#78350F', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 22, 3, 395, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 22, 3, 395, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 11, 3, 395, NOW(), NOW());

  -- Blazer Casual Terciopelo Burdeos (BENS-BLA-007)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Blazer Casual Terciopelo Burdeos', 'Acabado en terciopelo suave con tono vino borgoña profundo. La prenda perfecta para cócteles y fiestas nocturnas.', 280, 7, 1, 'BENS-BLA-007', 'PORCENTAJE', 25, 'VELVET-WINE', 'SLIM FIT', '95% ALGODÓN ATERCIOPELADO, 5% ELASTANO', 'PERÚ', 'LAVAR EN SECO, NO PLANCHAR DIRECTAMENTE.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#881337', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 22, 3, 280, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 16, 3, 280, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 18, 3, 280, NOW(), NOW());

  -- Terno Ejecutivo Microdiseño Antracita (BENS-TER-008)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Terno Ejecutivo Microdiseño Antracita', 'Confeccionado en lana fría super 120s con microdiseño geométrico sutil para reuniones de alto nivel.', 410, 7, 3, 'BENS-TER-008', 'PORCENTAJE', 10, 'MICRO-ANTRACITA', 'SLIM FIT', '90% LANA FRÍA 120S, 10% SEDA', 'PERÚ', 'LAVADO PROFESIONAL EN SECO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#334155', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 9, 3, 410, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 18, 3, 410, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 21, 3, 410, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 8, 3, 410, NOW(), NOW());

  -- Saco Sport Cuadros Príncipe de Gales (BENS-BLA-009)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Saco Sport Cuadros Príncipe de Gales', 'Inspirado en el clásico patrón de cuadros inglés. Fácilmente combinable con pantalones drill o vaqueros oscuros.', 265, 7, 1, 'BENS-BLA-009', 'SIN_DESCUENTO', 0, 'WALES-CHECK', 'MODERN FIT', '60% LANA, 40% ALGODÓN', 'PERÚ', 'LAVAR EN SECO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#475569', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 15, 3, 265, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 9, 3, 265, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 10, 3, 265, NOW(), NOW());

  -- Terno Minimalista Negro Matte (BENS-TER-010)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Terno Minimalista Negro Matte', 'Corte limpio y sobrio en acabado mate antimanchas. El básico indispensable en todo guardarropa masculino formal.', 320, 7, 4, 'BENS-TER-010', 'PORCENTAJE', 15, 'MATTE-BLACK', 'SLIM FIT', '70% POLIÉSTER RECICLADO, 30% RAYÓN', 'PERÚ', 'LAVAR EN SECO O DELICADO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#09090B', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 22, 3, 320, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 27, 3, 320, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 22, 3, 320, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 10, 3, 320, NOW(), NOW());

  -- Camisa Oxford Clásica Blanca (BENS-CAM-011)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Oxford Clásica Blanca', 'Tejido Oxford grueso y respirable de máxima resistencia. Cuello abotonado resistente a múltiples jornadas de lavado.', 129, 1, 1, 'BENS-CAM-011', 'PORCENTAJE', 20, 'OXFORD-WHITE', 'REGULAR FIT', '100% ALGODÓN TANGÜIS PERUANO', 'PERÚ', 'LAVAR A MÁQUINA MÁX 30°C, PLANCHA CALIENTE.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#FFFFFF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 24, 3, 129, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 17, 3, 129, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 21, 3, 129, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 24, 3, 129, NOW(), NOW());

  -- Camisa Slim Fit Lino Celeste Mar (BENS-CAM-012)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Slim Fit Lino Celeste Mar', 'Frescura inigualable para días soleados o climas templados. Cuello italiano estilizado y costuras reforzadas.', 149, 1, 3, 'BENS-CAM-012', 'SIN_DESCUENTO', 0, 'LINO-CELESTE', 'SLIM FIT', '100% LINO PURO', 'PERÚ', 'LAVAR A MANO CON DETERGENTE SUAVE, SECAR A LA SOMBRA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#93C5FD', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 24, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 24, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 17, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 25, 3, 149, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#FFFFFF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 8, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 11, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 26, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 21, 3, 149, NOW(), NOW());

  -- Camisa Cuello Mao Nerú Beige (BENS-CAM-013)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Cuello Mao Nerú Beige', 'Diseño contemporáneo sin cuello tradicional. Perfecta para un estilo ''smart casual'' relajado pero distinguido.', 139, 1, 1, 'BENS-CAM-013', 'PORCENTAJE', 15, 'NERU-SAND', 'MODERN FIT', '60% LINO, 40% ALGODÓN PIMA', 'PERÚ', 'LAVADO DELICADO, PLANCHA TEMPERATURA MEDIA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1620012253295-c15c429fbb41?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#F5F5F4', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 25, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 18, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 17, 3, 139, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#E7E5E4', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 23, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 15, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 23, 3, 139, NOW(), NOW());

  -- Camisa Formal Popelina Azul Marino (BENS-CAM-014)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Formal Popelina Azul Marino', 'Tacto sedoso con brillo natural de algodón Pima. Fácil planchado y máxima conservación de tono tras lavados.', 119, 1, 4, 'BENS-CAM-014', 'SIN_DESCUENTO', 0, 'POPELIN-NAVY', 'SLIM FIT', '100% ALGODÓN PIMA PEINADO', 'PERÚ', 'LAVAR CON COLORES OSCUROS, PLANCHAR DEL REVÉS.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1A2952', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 14, 3, 119, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 8, 3, 119, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 10, 3, 119, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 13, 3, 119, NOW(), NOW());

  -- Camisa Rayas Finas Mil Rayas Gris (BENS-CAM-015)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Rayas Finas Mil Rayas Gris', 'Patrón atemporal de rayas milimétricas que alarga la silueta y combina excelente con corbatas lisas o sacos.', 135, 1, 1, 'BENS-CAM-015', 'PORCENTAJE', 10, 'STRIPES-GREY', 'SLIM FIT', '100% ALGODÓN PIMA 50/1', 'PERÚ', 'LAVAR A MÁQUINA, NO USAR LEJÍA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#E2E8F0', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 11, 3, 135, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 10, 3, 135, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 9, 3, 135, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#475569', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 18, 3, 135, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 16, 3, 135, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 26, 3, 135, NOW(), NOW());

  -- Camisa Denim Chambray Índigo (BENS-CAM-016)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Denim Chambray Índigo', 'Estilo rústico urbano confeccionado en chambray ligero y botones en tono perla contrastante.', 145, 1, 1, 'BENS-CAM-016', 'VALOR_FIJO', 25, 'CHAMBRAY-INDIGO', 'REGULAR FIT', '100% ALGODÓN DENIM LIGERO 5 OZ', 'PERÚ', 'LAVAR POR SEPARADO EN EL PRIMER LAVADO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1620012253295-c15c429fbb41?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#2563EB', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 26, 3, 145, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 10, 3, 145, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 17, 3, 145, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 27, 3, 145, NOW(), NOW());

  -- Camisa de Lino Manga Corta Verde Olivo (BENS-CAM-017)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa de Lino Manga Corta Verde Olivo', 'Silueta holgada y fresca pensada para fines de semana, playa o eventos informales de verano.', 125, 1, 3, 'BENS-CAM-017', 'PORCENTAJE', 15, 'SHORT-LINO-OLIVE', 'RELAXED FIT', '100% LINO PRELAVADO', 'PERÚ', 'SECAR TENDIDO, NO USAR SECADORA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#3F6212', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 23, 3, 125, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 18, 3, 125, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 15, 3, 125, NOW(), NOW());

  -- Camisa Cuadros Vichy Azul y Blanco (BENS-CAM-018)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Cuadros Vichy Azul y Blanco', 'Clásico estampado de cuadros vichy de tamaño medio. Dinamismo y sobriedad para un look casual de viernes.', 115, 1, 4, 'BENS-CAM-018', 'SIN_DESCUENTO', 0, 'VICHY-BLUE', 'MODERN FIT', '100% ALGODÓN TWILL', 'PERÚ', 'LAVADO NORMAL A 30°C.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1E40AF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 25, 3, 115, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 15, 3, 115, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 23, 3, 115, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 19, 3, 115, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#FFFFFF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 27, 3, 115, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 11, 3, 115, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 25, 3, 115, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 24, 3, 115, NOW(), NOW());

  -- Camisa Formal Gala Cuello Francés Blanca (BENS-CAM-019)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Formal Gala Cuello Francés Blanca', 'La camisa de máxima jerarquía. Incluye ojalillos dobles para gemelos y solapa oculta para botones.', 165, 1, 3, 'BENS-CAM-019', 'PORCENTAJE', 20, 'FRENCH-COLLAR-W', 'TAILORED FIT', '100% ALGODÓN EGIPCIO DOBLE CABO', 'PERÚ', 'LAVADO DELICADO, PLANCHA A VAPOR.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#FFFFFF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 24, 3, 165, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 12, 3, 165, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 27, 3, 165, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 13, 3, 165, NOW(), NOW());

  -- Camisa Casual Estampada Flores Noche (BENS-CAM-020)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Camisa Casual Estampada Flores Noche', 'Estampado botánico nocturno con fondo oscuro y caída sumamente fluida que se amolda con naturalidad.', 130, 1, 1, 'BENS-CAM-020', 'SIN_DESCUENTO', 0, 'FLORAL-DARK', 'SLIM FIT', '100% VISCOSA DE BAMBÚ', 'PERÚ', 'LAVAR CON AGUA FRÍA, NO EXPRIMIR.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1620012253295-c15c429fbb41?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#0F172A', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 25, 3, 130, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 16, 3, 130, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 14, 3, 130, NOW(), NOW());

  -- Pantalón Drill Chino Beige Camel (BENS-PAN-021)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón Drill Chino Beige Camel', 'El pantalón comodín imprescindible. Flexibilidad para todo el día con bolsillos tipo ojal y pretina reforzada.', 139, 2, 1, 'BENS-PAN-021', 'PORCENTAJE', 15, 'CHINO-CAMEL-01', 'SLIM FIT', '98% ALGODÓN TWILL, 2% SPANDEX', 'PERÚ', 'LAVAR AL REVÉS CON AGUA FRÍA, PLANCHAR A TEMPERATURA MEDIA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#D97706', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 21, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 24, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 13, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 25, 3, 139, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#78350F', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 16, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 20, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 10, 3, 139, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 19, 3, 139, NOW(), NOW());

  -- Pantalón de Vestir Lana Fría Azul Noche (BENS-PAN-022)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón de Vestir Lana Fría Azul Noche', 'Pantalón de etiqueta con raya central marcada, forro interno hasta la rodilla y ajuste lateral sin presillas.', 189, 2, 3, 'BENS-PAN-022', 'SIN_DESCUENTO', 0, 'WOOL-NAVY-02', 'TAILORED FIT', '100% LANA FRÍA ITALIANA', 'PERÚ', 'LAVAR ÚNICAMENTE EN SECO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1A2952', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 17, 3, 189, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 8, 3, 189, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 20, 3, 189, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 17, 3, 189, NOW(), NOW());

  -- Pantalón Chino Drill Negro Ónix (BENS-PAN-023)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón Chino Drill Negro Ónix', 'Tratamiento especial de tinte profundo ''Stay Black'' que resiste lavados continuos sin desteñir.', 129, 2, 4, 'BENS-PAN-023', 'PORCENTAJE', 20, 'CHINO-BLACK-03', 'MODERN FIT', '97% ALGODÓN, 3% ELASTANO', 'PERÚ', 'LAVAR CON COLORES OSCUROS.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#18181B', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 17, 3, 129, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 20, 3, 129, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 16, 3, 129, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 20, 3, 129, NOW(), NOW());

  -- Jeans Slim Denim Azul Índigo Clásico (BENS-PAN-024)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Jeans Slim Denim Azul Índigo Clásico', 'Lavado suave que resalta los matices del índigo con remaches de latón inoxidable.', 159, 2, 1, 'BENS-PAN-024', 'PORCENTAJE', 10, 'DENIM-INDIGO-04', 'SLIM FIT', '99% ALGODÓN DENIM 12 OZ, 1% ELASTANO', 'PERÚ', 'LAVAR CON AGUA FRÍA DEL REVÉS.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1E3A8A', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 17, 3, 159, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 11, 3, 159, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 13, 3, 159, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 24, 3, 159, NOW(), NOW());

  -- Pantalón de Lino Casual Blanco Ibiza (BENS-PAN-025)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón de Lino Casual Blanco Ibiza', 'Cintura elástica con cordón de ajuste interior y corte recto ideal para climas cálidos.', 175, 2, 3, 'BENS-PAN-025', 'SIN_DESCUENTO', 0, 'LINO-WHITE-05', 'REGULAR FIT', '100% LINO EUROPEO LAVADO', 'PERÚ', 'LAVAR A MANO, NO RETORCER.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#FFFFFF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 8, 3, 175, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 21, 3, 175, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 12, 3, 175, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#F5F5F4', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 15, 3, 175, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 19, 3, 175, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 14, 3, 175, NOW(), NOW());

  -- Pantalón Jogger Urbano Gris Melange (BENS-PAN-026)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón Jogger Urbano Gris Melange', 'Máximo confort deportivo con acabados prolijos para un estilo athleisure sofisticado.', 119, 2, 1, 'BENS-PAN-026', 'VALOR_FIJO', 20, 'JOGGER-GREY-06', 'SLIM FIT', '80% ALGODÓN FRANELA, 20% POLIÉSTER', 'PERÚ', 'LAVAR A MÁQUINA A TEMPERATURA BAJA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#64748B', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 9, 3, 119, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 17, 3, 119, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 15, 3, 119, NOW(), NOW());

  -- Pantalón Cargo Drill Verde Militar (BENS-PAN-027)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón Cargo Drill Verde Militar', 'Bolsillos fuelle laterales funcionales y confección reforzada para uso diario rudo.', 149, 2, 1, 'BENS-PAN-027', 'PORCENTAJE', 15, 'CARGO-OLIVE-07', 'REGULAR TAPERED', '100% ALGODÓN RIPSTOP ANTIRRASGADURAS', 'PERÚ', 'LAVAR A MÁQUINA, SECADO RÁPIDO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#14532D', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 22, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 15, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 16, 3, 149, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 15, 3, 149, NOW(), NOW());

  -- Pantalón de Vestir Cuadros Gris Antracita (BENS-PAN-028)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón de Vestir Cuadros Gris Antracita', 'Diseño microcheck que añade dinamismo visual a trajes separados o blazers monocromáticos.', 169, 2, 4, 'BENS-PAN-028', 'SIN_DESCUENTO', 0, 'CHECK-PANTS-08', 'SLIM FIT', '70% POLIÉSTER, 30% VISCOSA', 'PERÚ', 'LAVAR EN SECO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#334155', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 18, 3, 169, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 25, 3, 169, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 21, 3, 169, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 17, 3, 169, NOW(), NOW());

  -- Pantalón Chino Terracota Rústico (BENS-PAN-029)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Pantalón Chino Terracota Rústico', 'Tono terracota que resalta sobre camisas blancas o suéteres en azul marino.', 135, 2, 1, 'BENS-PAN-029', 'PORCENTAJE', 10, 'CHINO-TERRA-09', 'SLIM FIT', '98% ALGODÓN, 2% ELASTANO', 'PERÚ', 'LAVAR DEL REVÉS CON AGUA FRÍA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#9A3412', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 14, 3, 135, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 16, 3, 135, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 13, 3, 135, NOW(), NOW());

  -- Jeans Rígidos Raw Denim Selvedge (BENS-PAN-030)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Jeans Rígidos Raw Denim Selvedge', 'Denim crudo sin lavar que crea desgastes únicos y personalizados con el uso diario.', 210, 2, 3, 'BENS-PAN-030', 'SIN_DESCUENTO', 0, 'SELVEDGE-RAW-10', 'STRAIGHT FIT', '100% ALGODÓN DENIM JAPONÉS SELVEDGE 14.5 OZ', 'PERÚ', 'LAVAR LO MENOS POSIBLE, CON AGUA FRÍA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#0284C7', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 21, 3, 210, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 21, 3, 210, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 21, 3, 210, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 13, 3, 210, NOW(), NOW());

  -- Polo Piqué Cuello Camisero Blanco (BENS-POL-031)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Piqué Cuello Camisero Blanco', 'Textura piqué transpirable con tapeta de dos botones de concha nácar y cuello estructurado.', 89, 4, 1, 'BENS-POL-031', 'PORCENTAJE', 15, 'PIQUE-WHITE-01', 'REGULAR FIT', '100% ALGODÓN PIMA PIQUÉ 24/1', 'PERÚ', 'LAVAR A MÁQUINA CON AGUA TIBIA, SECAR AL AIRE.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#FFFFFF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 18, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 25, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 8, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 19, 3, 89, NOW(), NOW());

  -- Polo Pima Cuello Redondo Negro Matte (BENS-POL-032)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Pima Cuello Redondo Negro Matte', 'Suavidad excepcional y caída impecable que no encoge ni deforma con el paso del tiempo.', 69, 4, 1, 'BENS-POL-032', 'SIN_DESCUENTO', 0, 'PIMA-CREW-BLACK', 'SLIM FIT', '100% ALGODÓN PIMA PEINADO 50/1', 'PERÚ', 'LAVAR A MANO O MÁQUINA DELICADO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#18181B', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 22, 3, 69, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 20, 3, 69, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 10, 3, 69, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 11, 3, 69, NOW(), NOW());

  -- Polo Boxy Fit Oversized Crudo (BENS-POL-033)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Boxy Fit Oversized Crudo', 'Corte amplio de hombros caídos y cuello cerrado de estilo streetwear contemporáneo.', 79, 4, 1, 'BENS-POL-033', 'PORCENTAJE', 20, 'BOXY-RAW', 'OVERSIZED FIT', '100% ALGODÓN PESADO 240 GSM', 'PERÚ', 'LAVAR CON AGUA FRÍA, NO SECAR A MÁQUINA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#F5F5F4', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 8, 3, 79, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 19, 3, 79, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 23, 3, 79, NOW(), NOW());

  -- Polo Piqué Slim Azul Marino (BENS-POL-034)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Piqué Slim Azul Marino', 'Ajuste elegante en brazos y pecho sin sacrificar ventilación.', 89, 4, 4, 'BENS-POL-034', 'SIN_DESCUENTO', 0, 'PIQUE-NAVY-04', 'SLIM FIT', '100% ALGODÓN PIMA PIQUÉ', 'PERÚ', 'LAVAR CON ROPA OSCURA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1A2952', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 21, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 25, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 21, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 22, 3, 89, NOW(), NOW());

  -- Polo Manga Larga Algodón Pima Gris Perla (BENS-POL-035)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Manga Larga Algodón Pima Gris Perla', 'Ideal para usar debajo de chaquetas o suéteres en temporadas de media estación.', 95, 4, 3, 'BENS-POL-035', 'PORCENTAJE', 10, 'LONG-PIMA-GREY', 'REGULAR FIT', '100% ALGODÓN PIMA JERSEY', 'PERÚ', 'LAVAR A TEMPERATURA MÁX 30°C.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#94A3B8', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 27, 3, 95, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 27, 3, 95, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 25, 3, 95, NOW(), NOW());

  -- Polo Cuello V Pima Borgoña (BENS-POL-036)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Cuello V Pima Borgoña', 'Escote en V moderado que añade estilo y frescura a cualquier conjunto diario.', 72, 4, 1, 'BENS-POL-036', 'SIN_DESCUENTO', 0, 'V-NECK-BURGUNDY', 'SLIM FIT', '100% ALGODÓN PIMA', 'PERÚ', 'LAVAR CON AGUA FRÍA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#881337', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 14, 3, 72, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 12, 3, 72, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 11, 3, 72, NOW(), NOW());

  -- Polo Piqué Rayas Náuticas Navy y Blanco (BENS-POL-037)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Piqué Rayas Náuticas Navy y Blanco', 'Inspiración marina en franjas horizontales clásicas que nunca pasan de moda.', 92, 4, 4, 'BENS-POL-037', 'PORCENTAJE', 15, 'NAUTIC-STRIPES', 'REGULAR FIT', '100% ALGODÓN TANGÜIS', 'PERÚ', 'LAVAR CON COLORES AFINES.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1E3A8A', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 25, 3, 92, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 10, 3, 92, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 17, 3, 92, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 11, 3, 92, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#FFFFFF', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 19, 3, 92, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 13, 3, 92, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 8, 3, 92, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 19, 3, 92, NOW(), NOW());

  -- Polo Cuello Camisero Verde Bosque (BENS-POL-038)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Polo Cuello Camisero Verde Bosque', 'Tono verde profundo distintivo con ribetes acanalados en cuello y mangas.', 89, 4, 1, 'BENS-POL-038', 'SIN_DESCUENTO', 0, 'PIQUE-FOREST-08', 'MODERN FIT', '100% ALGODÓN PIMA', 'PERÚ', 'SECAR TENDIDO A LA SOMBRA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#065F46', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 17, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 19, 3, 89, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 19, 3, 89, NOW(), NOW());

  -- Casaca Cuero Biker Negra (BENS-CHA-039)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Casaca Cuero Biker Negra', 'Cremalleras metálicas YKK reforzadas, solapa cruzada y bolsillo diagonal clásico.', 490, 5, 3, 'BENS-CHA-039', 'PORCENTAJE', 10, 'BIKER-LEATHER-01', 'SLIM FIT', '100% CUERO VACUNO GENUINO DE PRIMERA FLOR, FORRO POLIÉSTER SATINADO', 'PERÚ', 'LIMPIEZA CON PRODUCTOS ESPECIALES PARA CUERO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#18181B', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 11, 3, 490, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 19, 3, 490, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 11, 3, 490, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 20, 3, 490, NOW(), NOW());

  -- Chaqueta Bomber Acolchada Verde Militar (BENS-CHA-040)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Chaqueta Bomber Acolchada Verde Militar', 'Protección térmica contra el viento con cuello, puños y basta en tejido canalé elástico.', 219, 5, 1, 'BENS-CHA-040', 'PORCENTAJE', 20, 'BOMBER-ARMY', 'REGULAR FIT', '100% NYLON REPELENTE AL AGUA, RELLENO TÉRMICO PLUMÓN SINTÉTICO', 'PERÚ', 'LAVAR A MÁQUINA CICLO SUAVE.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#14532D', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 25, 3, 219, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 11, 3, 219, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 12, 3, 219, NOW(), NOW());

  -- Casaca Denim Sherpa Vintage (BENS-CHA-041)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Casaca Denim Sherpa Vintage', 'Clásica campera de jean con abrigo térmico interior para noches de frío intenso.', 249, 5, 1, 'BENS-CHA-041', 'SIN_DESCUENTO', 0, 'SHERPA-DENIM', 'REGULAR FIT', '100% ALGODÓN DENIM GRUESO, FORRO INTERNO CORDERITO SHERPA', 'PERÚ', 'LAVAR CON AGUA FRÍA, NO PLANCHAR EL INTERIOR.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#2563EB', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 11, 3, 249, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 14, 3, 249, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 22, 3, 249, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 26, 3, 249, NOW(), NOW());

  -- Abrigo Largo Lana Chesterfield Camel (BENS-CHA-042)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Abrigo Largo Lana Chesterfield Camel', 'Silueta estructurada de tres cuartos con solapa ancha y botonadura simple de tres botones.', 420, 5, 3, 'BENS-CHA-042', 'VALOR_FIJO', 50, 'COAT-CAMEL-04', 'TAILORED FIT', '75% LANA, 20% CASHMERE, 5% POLIAMIDA', 'PERÚ', 'LAVADO PROFESIONAL EN SECO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#D97706', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 14, 3, 420, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 10, 3, 420, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 10, 3, 420, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 5, 21, 3, 420, NOW(), NOW());

  -- Chaqueta Cortavientos Impermeable Azul Marino (BENS-CHA-043)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Chaqueta Cortavientos Impermeable Azul Marino', 'Ultraligera y plegable en su propio bolsillo. Capucha oculta y costuras selladas.', 169, 5, 4, 'BENS-CHA-043', 'SIN_DESCUENTO', 0, 'WINDBREAKER-NAVY', 'REGULAR FIT', '100% POLIÉSTER RESISTENTE AL AGUA', 'PERÚ', 'LAVAR CON AGUA FRÍA, NO USAR PLANCHA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1A2952', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 14, 3, 169, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 20, 3, 169, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 24, 3, 169, NOW(), NOW());

  -- Sobrecamisa de Pana Gruesa Marrón Tabaco (BENS-CHA-044)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Sobrecamisa de Pana Gruesa Marrón Tabaco', 'Versátil prenda de entretiempo con textura acanalada de pana y bolsillos pectorales.', 185, 5, 1, 'BENS-CHA-044', 'PORCENTAJE', 15, 'CORDUROY-SHIRT-JACKET', 'RELAXED FIT', '100% ALGODÓN PANA CANAL ANCHO', 'PERÚ', 'LAVAR DEL REVÉS CON CICLO SUAVE.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#78350F', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 17, 3, 185, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 26, 3, 185, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 8, 3, 185, NOW(), NOW());

  -- Vestido Midi Camisero Lino Terracota (BENS-VES-045)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Vestido Midi Camisero Lino Terracota', 'Silueta camisera con cinturón lazada en la misma tela y abertura sutil en la falda.', 199, 3, 1, 'BENS-VES-045', 'PORCENTAJE', 20, 'SHIRT-DRESS-LINO', 'REGULAR FIT', '100% LINO ORGÁNICO', 'PERÚ', 'LAVAR CON AGUA FRÍA, SECADO TENDIDO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#9A3412', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 17, 3, 199, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 18, 3, 199, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 9, 3, 199, NOW(), NOW());

  -- Vestido Gala Noche Satín Negro (BENS-VES-046)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Vestido Gala Noche Satín Negro', 'Caída sedosa de gran brillo con escote drapeado y espalda descubierta.', 320, 3, 3, 'BENS-VES-046', 'SIN_DESCUENTO', 0, 'SATIN-NIGHT-02', 'SLIM FIT', '95% POLIÉSTER SATINADO DE ALTA DENSIDAD, 5% SPANDEX', 'PERÚ', 'LAVAR A MANO CON DETERGENTE PARA ROPA FINA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#18181B', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 16, 3, 320, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 20, 3, 320, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 26, 3, 320, NOW(), NOW());

  -- Vestido Corto Cruzado Wrap Estampado Floral (BENS-VES-047)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Vestido Corto Cruzado Wrap Estampado Floral', 'Favorecedor amarre envolvente que realza la cintura con falda de vuelo ligero.', 159, 3, 4, 'BENS-VES-047', 'PORCENTAJE', 15, 'WRAP-FLORAL-03', 'FIT & FLARE', '100% VISCOSA CREPÉ', 'PERÚ', 'LAVAR CON AGUA FRÍA, NO CENTRIFUGAR.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#881337', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 15, 3, 159, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 11, 3, 159, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 15, 3, 159, NOW(), NOW());
  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1E3A8A', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 2, 19, 3, 159, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 3, 12, 3, 159, NOW(), NOW());
  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 4, 26, 3, 159, NOW(), NOW());

  -- Cinturón Cuero Reversible Negro / Café (BENS-ACC-048)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Cinturón Cuero Reversible Negro / Café', 'Dos cinturones en uno: gira la hebilla para alternar entre negro y café chocolate.', 89, 6, 3, 'BENS-ACC-048', 'SIN_DESCUENTO', 0, 'BELT-REV-01', 'AJUSTABLE', '100% CUERO VACUNO LEGÍTIMO, HEBILLA ACERO INOXIDABLE GIRATORIA', 'PERÚ', 'LIMPIAR CON PAÑO HÚMEDO, APLICAR CERA NUTRITIVA.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#18181B', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 7, 24, 3, 89, NOW(), NOW());

  -- Corbata Seda Jacquard Azul Marino Geométrica (BENS-ACC-049)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Corbata Seda Jacquard Azul Marino Geométrica', 'Nudo firme y estructura interna con entretela de lana para conservar la forma ideal.', 65, 6, 1, 'BENS-ACC-049', 'PORCENTAJE', 10, 'TIE-SILK-NAVY', 'CLÁSICO (7.5 CM)', '100% SEDA NATURAL TEJIDA EN JACQUARD', 'PERÚ', 'LAVADO EN SECO ÚNICAMENTE.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#1A2952', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 7, 9, 3, 65, NOW(), NOW());

  -- Gemelos de Acero Quirúrgico con Ónix Negro (BENS-ACC-050)
  INSERT INTO "Producto" ("nombre", "descripcion", "precio", "categoriaId", "marcaId", "sku", "tipoDescuento", "valorDescuento", "modelo", "entalle", "composicion", "hechoEn", "cuidado", "videoUrl", "estado", "imagenes", "createdAt", "updatedAt")
  VALUES ('Gemelos de Acero Quirúrgico con Ónix Negro', 'El detalle de distinción final para camisas de puño francés en eventos de gala.', 75, 6, 3, 'BENS-ACC-050', 'SIN_DESCUENTO', 0, 'CUFFLINKS-ONYX', 'UNIVERSAL', 'ACERO QUIRÚRGICO 316L CON PIEDRA ÓNIX NATURAL', 'PERÚ', 'LIMPIAR CON PAÑO DE MICROFIBRA SECO.', NULL, 'ACTIVO', '["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80"]'::jsonb, NOW(), NOW())
  RETURNING "id" INTO v_prod_id;

  INSERT INTO "Color" ("nombre", "productoId", "createdAt", "updatedAt")
  VALUES ('#111827', v_prod_id, NOW(), NOW())
  RETURNING "id" INTO v_color_id;

  INSERT INTO "Inventario" ("productoId", "colorId", "tallaId", "stock", "stockMinimo", "precio", "createdAt", "updatedAt")
  VALUES (v_prod_id, v_color_id, 7, 10, 3, 75, NOW(), NOW());

  RAISE NOTICE '50 productos insertados exitosamente.';
END $$;
