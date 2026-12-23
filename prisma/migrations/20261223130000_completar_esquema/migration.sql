-- Completa las tablas y columnas que estaban en schema.prisma pero en ninguna
-- migración. Solo crea lo que falte: en una base que ya las tenga no cambia nada.
-- (MySQL no admite ADD COLUMN IF NOT EXISTS, por eso se consulta information_schema.)

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'usuario' AND COLUMN_NAME = 'foto') = 0,
    'ALTER TABLE `Usuario` ADD COLUMN `foto` LONGTEXT NULL',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'cliente' AND COLUMN_NAME = 'foto') = 0,
    'ALTER TABLE `Cliente` ADD COLUMN `foto` LONGTEXT NULL',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'producto' AND COLUMN_NAME = 'modelo') = 0,
    'ALTER TABLE `Producto` ADD COLUMN `modelo` VARCHAR(191) NULL',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'producto' AND COLUMN_NAME = 'entalle') = 0,
    'ALTER TABLE `Producto` ADD COLUMN `entalle` VARCHAR(191) NULL',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'producto' AND COLUMN_NAME = 'composicion') = 0,
    'ALTER TABLE `Producto` ADD COLUMN `composicion` VARCHAR(191) NULL',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'producto' AND COLUMN_NAME = 'hechoEn') = 0,
    'ALTER TABLE `Producto` ADD COLUMN `hechoEn` VARCHAR(191) NULL DEFAULT ''PERÚ''',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'producto' AND COLUMN_NAME = 'cuidado') = 0,
    'ALTER TABLE `Producto` ADD COLUMN `cuidado` TEXT NULL',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = IF(
    (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'producto' AND COLUMN_NAME = 'videoUrl') = 0,
    'ALTER TABLE `Producto` ADD COLUMN `videoUrl` VARCHAR(191) NULL',
    'DO 0');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

CREATE TABLE IF NOT EXISTS `Favorito` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `clienteId` INTEGER NOT NULL,
    `productoId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Favorito_clienteId_idx`(`clienteId`),
    INDEX `Favorito_productoId_idx`(`productoId`),
    UNIQUE INDEX `Favorito_clienteId_productoId_key`(`clienteId`, `productoId`),
    PRIMARY KEY (`id`),
    CONSTRAINT `Favorito_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Cliente`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `Favorito_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `Producto`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Resena` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productoId` INTEGER NOT NULL,
    `clienteId` INTEGER NOT NULL,
    `calificacion` INTEGER NOT NULL,
    `comentario` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Resena_productoId_idx`(`productoId`),
    INDEX `Resena_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`),
    CONSTRAINT `Resena_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `Producto`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `Resena_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Cliente`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Notificacion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `clienteId` INTEGER NULL,
    `usuarioId` INTEGER NULL,
    `titulo` VARCHAR(191) NOT NULL,
    `mensaje` TEXT NOT NULL,
    `tipo` VARCHAR(191) NOT NULL DEFAULT 'INFO',
    `leida` BOOLEAN NOT NULL DEFAULT false,
    `enlace` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Notificacion_clienteId_idx`(`clienteId`),
    INDEX `Notificacion_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`),
    CONSTRAINT `Notificacion_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Cliente`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `Notificacion_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `Usuario`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
