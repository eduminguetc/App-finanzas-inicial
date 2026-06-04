import type { HuchaProyecto } from '../../types/database'
import { formatEuro } from '../../utils/calculations'
import { ProgressBar } from '../ui/ProgressBar'
import { Card } from '../ui/Card'

interface HuchaCardProps {
  hucha: HuchaProyecto
  onAportar?: (id: string, cantidad: number) => void
}

export function HuchaCard({ hucha, onAportar }: HuchaCardProps) {
  const objetivo = hucha.monto_objetivo || 1
  const pct = Math.min(100, (hucha.monto_acumulado / objetivo) * 100)

  return (
    <Card>
      <div className="flex justify-between gap-2">
        <h3 className="font-semibold text-slate-900">{hucha.nombre}</h3>
        <span className="text-sm text-slate-500">{pct.toFixed(0)}%</span>
      </div>
      <p className="mt-1 text-sm text-slate-600">
        {formatEuro(hucha.monto_acumulado)} de {formatEuro(hucha.monto_objetivo)}
      </p>
      <div className="mt-3">
        <ProgressBar porcentaje={pct} />
      </div>
      {onAportar && (
        <button
          type="button"
          onClick={() => {
            const raw = prompt('Cantidad a aportar (€):')
            if (!raw) return
            const n = parseFloat(raw.replace(',', '.'))
            if (!Number.isNaN(n) && n > 0) onAportar(hucha.id, n)
          }}
          className="mt-3 text-sm font-medium text-brand-600"
        >
          + Aportar
        </button>
      )}
    </Card>
  )
}
