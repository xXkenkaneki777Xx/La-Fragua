CREATE DATABASE IF NOT EXISTS la_fragua_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE la_fragua_db;

CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(40) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    categoria_id INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    stock_actual INT NOT NULL DEFAULT 0,
    stock_minimo INT NOT NULL DEFAULT 5,
    CONSTRAINT fk_productos_categoria
        FOREIGN KEY (categoria_id) REFERENCES categorias(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS movimientos_stock (
    id INT AUTO_INCREMENT PRIMARY KEY,
    producto_id INT NOT NULL,
    tipo_movimiento ENUM('ENTRADA', 'SALIDA') NOT NULL,
    cantidad INT NOT NULL,
    fecha_hora DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    observaciones VARCHAR(255) DEFAULT NULL,
    CONSTRAINT fk_movimientos_producto
        FOREIGN KEY (producto_id) REFERENCES productos(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

INSERT INTO categorias (nombre) VALUES
('Herramienta Eléctrica'),
('Tornillería Especializada'),
('Insumos de Soldadura'),
('Equipo de Protección Personal');

INSERT INTO productos (sku, nombre, categoria_id, precio_unitario, stock_actual, stock_minimo) VALUES
('FRG-1001', 'Esmeril Angular 4-1/2" 850W', 1, 1150.00, 18, 5),
('FRG-1002', 'Taladro Rotomartillo 1/2" 750W', 1, 1490.00, 4, 5),
('FRG-1003', 'Sierra Circular 7-1/4" 1400W', 1, 2380.00, 9, 4),
('FRG-2001', 'Caja Tornillo Hexagonal 3/8" x 2" (100 pzas)', 2, 260.00, 35, 10),
('FRG-2002', 'Ancla de Expansión 1/2" x 4" (50 pzas)', 2, 420.00, 3, 8),
('FRG-2003', 'Varilla Roscada 5/16" 1m (25 pzas)', 2, 310.00, 14, 6),
('FRG-3001', 'Electrodo 6013 1/8" Caja 5 kg', 3, 540.00, 22, 8),
('FRG-3002', 'Electrodo 7018 3/32" Caja 5 kg', 3, 610.00, 2, 6),
('FRG-3003', 'Disco de Corte Metal 4-1/2" (25 pzas)', 3, 295.00, 40, 12),
('FRG-4001', 'Careta Electrónica para Soldar', 4, 890.00, 7, 4),
('FRG-4002', 'Guante Carnaza Reforzado Puño Corto', 4, 145.00, 4, 10),
('FRG-4003', 'Lentes de Seguridad Mica Clara Antiempañante', 4, 85.00, 28, 10);

INSERT INTO movimientos_stock (producto_id, tipo_movimiento, cantidad, observaciones) VALUES
(1, 'ENTRADA', 18, 'Carga inicial de inventario'),
(2, 'ENTRADA', 4, 'Stock por debajo del mínimo inicial'),
(7, 'ENTRADA', 22, 'Recepción de lote de soldadura');
