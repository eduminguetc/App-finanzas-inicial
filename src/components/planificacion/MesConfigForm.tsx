import { useEffect, useState } from 'react'
import type { Mes } from '../../types/database'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

interface MesConfigFormProps {
  mes: Mes | null
  onGuardar: (data: {
    ingreso_estimado: number
    meta_preahorro_porcentaje: number
  }) => Promise<void>
  onAbrirMes: (data: {
    ingreso_estimado: number
    meta_preahorro_porcentaje: number
  }) => Promise<void>
}

export function MesConfigForm({
  mes,
  onGuardar,
  onAbrirMes,
}: MesConfigFormProps) {
  const [ingresos, setIngresos] = useState('')
  const [preahorro, setPreahorro] = useState('10')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (mes) {
      setIngresos(String(mes.ingreso_estimado || ''))
      setPreahorro(String(mes.meta_preahorro_porcentaje || 10))
    }
  }, [mes])

  const submit = async (abrir: boolean) => {
    const ing = parseFloat(ingresos.replace(',', '.'))
    const pct = parseFloat(preahorro.replace(',', '.'))
    if (Number.isNaN(ing) || Number.isNaN(pct)) return
    setSaving(true)
    try {
      const data = {
        ingreso_estimado: ing,
        meta_preahorro_porcentaje: pct,
      }
      if (abrir) await onAbrirMes(data)
      else await onGuardar(data)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <h2 className="mb-1 font-semibold text-slate-900">Configurar el mes</h2>
      <p className="mb-4 text-sm text-slate-600">
        Define ingresos y meta de pre-ahorro. Al abrir un mes nuevo se clonan las
        categorías del mes anterior y los fijos se marcan como pagados.
      </p>
      <div className="space-y-3">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">
            Ingresos del mes (€)
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={ingresos}
            onChange={(e) => setIngresos(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">
            Pre-ahorro (%)
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={preahorro}
            onChange={(e) => setPreahorro(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
          />
        </label>
        <div className="flex flex-col gap-2 pt-2">
          <Button
            fullWidth
            disabled={saving}
            onClick={() => void submit(false)}
          >
            Guardar cambios
          </Button>
          <Button
            fullWidth
            variant="secondary"
            disabled={saving}
            onClick={() => void submit(true)}
          >
            Aplicar regla Día 1 (clonar mes)
          </Button>
        </div>
      </div>
    </Card>
  )
}
