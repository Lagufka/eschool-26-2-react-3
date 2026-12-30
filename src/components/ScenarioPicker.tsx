import type { Scenario } from '../server'

const SCENARIOS: { value: Scenario; label: string }[] = [
  { value: 'ok', label: 'Успех — 200' },
  { value: 'retry', label: 'Ошибки полей — 400 retry' },
  { value: 'error', label: 'Отказ — 400 error' },
  { value: 'fail', label: 'Ошибка сервера — 500' },
]

export function ScenarioPicker({
  value,
  onChange,
}: {
  value: Scenario
  onChange: (value: Scenario) => void
}) {
  return (
    <div className="scenario-picker">
      <label htmlFor="scenario">Сценарий ответа сервера</label>
      <select
        id="scenario"
        value={value}
        onChange={(event) => onChange(event.target.value as Scenario)}
      >
        {SCENARIOS.map((scenario) => (
          <option key={scenario.value} value={scenario.value}>
            {scenario.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default ScenarioPicker
