import type { Categoria } from '../../types/database'
import { formatEuro, progresoCategoria } from '../../utils/calculations'
import { ProgressBar } from '../ui/ProgressBar'

interface CategoriaVariableItemProps {
  categoria: Categoria
}

export function CategoriaVariableItem({ categoria }: CategoriaVariableItemProps) {
  const { porcentaje, restante, gastado, presupuesto } =
    progresoCategoria(categoria)

  return (
    <li className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-medium text-slate-800">{categoria.nombre}</span>
        <span className="text-sm text-slate-500">
          {formatEuro(gastado)} / {formatEuro(presupuesto)}
        </span>
      </div>
      <ProgressBar
        porcentaje={porcentaje}
        variant={porcentaje >= 100 ? 'danger' : porcentaje >= 85 ? 'warning' : 'default'}
      />
      <p className="text-xs text-slate-500">
        Restante:{' '}
        <span className="font-semibold text-slate-700">
          {formatEuro(restante)}
        </span>{' '}
        ({porcentaje.toFixed(0)}% consumido)
      </p>
    </li>
  )
}
