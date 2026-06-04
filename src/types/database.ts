export type TipoGasto =
  | 'fijo_automatico'
  | 'variable_diario'
  | 'suministro_promedio'

export interface Mes {
  id: string
  mes_año: string
  ingreso_estimado: number
  meta_preahorro_porcentaje: number
  created_at?: string
}

export interface Categoria {
  id: string
  mes_id: string
  nombre: string
  tipo_gasto: TipoGasto
  monto_presupuestado: number
  monto_gastado_real: number
  created_at?: string
}

export interface Transaccion {
  id: string
  categoria_id: string
  titulo: string
  monto: number
  fecha: string
  es_ajuste_factura: boolean
  created_at?: string
}

export interface HuchaProyecto {
  id: string
  nombre: string
  monto_objetivo: number
  monto_acumulado: number
  created_at?: string
}

export type VistaApp = 'dia-a-dia' | 'planificacion' | 'metas'

export interface MesResumenHistorico {
  mes_año: string
  presupuestado: number
  real: number
  ingresos: number
  tasaAhorro: number
}
