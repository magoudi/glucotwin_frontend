import { useState } from 'react'
import { AppMetricCard } from '../components/AppMetricCard'
import { AppPageHeader } from '../components/AppPageHeader'
import { AppTextInput } from '../components/AppTextInput'
import { DashboardPanel } from '../components/DashboardPanel'
import { FieldGroup, MiniLineChart, PrototypeNotice, SelectField, StatusBadge } from '../components/GlucoTwinUI'
import { AppLayout } from '../layouts/AppLayout'
import { runWhatIfScenarioMock } from '../services/mockGlucoTwinService'
import { runWhatIfApi } from '../services/api'

const initialInput = {
  foodAmount: 420,
  carbs: 62,
  protein: 26,
  fat: 20,
  bolusDose: 4.8,
  activity: 'Moderate activity',
  basalChange: 0,
}

export function TwinSimulatorPage() {
  const [input, setInput] = useState(initialInput)
  const [result, setResult] = useState(() => runWhatIfScenarioMock(initialInput))
  const [error, setError] = useState('')

  function updateNumber(key: keyof typeof initialInput, value: string) {
    setInput((current) => ({ ...current, [key]: Number(value) || 0 }))
  }

  return (
    <AppLayout>
      <AppPageHeader title="What-if simulator" description="Try fake food, bolus, activity, and basal changes against the mock physiological model." action="Run simulation" onAction={() => {
        setError('')
        runWhatIfApi<ReturnType<typeof runWhatIfScenarioMock>>(input)
          .then(setResult)
          .catch((apiError) => setError(apiError instanceof Error ? apiError.message : 'Could not run scenario'))
      }} />
      <PrototypeNotice>All curves and safety decisions are prototype data. Do not use this for real medical decisions.</PrototypeNotice>
      <div className="grid gap-6 2xl:grid-cols-[0.95fr_1.05fr]">
        <DashboardPanel>
          <h2 className="text-[30px] font-extrabold text-white">Scenario inputs</h2>
          <div className="mt-6">
            <FieldGroup>
              <AppTextInput label="Food amount (g)" type="number" value={String(input.foodAmount)} onChange={(value) => updateNumber('foodAmount', value)} />
              <AppTextInput label="Carbs (g)" type="number" value={String(input.carbs)} onChange={(value) => updateNumber('carbs', value)} />
              <AppTextInput label="Protein (g)" type="number" value={String(input.protein)} onChange={(value) => updateNumber('protein', value)} />
              <AppTextInput label="Fat (g)" type="number" value={String(input.fat)} onChange={(value) => updateNumber('fat', value)} />
              <AppTextInput label="Bolus dose for review (U)" type="number" value={String(input.bolusDose)} onChange={(value) => updateNumber('bolusDose', value)} />
              <AppTextInput label="Basal change (%)" type="number" value={String(input.basalChange)} onChange={(value) => updateNumber('basalChange', value)} />
              <SelectField label="Activity" value={input.activity} options={['Low activity', 'Moderate activity', 'High activity']} onChange={(activity) => setInput((current) => ({ ...current, activity }))} />
            </FieldGroup>
          </div>
        </DashboardPanel>
        <DashboardPanel>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h2 className="text-[30px] font-extrabold text-white">Simulation result</h2>
            <StatusBadge status={result.safety.status} />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {result.predictions.map((prediction) => <AppMetricCard key={prediction.label} label={prediction.label} value={`${prediction.value} mg/dL`} detail="Mock glucose prediction" />)}
          </div>
          <MiniLineChart data={result.curve} height="mt-6 h-[280px]" />
          <p className="mt-5 text-[18px] leading-7 text-slate-300">{result.explanation}</p>
          <p className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4 text-[17px] font-bold leading-7 text-slate-300 backdrop-blur-sm">{result.safety.message}</p>
          {error && <p className="mt-4 text-[17px] font-bold text-rose-400">{error}</p>}
        </DashboardPanel>
      </div>
    </AppLayout>
  )
}
