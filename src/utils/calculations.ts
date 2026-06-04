import type { Categoria, Mes, Transaccion } from '../types/database'

export function toNumber(value: number | string | null | undefined): number {
  if (value == null) return 0
  return typeof value === 'number' ? value : parseFloat(String(value)) || 0
}

/** Meta de pre-ahorro en euros */
export function calcularMetaPreahorro(mes: Mes): number {
  const ingresos = toNumber(mes.ingreso_estimado)
  const pct = toNumber(mes.meta_preahorro_porcentaje)
  return (ingresos * pct) / 100
}

export function sumarPorTipo(
  categorias: Categoria[],
  tipo: Categoria['tipo_gasto']
): number {
  return categorias
    .filter((c) => c.tipo_gasto === tipo)
    .reduce((acc, c) => acc + toNumber(c.monto_gastado_real), 0)
}

export function sumarPresupuestoFijos(categorias: Categoria[]): number {
  return categorias
    .filter((c) => c.tipo_gasto === 'fijo_automatico')
    .reduce((acc, c) => acc + toNumber(c.monto_presupuestado), 0)
}

/** Suma de gasto real en categorías variables (transacciones ya reflejadas en monto_gastado_real) */
export function sumarGastosVariables(categorias: Categoria[]): number {
  return sumarPorTipo(categorias, 'variable_diario')
}

/**
 * Dinero libre para el día a día:
 * Ingresos - Meta pre-ahorro - Gastos fijos (presupuestados) - Gastos variables (reales)
 */
export function calcularDineroDisponible(
  mes: Mes,
  categorias: Categoria[]
): number {
  const ingresos = toNumber(mes.ingreso_estimado)
  const preahorro = calcularMetaPreahorro(mes)
  const fijos = sumarPresupuestoFijos(categorias)
  const variables = sumarGastosVariables(categorias)
  return ingresos - preahorro - fijos - variables
}

export function progresoCategoria(categoria: Categoria): {
  porcentaje: number
  restante: number
  gastado: number
  presupuesto: number
} {
  const presupuesto = toNumber(categoria.monto_presupuestado)
  const gastado = toNumber(categoria.monto_gastado_real)
  const porcentaje =
    presupuesto > 0 ? Math.min(100, (gastado / presupuesto) * 100) : 0
  const restante = Math.max(0, presupuesto - gastado)
  return { porcentaje, restante, gastado, presupuesto }
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 2,
  }).format(amount)
}

export function mesActualISO(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}-01`
}

export function mesAnteriorISO(fechaMes: string): string {
  const d = new Date(fechaMes)
  d.setMonth(d.getMonth() - 1)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}-01`
}

export function etiquetaMes(fechaMes: string): string {
  const d = new Date(fechaMes)
  return d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
}

export function mapRowNumbers<T extends Record<string, unknown>>(
  row: T,
  numericKeys: (keyof T)[]
): T {
  const out = { ...row }
  for (const key of numericKeys) {
    if (key in out && out[key] != null) {
      ;(out as Record<string, unknown>)[key as string] = toNumber(
        out[key] as number | string
      )
    }
  }
  return out
}
