interface ProgressBarProps {
  porcentaje: number
  variant?: 'default' | 'warning' | 'danger'
}

export function ProgressBar({
  porcentaje,
  variant = 'default',
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, porcentaje))
  const color =
    variant === 'danger' || pct >= 100
      ? 'bg-rose-500'
      : variant === 'warning' || pct >= 85
        ? 'bg-amber-500'
        : 'bg-brand-500'

  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
