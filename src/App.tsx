import { AppDataProvider } from './context/AppDataContext'
import { AppShell } from './components/layout/AppShell'
import { ConfigBanner } from './components/ConfigBanner'
import { DiaADiaView } from './views/DiaADiaView'
import { PlanificacionView } from './views/PlanificacionView'
import { MetasView } from './views/MetasView'
import type { VistaApp } from './types/database'

function VistaRouter({ vista }: { vista: VistaApp }) {
  switch (vista) {
    case 'dia-a-dia':
      return <DiaADiaView />
    case 'planificacion':
      return <PlanificacionView />
    case 'metas':
      return <MetasView />
  }
}

export default function App() {
  return (
    <AppDataProvider>
      <AppShell>
        {(vista) => (
          <>
            <ConfigBanner />
            <VistaRouter vista={vista} />
          </>
        )}
      </AppShell>
    </AppDataProvider>
  )
}
