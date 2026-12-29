-- Quita las franjas promocionales (Colección Formal, Edición Cuero y Colección
-- Casual) que creó la versión anterior del servidor en la tabla Banner, y la
-- columna "ubicacion" que las separaba del carrusel. Solo actúa donde esa columna
-- existe; en una base nueva no hace nada. Los banners del carrusel no se tocan.
SET @tiene_ubicacion := (
    SELECT COUNT(*) FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'Banner' AND COLUMN_NAME = 'ubicacion'
);

SET @sql := IF(@tiene_ubicacion > 0, 'DELETE FROM `Banner` WHERE `ubicacion` = ''FRANJA''', 'SELECT 1');
PREPARE paso FROM @sql;
EXECUTE paso;
DEALLOCATE PREPARE paso;

SET @sql := IF(@tiene_ubicacion > 0, 'ALTER TABLE `Banner` DROP COLUMN `ubicacion`', 'SELECT 1');
PREPARE paso FROM @sql;
EXECUTE paso;
DEALLOCATE PREPARE paso;
