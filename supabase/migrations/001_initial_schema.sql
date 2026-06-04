-- Tipos enum
CREATE TYPE tipo_gasto AS ENUM (
  'fijo_automatico',
  'variable_diario',
  'suministro_promedio'
);

-- Meses
CREATE TABLE meses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mes_año DATE NOT NULL UNIQUE,
  ingreso_estimado NUMERIC(12, 2) NOT NULL DEFAULT 0,
  meta_preahorro_porcentaje NUMERIC(5, 2) NOT NULL DEFAULT 10,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Categorías por mes
CREATE TABLE categorias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mes_id UUID NOT NULL REFERENCES meses(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  tipo_gasto tipo_gasto NOT NULL,
  monto_presupuestado NUMERIC(12, 2) NOT NULL DEFAULT 0,
  monto_gastado_real NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (mes_id, nombre)
);

CREATE INDEX idx_categorias_mes_id ON categorias(mes_id);
CREATE INDEX idx_categorias_tipo ON categorias(tipo_gasto);

-- Transacciones (gastos hormiga y ajustes)
CREATE TABLE transacciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  categoria_id UUID NOT NULL REFERENCES categorias(id) ON DELETE CASCADE,
  titulo TEXT NOT NULL,
  monto NUMERIC(12, 2) NOT NULL,
  fecha TIMESTAMPTZ NOT NULL DEFAULT now(),
  es_ajuste_factura BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_transacciones_categoria ON transacciones(categoria_id);
CREATE INDEX idx_transacciones_fecha ON transacciones(fecha);

-- Huchas / proyectos de ahorro
CREATE TABLE huchas_proyectos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  monto_objetivo NUMERIC(12, 2) NOT NULL DEFAULT 0,
  monto_acumulado NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS básico (ajustar políticas según auth)
ALTER TABLE meses ENABLE ROW LEVEL SECURITY;
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE transacciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE huchas_proyectos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_meses" ON meses FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_categorias" ON categorias FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_transacciones" ON transacciones FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_huchas" ON huchas_proyectos FOR ALL USING (true) WITH CHECK (true);
