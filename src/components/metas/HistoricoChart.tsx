import type { MesResumenHistorico } from '../../types/database'
import { etiquetaMes, formatEuro } from '../../utils/calculations'
import { Card } from '../ui/Card'

interface HistoricoChartProps {
  resumenes: MesResumenHistorico[]
  tasaAnual: number
}

export function HistoricoChart({ resumenes, tasaAnual }: HistoricoChartProps) {
  const max = Math.max(
    ...resumenes.flatMap((r) => [r.presupuestado, r.real]),
    1
  )

  return (
    <Card>
      <h2 className="font-semibold text-slate-900">Presupuestado vs. Real</h2>
      <p className="mt-1 text-sm text-slate-600">
        Tasa de ahorro media anual:{' '}
        <span className="font-semibold text-brand-700">
          {tasaAnual.toFixed(1)}%
        </span>
      </p>

      {resumenes.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">
          Aún no hay meses cerrados para comparar.
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {resumenes.map((r) => (
            <li key={r.mes_año}>
              <p className="mb-2 text-xs font-medium capitalize text-slate-600">
                {etiquetaMes(r.mes_año)}
              </p>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-24 text-slate-500">Presup.</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-brand-300"
                      style={{
                        width: `${(r.presupuestado / max) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="w-16 text-right text-slate-600">
                    {formatEuro(r.presupuestado)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-24 text-slate-500">Real</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        r.real > r.presupuestado
                          ? 'bg-rose-400'
                          : 'bg-brand-600'
                      }`}
                      style={{ width: `${(r.real / max) * 100}%` }}
                    />
                  </div>
                  <span className="w-16 text-right text-slate-600">
                    {formatEuro(r.real)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
