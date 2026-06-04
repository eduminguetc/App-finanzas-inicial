import { useState, type ReactNode } from 'react'
import type { VistaApp } from '../../types/database'
import { BottomNav } from './BottomNav'

interface AppShellProps {
  children: (vista: VistaApp) => ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [vista, setVista] = useState<VistaApp>('dia-a-dia')

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-app px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
            Finanzas personales
          </p>
          <h1 className="text-lg font-bold text-slate-900">
            {vista === 'dia-a-dia' && 'El día a día'}
            {vista === 'planificacion' && 'Planificación — Día 1'}
            {vista === 'metas' && 'Metas e histórico'}
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-app px-4 pb-28 pt-4">{children(vista)}</main>

      <BottomNav vista={vista} onChange={setVista} />
    </div>
  )
}
