-- Migración inicial (idempotente: se puede ejecutar más de una vez sin error)

DO $$ BEGIN
  CREATE TYPE tipo_gasto AS ENUM (
    'fijo_automatico',
    'variable_diario',
    'suministro_promedio'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS meses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mes_año DATE NOT NULL UNIQUE,
  ingreso_estimado NUMERIC(12, 2) NOT NULL DEFAULT 0,
  meta_preahorro_porcentaje NUMERIC(5, 2) NOT NULL DEFAULT 10,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categorias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mes_id UUID NOT NULL REFERENCES meses(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  tipo_gasto tipo_gasto NOT NULL,
  monto_presupuestado NUMERIC(12, 2) NOT NULL DEFAULT 0,
  monto_gastado_real NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (mes_id, nombre)
);

CREATE INDEX IF NOT EXISTS idx_categorias_mes_id ON categorias(mes_id);
CREATE INDEX IF NOT EXISTS idx_categorias_tipo ON categorias(tipo_gasto);

CREATE TABLE IF NOT EXISTS transacciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  categoria_id UUID NOT NULL REFERENCES categorias(id) ON DELETE CASCADE,
  titulo TEXT NOT NULL,
  monto NUMERIC(12, 2) NOT NULL,
  fecha TIMESTAMPTZ NOT NULL DEFAULT now(),
  es_ajuste_factura BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_transacciones_categoria ON transacciones(categoria_id);
CREATE INDEX IF NOT EXISTS idx_transacciones_fecha ON transacciones(fecha);

CREATE TABLE IF NOT EXISTS huchas_proyectos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  monto_objetivo NUMERIC(12, 2) NOT NULL DEFAULT 0,
  monto_acumulado NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE meses ENABLE ROW LEVEL SECURITY;
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE transacciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE huchas_proyectos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_all_meses" ON meses;
CREATE POLICY "allow_all_meses" ON meses FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "allow_all_categorias" ON categorias;
CREATE POLICY "allow_all_categorias" ON categorias FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "allow_all_transacciones" ON transacciones;
CREATE POLICY "allow_all_transacciones" ON transacciones FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "allow_all_huchas" ON huchas_proyectos;
CREATE POLICY "allow_all_huchas" ON huchas_proyectos FOR ALL USING (true) WITH CHECK (true);
