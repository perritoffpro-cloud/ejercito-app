-- =============================================================================
-- SISTEMA INTEGRAL : CENTRO DE MANDO Y CONTROL OPERATIVO · EJÉRCITO DEL PERÚ
-- BASE DE DATOS    : ejercito_bd (Relacional Enterprise Normalizada en 3FN)
-- MOTOR            : MySQL 8.0+ / MariaDB 10.4+ (InnoDB Engine)
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = 'STRICT_TRANS_TABLES,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------------------------------
-- 1. ESTRUCTURA Y COTEJAMIENTO DEL ESQUEMA
-- -----------------------------------------------------------------------------
DROP DATABASE IF EXISTS ejercito_bd;
CREATE DATABASE ejercito_bd 
  CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;

USE ejercito_bd;

-- =============================================================================
-- 2. DDL: TABLAS MAESTRAS, OPERATIVAS Y LOGÍSTICAS
-- =============================================================================

-- -----------------------------------------------------------------------------
-- TABLA 1: usuarios (Control de Acceso Seguro, DNI ÚNICO y Hash Bcrypt)
-- -----------------------------------------------------------------------------
CREATE TABLE usuarios (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  dni          CHAR(8) NOT NULL,
  nombre       VARCHAR(80) NOT NULL,
  email        VARCHAR(100) NOT NULL,
  password     VARCHAR(255) NOT NULL,
  rol          ENUM('SuperAdmin', 'Comandante', 'Oficial Operador') NOT NULL DEFAULT 'Oficial Operador',
  estado       ENUM('Activo', 'Inactivo', 'Suspendido') NOT NULL DEFAULT 'Activo',
  ultimo_login DATETIME NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_dni (dni),
  UNIQUE KEY uq_usuarios_email (email),
  CONSTRAINT chk_usuarios_dni CHECK (dni REGEXP '^[0-9]{8}$')
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 2: rangos (Escalafón Jerárquico Militar Oficial del Ejército del Perú)
-- -----------------------------------------------------------------------------
CREATE TABLE rangos (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(40) NOT NULL,
  orden       TINYINT UNSIGNED NOT NULL,
  categoria   ENUM('Tropa', 'Suboficial', 'Oficial', 'Oficial Superior', 'General') NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_rangos_nombre (nombre),
  UNIQUE KEY uq_rangos_orden (orden)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 2: unidades (División Territorial, Brigadas, Regimientos y Batallones)
-- -----------------------------------------------------------------------------
CREATE TABLE unidades (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  codigo          VARCHAR(20) NOT NULL,
  nombre          VARCHAR(100) NOT NULL,
  tipo            ENUM('División', 'Brigada', 'Regimiento', 'Batallón', 'Compañía', 'Escuela Militar') NOT NULL,
  region_militar  ENUM('I División (Norte)', 'II División (Centro)', 'III División (Sur)', 'IV División (VRAEM)', 'V División (Oriente)') NOT NULL,
  cuartel_base    VARCHAR(120) NOT NULL,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_unidades_codigo (codigo),
  UNIQUE KEY uq_unidades_nombre (nombre)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 3: cadetes (Efectivos Militares en Servicio Activo - DNI ÚNICO)
-- -----------------------------------------------------------------------------
CREATE TABLE cadetes (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombres       VARCHAR(60) NOT NULL,
  apellidos     VARCHAR(80) NOT NULL,
  dni           CHAR(8) NOT NULL,
  rango_id      INT UNSIGNED NOT NULL,
  unidad_id     INT UNSIGNED NULL,
  unidad        VARCHAR(80) NULL DEFAULT 'Centro de Instrucción Militar',
  nivel         ENUM('Nuevo', 'Avanzado') NOT NULL DEFAULT 'Nuevo',
  fisico        TINYINT UNSIGNED NOT NULL DEFAULT 0,
  tactico       TINYINT UNSIGNED NOT NULL DEFAULT 0,
  disciplina    TINYINT UNSIGNED NOT NULL DEFAULT 0,
  fecha_ingreso DATE NOT NULL DEFAULT (CURRENT_DATE),
  imagen        VARCHAR(255) NULL,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_cadetes_dni (dni),
  KEY idx_cadetes_rango (rango_id),
  KEY idx_cadetes_unidad (unidad_id),
  KEY idx_cadetes_nivel (nivel),
  KEY idx_cadetes_apellidos (apellidos, nombres),

  CONSTRAINT fk_cadetes_rango FOREIGN KEY (rango_id) 
    REFERENCES rangos (id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_cadetes_unidad FOREIGN KEY (unidad_id) 
    REFERENCES unidades (id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT chk_cadetes_dni CHECK (dni REGEXP '^[0-9]{8}$'),
  CONSTRAINT chk_cadetes_fisico CHECK (fisico BETWEEN 0 AND 100),
  CONSTRAINT chk_cadetes_tactico CHECK (tactico BETWEEN 0 AND 100),
  CONSTRAINT chk_cadetes_disciplina CHECK (disciplina BETWEEN 0 AND 100)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 4: historial_medico (Sanidad Militar y Ficha Biocientífica)
-- -----------------------------------------------------------------------------
CREATE TABLE historial_medico (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cadete_id           INT UNSIGNED NOT NULL,
  grupo_sanguineo     ENUM('O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-') NOT NULL,
  alergias            VARCHAR(150) NULL DEFAULT 'Ninguna reportada',
  peso_kg             DECIMAL(5,1) UNSIGNED NOT NULL,
  talla_cm            SMALLINT UNSIGNED NOT NULL,
  aptitud_psicofisica ENUM('Apto Militar A-1', 'Apto con Observación', 'No Apto Temporal') NOT NULL DEFAULT 'Apto Militar A-1',
  fecha_ultimo_examen DATE NOT NULL,
  observaciones       TEXT NULL,
  created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_medico_cadete (cadete_id),
  CONSTRAINT fk_medico_cadete FOREIGN KEY (cadete_id) 
    REFERENCES cadetes (id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT chk_medico_peso CHECK (peso_kg BETWEEN 40.0 AND 160.0),
  CONSTRAINT chk_medico_talla CHECK (talla_cm BETWEEN 130 AND 225)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 5: armamento (Parque de Armas, Arsenales y Material de Guerra)
-- -----------------------------------------------------------------------------
CREATE TABLE armamento (
  id                INT UNSIGNED NOT NULL AUTO_INCREMENT,
  numero_serie      VARCHAR(50) NOT NULL,
  tipo              ENUM('Fusil de Asalto', 'Pistola', 'Ametralladora', 'Subfusil', 'Francotirador') NOT NULL,
  modelo            VARCHAR(60) NOT NULL,
  calibre           VARCHAR(20) NOT NULL,
  estado_operativo  ENUM('Operativo en Armería', 'Asignado en Servicio', 'En Mantenimiento', 'Inoperativo') NOT NULL DEFAULT 'Operativo en Armería',
  ubicacion_almacen VARCHAR(80) NOT NULL DEFAULT 'Armería Central de Batallón',
  created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_armamento_serie (numero_serie),
  KEY idx_armamento_tipo_estado (tipo, estado_operativo)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 6: asignacion_armamento (Control de Entrega y Portación Militar)
-- -----------------------------------------------------------------------------
CREATE TABLE asignacion_armamento (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cadete_id          INT UNSIGNED NOT NULL,
  armamento_id       INT UNSIGNED NOT NULL,
  fecha_entrega      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_devolucion   DATETIME NULL,
  municion_tiros     SMALLINT UNSIGNED NOT NULL DEFAULT 30,
  estado_entrega     ENUM('En Portación Activa', 'Devuelto Conforme', 'Observado') NOT NULL DEFAULT 'En Portación Activa',
  mision_asignada    VARCHAR(120) NOT NULL DEFAULT 'Servicio de Guardia y Patrullaje',
  observaciones      VARCHAR(255) NULL,

  PRIMARY KEY (id),
  KEY idx_asignacion_cadete (cadete_id),
  KEY idx_asignacion_armamento (armamento_id),
  KEY idx_asignacion_estado (estado_entrega),

  CONSTRAINT fk_asignacion_cadete FOREIGN KEY (cadete_id) 
    REFERENCES cadetes (id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_asignacion_armamento FOREIGN KEY (armamento_id) 
    REFERENCES armamento (id) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 7: rutinas (Plan de Instrucción, Doctrina y Entrenamiento Táctico)
-- -----------------------------------------------------------------------------
CREATE TABLE rutinas (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  titulo       VARCHAR(80) NOT NULL,
  tipo         ENUM('Entrenamiento físico', 'Instrucción de combate', 'Supervivencia') NOT NULL,
  frecuencia   ENUM('Diaria', 'Semanal') NOT NULL DEFAULT 'Diaria',
  dia_semana   ENUM('Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo') NULL,
  hora         TIME NOT NULL,
  duracion_min SMALLINT UNSIGNED NOT NULL DEFAULT 60,
  rango_id     INT UNSIGNED NULL,
  nivel        ENUM('Todos', 'Nuevo', 'Avanzado') NOT NULL DEFAULT 'Todos',
  descripcion  TEXT NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_rutinas_rango (rango_id),
  KEY idx_rutinas_filtro (tipo, nivel),
  KEY idx_rutinas_cronograma (frecuencia, dia_semana, hora),

  CONSTRAINT fk_rutinas_rango FOREIGN KEY (rango_id) 
    REFERENCES rangos (id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT chk_rutinas_duracion CHECK (duracion_min BETWEEN 10 AND 720)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 8: asistencia_rutinas (Registro Diario de Instrucción y Calificaciones)
-- -----------------------------------------------------------------------------
CREATE TABLE asistencia_rutinas (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cadete_id      INT UNSIGNED NOT NULL,
  rutina_id      INT UNSIGNED NOT NULL,
  fecha          DATE NOT NULL,
  asistio        BOOLEAN NOT NULL DEFAULT TRUE,
  nota_obtenida  TINYINT UNSIGNED NOT NULL DEFAULT 0,
  observaciones  VARCHAR(150) NULL,

  PRIMARY KEY (id),
  UNIQUE KEY uq_asistencia_diaria (cadete_id, rutina_id, fecha),
  KEY idx_asistencia_cadete (cadete_id),
  KEY idx_asistencia_rutina (rutina_id),

  CONSTRAINT fk_asistencia_cadete FOREIGN KEY (cadete_id) 
    REFERENCES cadetes (id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_asistencia_rutina FOREIGN KEY (rutina_id) 
    REFERENCES rutinas (id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT chk_asistencia_nota CHECK (nota_obtenida BETWEEN 0 AND 100)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 9: guardias_servicios (Rol de Guardia, Cuartel y Seguridad Perimétrica)
-- -----------------------------------------------------------------------------
CREATE TABLE guardias_servicios (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cadete_id       INT UNSIGNED NOT NULL,
  puesto          ENUM('Prevención Principal', 'Garita Torreón Norte', 'Garita Torreón Sur', 'Polvorín Central', 'Patrulla Perimétrica', 'Armería de Batallón') NOT NULL,
  fecha_servicio  DATE NOT NULL,
  turno           ENUM('00:00 - 04:00', '04:00 - 08:00', '08:00 - 12:00', '12:00 - 16:00', '16:00 - 20:00', '20:00 - 24:00') NOT NULL,
  estado          ENUM('Programado', 'Cumplido con Relevo', 'Falta con Sanción') NOT NULL DEFAULT 'Programado',
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_guardias_cadete (cadete_id),
  KEY idx_guardias_fecha_turno (fecha_servicio, turno),

  CONSTRAINT fk_guardias_cadete FOREIGN KEY (cadete_id) 
    REFERENCES cadetes (id) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 10: ascensos_meritos (Legajo de Ascensos de Grado Militar y Condecoraciones)
-- -----------------------------------------------------------------------------
CREATE TABLE ascensos_meritos (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cadete_id          INT UNSIGNED NOT NULL,
  rango_anterior_id  INT UNSIGNED NOT NULL,
  rango_nuevo_id     INT UNSIGNED NOT NULL,
  resolucion_oficial VARCHAR(60) NOT NULL,
  fecha_ascenso      DATE NOT NULL,
  motivo             VARCHAR(120) NOT NULL DEFAULT 'Por Antigüedad y Mérito Táctico Sobresaliente',

  PRIMARY KEY (id),
  KEY idx_ascensos_cadete (cadete_id),

  CONSTRAINT fk_ascensos_cadete FOREIGN KEY (cadete_id) 
    REFERENCES cadetes (id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ascensos_rango_ant FOREIGN KEY (rango_anterior_id) 
    REFERENCES rangos (id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_ascensos_rango_nue FOREIGN KEY (rango_nuevo_id) 
    REFERENCES rangos (id) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 11: sanciones_disciplinarias (Régimen Disciplinario y Tribunal de Honor)
-- -----------------------------------------------------------------------------
CREATE TABLE sanciones_disciplinarias (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cadete_id          INT UNSIGNED NOT NULL,
  tipo_falta         ENUM('Leve', 'Grave', 'Muy Grave') NOT NULL,
  descripcion_falta  TEXT NOT NULL,
  dias_arresto       TINYINT UNSIGNED NOT NULL DEFAULT 0,
  fecha_sancion      DATE NOT NULL,
  estado             ENUM('Cumplida', 'En Cumplimiento', 'Apelada') NOT NULL DEFAULT 'En Cumplimiento',

  PRIMARY KEY (id),
  KEY idx_sanciones_cadete (cadete_id),

  CONSTRAINT fk_sanciones_cadete FOREIGN KEY (cadete_id) 
    REFERENCES cadetes (id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT chk_sanciones_dias CHECK (dias_arresto BETWEEN 0 AND 30)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 12: eventos (Maniobras Operativas, Ceremonias Castrenses y Simulacros)
-- -----------------------------------------------------------------------------
CREATE TABLE eventos (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  titulo      VARCHAR(100) NOT NULL,
  tipo        ENUM('Ceremonia', 'Maniobra', 'Simulacro', 'Fecha clave') NOT NULL,
  fecha       DATE NOT NULL,
  hora        TIME NULL,
  lugar       VARCHAR(100) NULL,
  descripcion TEXT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_eventos_fecha_hora (fecha, hora),
  KEY idx_eventos_tipo (tipo)
) ENGINE=InnoDB;

-- -----------------------------------------------------------------------------
-- TABLA 13: inscripciones (Admisión, Postulantes y Triaje Biocientífico - DNI ÚNICO)
-- -----------------------------------------------------------------------------
CREATE TABLE inscripciones (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombres          VARCHAR(60) NOT NULL,
  apellidos        VARCHAR(80) NOT NULL,
  dni              CHAR(8) NOT NULL,
  fecha_nacimiento DATE NOT NULL,
  telefono         VARCHAR(15) NULL,
  direccion        VARCHAR(120) NULL,
  talla_cm         SMALLINT UNSIGNED NULL,
  peso_kg          DECIMAL(5,1) UNSIGNED NULL,
  eval_medica      ENUM('Pendiente', 'Apto', 'Apto con observaciones', 'No apto') NOT NULL DEFAULT 'Pendiente',
  eval_fisica      TINYINT UNSIGNED NOT NULL DEFAULT 0,
  estado           ENUM('Pendiente', 'Aprobado', 'Rechazado') NOT NULL DEFAULT 'Pendiente',
  cadete_id        INT UNSIGNED NULL,
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_inscripciones_dni (dni),
  UNIQUE KEY uq_inscripciones_cadete (cadete_id),
  KEY idx_inscripciones_estado (estado),
  KEY idx_inscripciones_triaje (eval_medica, eval_fisica),

  CONSTRAINT fk_inscripciones_cadete FOREIGN KEY (cadete_id) 
    REFERENCES cadetes (id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT chk_inscripciones_dni CHECK (dni REGEXP '^[0-9]{8}$'),
  CONSTRAINT chk_inscripciones_talla CHECK (talla_cm IS NULL OR talla_cm BETWEEN 120 AND 230),
  CONSTRAINT chk_inscripciones_peso CHECK (peso_kg IS NULL OR peso_kg BETWEEN 35.0 AND 200.0),
  CONSTRAINT chk_inscripciones_eval_fisica CHECK (eval_fisica BETWEEN 0 AND 100)
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- 3. VISTAS SQL (BUSINESS INTELLIGENCE, CONTROL Y REPORTES DE COMANDO)
-- =============================================================================

-- Vista 1: Escalafón Completo de Efectivos con Unidad y Promedio
CREATE OR REPLACE VIEW vw_cadetes_escalafon AS
SELECT 
  c.id,
  c.dni,
  CONCAT(c.apellidos, ', ', c.nombres) AS efectivo_militar,
  r.nombre AS grado_militar,
  r.categoria,
  r.orden AS orden_jerarquico,
  u.codigo AS codigo_unidad,
  COALESCE(u.nombre, c.unidad) AS unidad_militar,
  u.region_militar,
  c.nivel,
  c.fisico,
  c.tactico,
  c.disciplina,
  ROUND((c.fisico + c.tactico + c.disciplina) / 3.0, 1) AS promedio_general,
  CASE 
    WHEN ROUND((c.fisico + c.tactico + c.disciplina) / 3.0, 1) >= 85 THEN 'Sobresaliente / Apto Ascenso'
    WHEN ROUND((c.fisico + c.tactico + c.disciplina) / 3.0, 1) >= 70 THEN 'Regular / En Formación'
    ELSE 'Refuerzo Urgente Requerido'
  END AS condicion_operativa,
  c.fecha_ingreso
FROM cadetes c
INNER JOIN rangos r ON r.id = c.rango_id
LEFT JOIN unidades u ON u.id = c.unidad_id;

-- Vista 2: Armamento Activo en Portación y Control de Municiones
CREATE OR REPLACE VIEW vw_control_armamento_activo AS
SELECT 
  a.id AS armamento_id,
  a.numero_serie,
  a.tipo AS tipo_arma,
  a.modelo,
  a.calibre,
  c.dni AS dni_efectivo,
  CONCAT(c.apellidos, ', ', c.nombres) AS asignado_a,
  r.nombre AS grado_efectivo,
  aa.fecha_entrega,
  aa.municion_tiros,
  aa.mision_asignada,
  aa.estado_entrega
FROM asignacion_armamento aa
INNER JOIN armamento a ON a.id = aa.armamento_id
INNER JOIN cadetes c ON c.id = aa.cadete_id
INNER JOIN rangos r ON r.id = c.rango_id
WHERE aa.estado_entrega = 'En Portación Activa';

-- Vista 3: Rol Diario de Servicios de Guardia y Cuartel
CREATE OR REPLACE VIEW vw_rol_guardias_servicio AS
SELECT 
  g.id,
  g.fecha_servicio,
  g.turno,
  g.puesto,
  c.dni,
  CONCAT(c.apellidos, ', ', c.nombres) AS efectivo_de_guardia,
  r.nombre AS grado_militar,
  g.estado AS estado_guardia
FROM guardias_servicios g
INNER JOIN cadetes c ON c.id = g.cadete_id
INNER JOIN rangos r ON r.id = c.rango_id;

-- Vista 4: Tablero Analítico y KPI del Comando General
CREATE OR REPLACE VIEW vw_estadisticas_mando AS
SELECT
  (SELECT COUNT(*) FROM cadetes) AS total_efectivos,
  (SELECT COUNT(*) FROM cadetes WHERE nivel = 'Nuevo') AS efectivos_nuevos,
  (SELECT COUNT(*) FROM cadetes WHERE nivel = 'Avanzado') AS efectivos_avanzados,
  (SELECT COUNT(*) FROM armamento WHERE estado_operativo = 'Operativo en Armería') AS armas_en_polvorin,
  (SELECT COUNT(*) FROM armamento WHERE estado_operativo = 'Asignado en Servicio') AS armas_en_patrullaje,
  (SELECT COUNT(*) FROM inscripciones WHERE estado = 'Pendiente') AS postulantes_en_evaluacion,
  (SELECT ROUND(AVG(fisico), 1) FROM cadetes) AS promedio_fisico_global,
  (SELECT ROUND(AVG(tactico), 1) FROM cadetes) AS promedio_tactico_global,
  (SELECT ROUND(AVG(disciplina), 1) FROM cadetes) AS promedio_disciplina_global;

-- =============================================================================
-- 4. CARGA DE DATOS INICIALES (SEEDS NORMALIZADOS REALISTAS)
-- =============================================================================

-- 0. Usuarios Autorizados con Hash Seguro Bcrypt y DNI Único (Password: admin1234)
INSERT INTO usuarios (id, dni, nombre, email, password, rol, estado) VALUES
(1, '72145830', 'Comandante Gral. E.P. Carlos Valdivia', 'admin@ejercito.mil.pe', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'SuperAdmin', 'Activo'),
(2, '46120987', 'Mayor E.P. Rosa María Vargas',          'oficial@ejercito.mil.pe', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Comandante', 'Activo');

-- 1. Escalafón Militar Oficial del Ejército del Perú
INSERT INTO rangos (id, nombre, orden, categoria) VALUES
(1,  'Soldado',           1,  'Tropa'),
(2,  'Cabo',              2,  'Tropa'),
(3,  'Sargento Segundo',  3,  'Suboficial'),
(4,  'Sargento Primero',  4,  'Suboficial'),
(5,  'Suboficial',        5,  'Suboficial'),
(6,  'Alférez',           6,  'Oficial'),
(7,  'Teniente',          7,  'Oficial'),
(8,  'Capitán',           8,  'Oficial'),
(9,  'Mayor',             9,  'Oficial Superior'),
(10, 'Comandante',        10, 'Oficial Superior'),
(11, 'Coronel',           11, 'Oficial Superior'),
(12, 'General',           12, 'General');

-- 2. Unidades y Brigadas Operativas
INSERT INTO unidades (id, codigo, nombre, tipo, region_militar, cuartel_base) VALUES
(1, 'EMCH-01',    'Escuela Militar de Chorrillos Coronel Francisco Bolognesi', 'Escuela Militar', 'II División (Centro)', 'Chorrillos, Lima'),
(2, 'BRIG-31',    '31ª Brigada de Infantería',                               'Brigada',         'II División (Centro)', 'Cuartel 9 de Diciembre, Huancayo'),
(3, 'BAT-INST-06','Batallón de Instrucción Militar N.º 6',                   'Batallón',        'II División (Centro)', 'Cuartel Yanag, Huánuco'),
(4, 'REG-INF-05', 'Regimiento de Infantería Motorizada N.º 5',               'Regimiento',      'III División (Sur)',   'Fuerte Bolognesi, Arequipa'),
(5, 'COE-01',     '1ª Brigada de Fuerzas Especiales (Comandos)',              'Brigada',         'II División (Centro)', 'Base Las Palmas, Surco'),
(6, 'DIV-IV',     'Comando Especial VRAEM',                                  'División',        'IV División (VRAEM)',  'Pichari, Cusco');

-- 3. Efectivos Militares Activos (DNI ÚNICO)
INSERT INTO cadetes (id, nombres, apellidos, dni, rango_id, unidad_id, unidad, nivel, fisico, tactico, disciplina, fecha_ingreso) VALUES
(1, 'Luis Alberto',   'Quispe Huamán',  '72145830', 1, 3, 'Batallón de Instrucción Militar N.º 6',       'Nuevo',    62, 48, 70, '2026-08-03'),
(2, 'Marco Antonio',  'Rojas Vela',     '73301298', 1, 3, 'Batallón de Instrucción Militar N.º 6',       'Nuevo',    71, 55, 66, '2026-08-03'),
(3, 'Diego Armando',  'Salazar Cruz',   '70988412', 2, 2, '31ª Brigada de Infantería',                   'Nuevo',    78, 64, 82, '2026-03-15'),
(4, 'Jhon Edwin',     'Tello Paredes',  '71456723', 2, 2, '31ª Brigada de Infantería',                   'Avanzado', 84, 77, 88, '2025-02-10'),
(5, 'Carlos Eduardo', 'Mendoza Ríos',   '45672301', 3, 4, 'Regimiento de Infantería Motorizada N.º 5',   'Avanzado', 88, 81, 90, '2023-06-21'),
(6, 'Rosa María',     'Vargas Lozano',  '46120987', 6, 1, 'Escuela Militar de Chorrillos',               'Avanzado', 82, 90, 94, '2022-01-12'),
(7, 'Pedro Pablo',    'Castillo Ayala', '41230876', 7, 1, 'Escuela Militar de Chorrillos',               'Avanzado', 86, 92, 91, '2020-09-01'),
(8, 'Ana Lucía',      'Ferrer Ugarte',  '40876512', 8, 5, '1ª Brigada de Fuerzas Especiales (Comandos)',  'Avanzado', 90, 95, 97, '2017-04-18');

-- 4. Ficha Médica y Sanidad Militar
INSERT INTO historial_medico (cadete_id, grupo_sanguineo, alergias, peso_kg, talla_cm, aptitud_psicofisica, fecha_ultimo_examen, observaciones) VALUES
(1, 'O+', 'Ninguna',                68.0, 172, 'Apto Militar A-1', '2026-08-05', 'Excelente capacidad pulmonar.'),
(2, 'O+', 'Polvo y polen estacional',71.5, 174, 'Apto con Observación', '2026-08-05', 'Controlar antihistamínico en campaña.'),
(3, 'A+', 'Ninguna',                74.0, 177, 'Apto Militar A-1', '2026-03-20', 'Rendimiento cardiovascular óptimo.'),
(4, 'B+', 'Penicilina',             76.5, 179, 'Apto Militar A-1', '2026-02-15', 'Alergia registrada en brazalete.'),
(5, 'O+', 'Ninguna',                80.0, 181, 'Apto Militar A-1', '2026-06-25', 'Condición física de combate destacada.'),
(6, 'A-', 'Ninguna',                62.0, 168, 'Apto Militar A-1', '2026-01-15', 'Capacidad psicofísica sobresaliente.'),
(7, 'O+', 'Ninguna',                79.0, 180, 'Apto Militar A-1', '2026-09-05', 'Liderazgo y aptitud de oficial en regla.'),
(8, 'AB+','Ninguna',                64.0, 170, 'Apto Militar A-1', '2026-04-20', 'Calificación física sobresaliente en comandos.');

-- 5. Parque de Armamento Oficial
INSERT INTO armamento (id, numero_serie, tipo, modelo, calibre, estado_operativo, ubicacion_almacen) VALUES
(1, 'FAL-762-08912',   'Fusil de Asalto', 'FN FAL 50-00',       '7.62 x 51 mm NATO', 'Asignado en Servicio',  'Armería de Batallón Yanag'),
(2, 'FAL-762-08913',   'Fusil de Asalto', 'FN FAL 50-00',       '7.62 x 51 mm NATO', 'Asignado en Servicio',  'Armería de Batallón Yanag'),
(3, 'SCAR-556-01429',  'Fusil de Asalto', 'FN SCAR-L Standard', '5.56 x 45 mm NATO', 'Asignado en Servicio',  'Armería 31ª Brigada'),
(4, 'SCAR-556-01430',  'Fusil de Asalto', 'FN SCAR-L Standard', '5.56 x 45 mm NATO', 'Operativo en Armería',  'Armería 31ª Brigada'),
(5, 'GALIL-556-07110', 'Fusil de Asalto', 'IWI Galil ACE 22',   '5.56 x 45 mm NATO', 'Operativo en Armería',  'Polvorín Central Huánuco'),
(6, 'BROW-9MM-45812',  'Pistola',         'Browning BDA',        '9 x 19 mm Parabellum','Asignado en Servicio','Armería Oficiales Chorrillos'),
(7, 'MAG-762-00341',   'Ametralladora',   'FN MAG 58',          '7.62 x 51 mm NATO', 'Operativo en Armería',  'Armería Pesada Regimiento 5'),
(8, 'BAR-308-00918',   'Francotirador',   'Accuracy AW-308',     '7.62 x 51 mm NATO', 'Asignado en Servicio',  'Bóveda Especial Fuerzas Especiales');

-- 6. Asignaciones de Armamento en Activo
INSERT INTO asignacion_armamento (cadete_id, armamento_id, fecha_entrega, municion_tiros, estado_entrega, mision_asignada) VALUES
(1, 1, '2026-11-20 07:00:00', 30, 'En Portación Activa', 'Patrullaje perimétrico e instrucción'),
(2, 2, '2026-11-20 07:00:00', 30, 'En Portación Activa', 'Patrullaje perimétrico e instrucción'),
(3, 3, '2026-11-18 06:30:00', 60, 'En Portación Activa', 'Instrucción táctica de montaña'),
(6, 6, '2026-11-15 08:00:00', 30, 'En Portación Activa', 'Servicio de Guardia de Prevención'),
(8, 8, '2026-11-10 05:00:00', 40, 'En Portación Activa', 'Entrenamiento de precisión y tirador escogido');

-- 7. Rutinas de Instrucción Militar
INSERT INTO rutinas (id, titulo, tipo, frecuencia, dia_semana, hora, duracion_min, rango_id, nivel, descripcion) VALUES
(1, 'Diana y acondicionamiento',      'Entrenamiento físico',  'Diaria',  NULL,        '05:30:00', 90,  NULL, 'Todos',    'Trote de 5 km, flexiones, abdominales y barras.'),
(2, 'Pista de obstáculos militares',  'Entrenamiento físico',  'Semanal', 'Miércoles', '07:00:00', 120, 1,    'Nuevo',    'Circuito con muro de asalto, cuerda y túnel.'),
(3, 'Orden cerrado y manejo de fusil', 'Instrucción de combate','Diaria',  NULL,        '09:00:00', 120, NULL, 'Nuevo',    'Formaciones marciales, tiro y desarme de armamento.'),
(4, 'Táctica de pequeñas unidades',   'Instrucción de combate','Semanal', 'Jueves',    '08:00:00', 180, 5,    'Avanzado', 'Planeamiento militar y conducción de patrullas.'),
(5, 'Supervivencia en alta montaña',  'Supervivencia',         'Semanal', 'Sábado',    '06:00:00', 240, NULL, 'Avanzado', 'Orientación táctica con brújula y refugios andinos.');

-- 8. Asistencias de Prueba a Rutinas
INSERT INTO asistencia_rutinas (cadete_id, rutina_id, fecha, asistio, nota_obtenida, observaciones) VALUES
(1, 1, '2026-11-21', 1, 75, 'Completó los 5 km en 24 minutos'),
(2, 1, '2026-11-21', 1, 80, 'Desempeño físico constante'),
(3, 2, '2026-11-19', 1, 88, 'Superó la pista sin penalizaciones'),
(4, 2, '2026-11-19', 1, 92, 'Tiempo destacado de circuito'),
(5, 4, '2026-11-20', 1, 95, 'Liderazgo en navegación de patrulla');

-- 9. Rol de Guardias Militares
INSERT INTO guardias_servicios (cadete_id, puesto, fecha_servicio, turno, estado) VALUES
(1, 'Garita Torreón Norte', '2026-11-22', '00:00 - 04:00', 'Cumplido con Relevo'),
(2, 'Garita Torreón Sur',   '2026-11-22', '04:00 - 08:00', 'Cumplido con Relevo'),
(3, 'Prevención Principal', '2026-11-22', '08:00 - 12:00', 'Cumplido con Relevo'),
(4, 'Polvorín Central',     '2026-11-22', '12:00 - 16:00', 'Cumplido con Relevo'),
(5, 'Patrulla Perimétrica', '2026-11-22', '16:00 - 20:00', 'Programado');

-- 10. Ascensos y Legajo de Méritos
INSERT INTO ascensos_meritos (cadete_id, rango_anterior_id, rango_nuevo_id, resolucion_oficial, fecha_ascenso, motivo) VALUES
(3, 1, 2, 'RC-COMGE-2026-A014', '2026-06-07', 'Ascenso al grado de Cabo por Mérito Distinguido'),
(4, 1, 2, 'RC-COMGE-2025-A089', '2025-06-07', 'Ascenso al grado de Cabo por Calificación Sobresaliente'),
(5, 2, 3, 'RC-COMGE-2023-B041', '2023-12-08', 'Ascenso al grado de Sargento Segundo por Antigüedad');

-- 11. Sanciones Disciplinarias
INSERT INTO sanciones_disciplinarias (cadete_id, tipo_falta, descripcion_falta, dias_arresto, fecha_sancion, estado) VALUES
(1, 'Leve', 'Demora de 10 minutos en la formación matutina de diana', 2, '2026-10-12', 'Cumplida'),
(2, 'Leve', 'Falta de pulcritud en el uniforme de parada militar',     1, '2026-09-18', 'Cumplida');

-- 12. Calendario de Efemérides y Maniobras
INSERT INTO eventos (id, titulo, tipo, fecha, hora, lugar, descripcion) VALUES
(1, 'Ceremonia General de Ascensos',     'Ceremonia',   '2026-12-08', '10:00:00', 'Patio de Honor - Chorrillos',   'Graduación de cadetes y ascenso al grado superior.'),
(2, 'Conmemoración Batalla de Ayacucho', 'Fecha clave', '2026-12-09', '09:00:00', 'Pampa de la Quinua, Ayacucho', 'Homenaje cívico patriótico a los héroes nacionales.'),
(3, 'Izamiento Dominical del Pabellón',  'Ceremonia',   '2026-11-30', '08:00:00', 'Plaza Bolognesi, Lima',          'Ceremonia castrense con banda militar.'),
(4, 'Simulacro Táctico de Intervención', 'Simulacro',   '2026-12-15', '06:00:00', 'Base Aérea Las Palmas',          'Ejercicio de despliegue rápido ante emergencias.');

-- 13. Postulantes en Admisión (DNI ÚNICO)
INSERT INTO inscripciones (id, nombres, apellidos, dni, fecha_nacimiento, telefono, direccion, talla_cm, peso_kg, eval_medica, eval_fisica, estado) VALUES
(1, 'Jorge Luis',    'Aguirre Peña',   '78451290', '2005-04-12', '987654321', 'Av. Arequipa 1234, Lima',       178, 72.5, 'Apto',      88, 'Aprobado'),
(2, 'María Elena',   'Alvarado Quispe','76543218', '2006-08-20', '912345678', 'Jr. Junín 567, Trujillo',       165, 58.0, 'Apto',      82, 'Aprobado'),
(3, 'Kevin David',   'Cóndor Flores',  '73456789', '2005-11-05', '945678123', 'Calle San Martín 890, Arequipa', 180, 75.0, 'Pendiente', 70, 'Pendiente'),
(4, 'Lucía Beatriz', 'Lara Silva',     '79123456', '2006-02-14', '978123456', 'Av. Bolognesi 432, Cusco',       168, 60.0, 'Pendiente', 75, 'Pendiente');
