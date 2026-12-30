import { useState } from 'react'
import ErrorScene from './components/ErrorScene'
import ProfileForm from './components/ProfileForm'
import ScenarioPicker from './components/ScenarioPicker'
import SuccessScene from './components/SuccessScene'
import type { ProfileData } from './schema'
import type { Scenario } from './server'
import './App.css'

export type Scene =
  | { name: 'idle' }
  | { name: 'success'; data: ProfileData }
  | { name: 'error'; message: string }

function App() {
  const [scenario, setScenario] = useState<Scenario>('ok')
  const [scene, setScene] = useState<Scene>({ name: 'idle' })

  return (
    <main className="app">
      <h1>Анкета</h1>

      <ScenarioPicker value={scenario} onChange={setScenario} />

      {scene.name === 'success' && <SuccessScene data={scene.data} />}
      {scene.name === 'error' && <ErrorScene message={scene.message} />}

      <ProfileForm scenario={scenario} onResponse={setScene} />
    </main>
  )
}

export default App
