import { useState } from 'react'
import { AppPageHeader } from '../components/AppPageHeader'
import { AppTextInput } from '../components/AppTextInput'
import { DashboardPanel } from '../components/DashboardPanel'
import { FieldGroup, MiniLineChart, PrototypeNotice, SelectField, StatusBadge } from '../components/GlucoTwinUI'
import { AppLayout } from '../layouts/AppLayout'
import { predictBolusMock } from '../services/mockGlucoTwinService'
import { predictBolusApi } from '../services/api'

const initialInput = {
  currentGlucose: 142,
  carbs: 54,
  protein: 24,
  fat: 18,
  fiber: 7,
  mealType: 'Lunch',
  activity: 'Moderate activity',
  insulinOnBoard: 0.8,
}

export function BolusPredictionPage() {
  const [input, setInput] = useState(initialInput)
  const [result, setResult] = useState(() => predictBolusMock(initialInput))
  const [error, setError] = useState('')

  function updateNumber(key: keyof typeof initialInput, value: string) {
    setInput((current) => ({ ...current, [key]: Number(value) || 0 }))
  }

  return (
    <AppLayout>
      <AppPageHeader title="Bolus prediction" description="Enter meal context and generate a mock bolus result for review." action="Predict mock bolus" onAction={() => {
        setError('')
        predictBolusApi<ReturnType<typeof predictBolusMock>>(input)
          .then(setResult)
          .catch((apiError) => setError(apiError instanceof Error ? apiError.message : 'Could not predict bolus'))
      }} />
      <PrototypeNotice>Mock result only. Suggested for review, not a dose to take.</PrototypeNotice>
      <div className="grid gap-6 2xl:grid-cols-[1fr_1fr]">
        <DashboardPanel>
          <h2 className="text-[30px] font-extrabold text-white">Inputs</h2>
          <div className="mt-6 space-y-5">
            <FieldGroup>
              <AppTextInput label="Current glucose (mg/dL)" type="number" value={String(input.currentGlucose)} onChange={(value) => updateNumber('currentGlucose', value)} />
              <SelectField label="Meal type" value={input.mealType} options={['Breakfast', 'Lunch', 'Dinner', 'Snack']} onChange={(mealType) => setInput((current) => ({ ...current, mealType }))} />
              <AppTextInput label="Carbs (g)" type="number" value={String(input.carbs)} onChange={(value) => updateNumber('carbs', value)} />
              <AppTextInput label="Protein (g)" type="number" value={String(input.protein)} onChange={(value) => updateNumber('protein', value)} />
              <AppTextInput label="Fat (g)" type="number" value={String(input.fat)} onChange={(value) => updateNumber('fat', value)} />
              <AppTextInput label="Fiber (g)" type="number" value={String(input.fiber)} onChange={(value) => updateNumber('fiber', value)} />
              <SelectField label="Recent activity" value={input.activity} options={['Low activity', 'Moderate activity', 'High activity']} onChange={(activity) => setInput((current) => ({ ...current, activity }))} />
              <AppTextInput label="Insulin on board (U)" type="number" value={String(input.insulinOnBoard)} onChange={(value) => updateNumber('insulinOnBoard', value)} />
            </FieldGroup>
          </div>
        </DashboardPanel>
        <DashboardPanel>
          <h2 className="text-[30px] font-extrabold text-white">Mock bolus result</h2>
          <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <StatusBadge status={result.safety.status} />
            <p className="mt-4 text-[42px] font-extrabold leading-none text-white">{result.suggestedDose} U</p>
            <p className="mt-3 text-[18px] font-bold text-slate-400">Suggested for review</p>
          </div>
          <MiniLineChart data={result.curve} height="mt-6 h-[260px]" />
          <p className="mt-5 text-[18px] leading-7 text-slate-300">{result.explanation}</p>
          {result.safety.status !== 'Safe' && (
            <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-[17px] font-bold text-amber-300">
              Alternative safer mock dose for review: {result.alternativeDose} U.
            </p>
          )}
          {error && <p className="mt-4 text-[17px] font-bold text-rose-400">{error}</p>}
        </DashboardPanel>
      </div>
    </AppLayout>
  )
}
