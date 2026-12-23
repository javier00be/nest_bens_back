-- CreateTable: bloques editables del inicio (anuncios y beneficios)
CREATE TABLE `BloqueInicio` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo` ENUM('ANUNCIO', 'BENEFICIO') NOT NULL,
    `titulo` VARCHAR(120) NOT NULL,
    `descripcion` VARCHAR(200) NULL,
    `icono` VARCHAR(40) NULL,
    `orden` INTEGER NOT NULL DEFAULT 0,
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `BloqueInicio_tipo_activo_orden_idx`(`tipo`, `activo`, `orden`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Datos iniciales: los mismos textos que hoy están fijos en el inicio.
-- Desde el ERP se pueden editar, desactivar, reordenar o borrar.
INSERT INTO `BloqueInicio` (`tipo`, `titulo`, `descripcion`, `icono`, `orden`, `activo`, `updatedAt`) VALUES
    ('ANUNCIO', 'Envío gratis en pedidos mayores a S/150', NULL, NULL, 1, true, CURRENT_TIMESTAMP(3)),
    ('ANUNCIO', 'Despacho en 24 a 48 horas', NULL, NULL, 2, true, CURRENT_TIMESTAMP(3)),
    ('ANUNCIO', 'Hasta 12 cuotas sin intereses', NULL, NULL, 3, true, CURRENT_TIMESTAMP(3)),
    ('BENEFICIO', 'Envío gratis', 'En pedidos desde S/150', 'truck', 1, true, CURRENT_TIMESTAMP(3)),
    ('BENEFICIO', 'Compra segura', 'Pagos 100% protegidos', 'shield', 2, true, CURRENT_TIMESTAMP(3)),
    ('BENEFICIO', '30 días de cambios', 'Sin preguntas', 'refresh', 3, true, CURRENT_TIMESTAMP(3)),
    ('BENEFICIO', 'Soporte 24/7', 'Siempre disponibles', 'zap', 4, true, CURRENT_TIMESTAMP(3));
