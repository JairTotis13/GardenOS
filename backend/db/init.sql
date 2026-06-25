-- GardenOS PostgreSQL Schema

CREATE TABLE usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nombre VARCHAR(255) UNIQUE NOT NULL,
    correo VARCHAR(100) UNIQUE NOT NULL,
    passwd VARCHAR(128) NOT NULL,
    dias DATE NOT NULL DEFAULT CURRENT_DATE,
    imagen VARCHAR(255)
);

CREATE TABLE plantas (
    id_planta SERIAL PRIMARY KEY,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    nombre VARCHAR(255) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    descripcion VARCHAR(510) NOT NULL,
    imagen VARCHAR(255)
);

CREATE TABLE sensores (
    id_sensor SERIAL PRIMARY KEY,
    id_lote INTEGER,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    nombre VARCHAR(128) NOT NULL,
    tipo VARCHAR(50),
    valor REAL,
    url_conexion VARCHAR(255)
);

CREATE TABLE lote (
    id_lote SERIAL PRIMARY KEY,
    id_planta INTEGER NOT NULL REFERENCES plantas(id_planta) ON DELETE CASCADE,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    id_sensor INTEGER REFERENCES sensores(id_sensor) ON DELETE SET NULL,
    nombre_lote VARCHAR(255) NOT NULL,
    fecha_inicial VARCHAR(20) NOT NULL,
    cantidad_inicial INTEGER NOT NULL,
    cantidad_actual INTEGER NOT NULL,
    estado VARCHAR(50) NOT NULL,
    humedad_optima INTEGER NOT NULL DEFAULT 60,
    temperatura_optima INTEGER NOT NULL DEFAULT 22,
    riego INTEGER DEFAULT 30,
    intervalo INTEGER DEFAULT 60
);

ALTER TABLE sensores
    ADD CONSTRAINT fk_sensores_lote FOREIGN KEY (id_lote) REFERENCES lote(id_lote) ON DELETE SET NULL;

CREATE TABLE historial (
    id_historial SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    estado VARCHAR(50),
    fecha VARCHAR(12),
    cantidad INTEGER NOT NULL
);

CREATE TABLE humedad (
    id_humedad SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha VARCHAR(12),
    hora VARCHAR(12),
    humedad REAL
);

CREATE TABLE temperatura (
    id_temperatura SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha VARCHAR(12),
    hora VARCHAR(12),
    temperatura REAL
);

CREATE TABLE riego (
    id_riego SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha DATE,
    hora TIME,
    duracion VARCHAR(12),
    cantidad_agua REAL,
    unidad VARCHAR(30),
    ph_agua REAL
);

CREATE TABLE lotes_terminados (
    id_lote_terminado SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha_final VARCHAR(12) NOT NULL,
    cantidad_final INTEGER NOT NULL,
    dias INTEGER NOT NULL,
    eficacia REAL NOT NULL
);

CREATE TABLE cambio_tierra (
    id_tierra SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha VARCHAR(12),
    textura VARCHAR(30),
    cantidad_tierra REAL
);

CREATE TABLE crecimiento (
    id_crecimiento SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha VARCHAR(12),
    medida REAL
);

CREATE TABLE iluminacion (
    id_iluminacion SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha VARCHAR(12),
    hora VARCHAR(12),
    situacion VARCHAR(30),
    iluminacion REAL
);

CREATE TABLE plagas (
    id_plaga SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    nombre_plaga VARCHAR(30),
    tratamiento VARCHAR(200),
    afectaciones VARCHAR(255),
    causas VARCHAR(255),
    peligro VARCHAR(20) NOT NULL,
    imagen_plaga VARCHAR(255)
);

CREATE TABLE poda (
    id_poda SERIAL PRIMARY KEY,
    id_lote INTEGER NOT NULL REFERENCES lote(id_lote) ON DELETE CASCADE,
    fecha VARCHAR(12)
);

CREATE INDEX idx_historic_lote ON historial(id_lote);
CREATE INDEX idx_humedad_lote ON humedad(id_lote);
CREATE INDEX idx_temperatura_lote ON temperatura(id_lote);
CREATE INDEX idx_riego_lote ON riego(id_lote);
CREATE INDEX idx_lote_usuario ON lote(id_usuario);
CREATE INDEX idx_plantas_usuario ON plantas(id_usuario);
CREATE INDEX idx_sensores_usuario ON sensores(id_usuario);
