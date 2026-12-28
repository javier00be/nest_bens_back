-- Banner y HomeConfig existían solo porque el servidor las creaba al arrancar.
-- Aquí pasan a formar parte del esquema. IF NOT EXISTS conserva las tablas y datos actuales.
CREATE TABLE IF NOT EXISTS `Banner` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tag` VARCHAR(255) NULL DEFAULT 'COLECCION',
    `titulo` VARCHAR(255) NOT NULL,
    `subtitulo` TEXT NULL,
    `imagenUrl` TEXT NOT NULL,
    `linkUrl` VARCHAR(255) NULL DEFAULT '/catalog',
    `botonTexto` VARCHAR(100) NULL DEFAULT 'Ver coleccion',
    `orden` INTEGER NULL DEFAULT 0,
    `activo` BOOLEAN NULL DEFAULT true,
    `createdAt` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updatedAt` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0) ON UPDATE CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

-- Claves: 'sections' (secciones visibles), 'look' y 'taller' (contenido)
CREATE TABLE IF NOT EXISTS `HomeConfig` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `key` VARCHAR(100) NOT NULL,
    `value` JSON NOT NULL,
    `updatedAt` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0) ON UPDATE CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `key`(`key`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

-- Banners de ejemplo, solo en una base nueva
INSERT INTO `Banner` (`tag`, `titulo`, `subtitulo`, `imagenUrl`, `linkUrl`, `botonTexto`, `orden`)
SELECT d.* FROM (
    SELECT 'PURPOSE COLLECTION 2026' AS tag, 'PURPOSE EDITION' AS titulo, 'Inspirada en la fe, el propósito y la elegancia moderna. Diseñada para destacar con distinción.' AS subtitulo, 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1600&auto=format&fit=crop&q=80' AS imagenUrl, '/catalog' AS linkUrl, 'Ver colección' AS botonTexto, 1 AS orden
    UNION ALL
    SELECT 'NUEVA TEMPORADA', 'CAMISERÍA EN LINO ITALIANO', 'Frescura, ligereza y confección artesanal peruana en cortes Slim y Cuello Nerú.', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1600&auto=format&fit=crop&q=80', '/catalog', 'Explorar camisas', 2
    UNION ALL
    SELECT 'OFERTAS EXCLUSIVAS', 'URBAN DENIM & CASUAL', 'Pantalones chinos, drill stretch y chaquetas de alto impacto con hasta 30% de descuento.', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1600&auto=format&fit=crop&q=80', '/catalog', 'Comprar ahora', 3
) AS d
WHERE NOT EXISTS (SELECT 1 FROM `Banner`);

-- La foto original del tercer banner ya no existe en Unsplash (404)
UPDATE `Banner`
SET `imagenUrl` = 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1600&auto=format&fit=crop&q=80'
WHERE `imagenUrl` = 'https://images.unsplash.com/photo-1542272604-780c96856592?w=1600&auto=format&fit=crop&q=80';
