import { requireSupabase } from '../lib/supabase'
import { throwIfSupabaseError } from '../lib/supabaseErrors'
import type { MesResumenHistorico } from '../types/database'
import { toNumber } from '../utils/calculations'
import { fetchMesesCerrados } from './mesService'

export async function fetchResumenHistorico(): Promise<MesResumenHistorico[]> {
  const meses = await fetchMesesCerrados()
  const supabase = requireSupabase()
  const resumenes: MesResumenHistorico[] = []

  for (const mes of meses) {
    const { data: cats, error } = await supabase
      .from('categorias')
      .select('monto_presupuestado, monto_gastado_real')
      .eq('mes_id', mes.id)

    throwIfSupabaseError(error)

    const presupuestado = (cats ?? []).reduce(
      (a, c) => a + toNumber(c.monto_presupuestado),
      0
    )
    const real = (cats ?? []).reduce(
      (a, c) => a + toNumber(c.monto_gastado_real),
      0
    )
    const ingresos = toNumber(mes.ingreso_estimado)
    const pct = toNumber(mes.meta_preahorro_porcentaje)
    const metaAhorro = (ingresos * pct) / 100
    const tasaAhorro =
      ingresos > 0
        ? Math.max(0, ((ingresos - real - metaAhorro) / ingresos) * 100)
        : 0

    resumenes.push({
      mes_año: mes.mes_año,
      presupuestado,
      real,
      ingresos,
      tasaAhorro,
    })
  }

  return resumenes
}

export function tasaAhorroAnual(resumenes: MesResumenHistorico[]): number {
  if (resumenes.length === 0) return 0
  const suma = resumenes.reduce((a, r) => a + r.tasaAhorro, 0)
  return suma / resumenes.length
}
