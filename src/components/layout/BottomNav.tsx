import type { VistaApp } from '../../types/database'

interface BottomNavProps {
  vista: VistaApp
  onChange: (v: VistaApp) => void
}

const items: { id: VistaApp; label: string; icon: string }[] = [
  { id: 'dia-a-dia', label: 'Día a día', icon: '💳' },
  { id: 'planificacion', label: 'Día 1', icon: '📋' },
  { id: 'metas', label: 'Metas', icon: '🎯' },
]

export function BottomNav({ vista, onChange }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 pb-safe backdrop-blur"
      aria-label="Navegación principal"
    >
      <div className="mx-auto flex max-w-app justify-around px-2 py-2">
        {items.map((item) => {
          const active = vista === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`flex min-w-[4.5rem] flex-col items-center gap-0.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                active
                  ? 'text-brand-700'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <span className="text-xl" aria-hidden>
                {item.icon}
              </span>
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
