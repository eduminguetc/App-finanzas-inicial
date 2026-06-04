import { formatEuro } from '../../utils/calculations'

interface DineroDisponibleCardProps {
  monto: number
  etiquetaMes: string
}

export function DineroDisponibleCard({
  monto,
  etiquetaMes,
}: DineroDisponibleCardProps) {
  const negativo = monto < 0

  return (
    <section
      className={`relative overflow-hidden rounded-3xl p-6 text-white shadow-lg ${
        negativo
          ? 'bg-gradient-to-br from-rose-600 to-rose-800'
          : 'bg-gradient-to-br from-brand-600 to-brand-800'
      }`}
    >
      <p className="text-sm font-medium text-white/80">{etiquetaMes}</p>
      <p className="mt-1 text-sm text-white/90">
        Dinero disponible para gastar
      </p>
      <p className="mt-2 text-4xl font-bold tracking-tight">
        {formatEuro(monto)}
      </p>
      <p className="mt-3 text-xs text-white/75 leading-relaxed">
        Ingresos − pre-ahorro − fijos − variables ya registrados
      </p>
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10"
        aria-hidden
      />
    </section>
  )
}
