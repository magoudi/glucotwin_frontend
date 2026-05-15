import { useNavigate } from 'react-router-dom'
import { AppMetricCard } from '../components/AppMetricCard'
import { AppPageHeader } from '../components/AppPageHeader'
import { ApiStatePanel } from '../components/ApiStatePanel'
import { DashboardPanel } from '../components/DashboardPanel'
import { MiniLineChart, PrototypeNotice, StatusBadge } from '../components/GlucoTwinUI'
import { AppLayout } from '../layouts/AppLayout'
import { useApiData } from '../lib/api'

type DashboardApiData = ReturnType<typeof import('../services/mockGlucoTwinService').getDashboardData>

export function DashboardPage() {
  const navigate = useNavigate()
  const { data, error } = useApiData<DashboardApiData>('/glucotwin/dashboard')

  if (!data) {
    return <AppLayout><ApiStatePanel error={error} /></AppLayout>
  }

  return (
    <AppLayout>
      <AppPageHeader
        title="GlucoTwin dashboard"
        description="Mock digital twin overview showing adaptation status, simulated predictions, and physiological safety checks."
        action="Run What-if Scenario"
        onAction={() => navigate('/what-if-simulator')}
      />
      <PrototypeNotice>{data.disclaimer}</PrototypeNotice>

      <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        <AppMetricCard label="Current glucose" value={`${data.currentGlucose} mg/dL`} detail="Mock result from prototype data" />
        {data.predictions.map((prediction) => (
          <AppMetricCard key={prediction.label} label={`${prediction.label} prediction`} value={`${prediction.value} mg/dL`} detail="Simulation only" />
        ))}
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.35fr_0.85fr]">
        <DashboardPanel>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-[30px] font-extrabold text-white">Normal digital twin flow</h2>
              <p className="mt-3 text-[18px] leading-7 text-slate-300">Fake data moves through the same future architecture the real system would use.</p>
            </div>
            <StatusBadge status={data.currentPhase} />
          </div>
          <div className="mt-7 grid gap-3 md:grid-cols-7">
            {data.flow.map((step, index) => (
              <div key={step} className="rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm font-extrabold text-cyan-400">0{index + 1}</p>
                <p className="mt-2 text-[17px] font-extrabold leading-6 text-white">{step}</p>
              </div>
            ))}
          </div>
        </DashboardPanel>

        <DashboardPanel>
          <h2 className="text-[30px] font-extrabold text-white">Safety snapshot</h2>
          <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <StatusBadge status={data.latestSafetyStatus} />
            <p className="mt-4 text-[22px] font-extrabold text-white">Latest safety decision</p>
            <p className="mt-2 text-[18px] leading-7 text-slate-300">Physiological model simulation result is shown for review, not as a medical decision.</p>
          </div>
        </DashboardPanel>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.2fr_0.9fr]">
        <DashboardPanel>
          <h2 className="text-[30px] font-extrabold text-white">Mock glucose forecast</h2>
          <MiniLineChart data={data.glucoseForecast} height="mt-6 h-[320px]" />
        </DashboardPanel>
        <DashboardPanel>
          <h2 className="text-[30px] font-extrabold text-white">Recent context</h2>
          <div className="mt-6 grid gap-4">
            {data.recentSummaries.map((summary) => (
              <div key={summary.label} className="rounded-lg border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm transition-colors hover:bg-white/10">
                <p className="text-[17px] font-bold text-slate-400">{summary.label}</p>
                <p className="mt-1 text-[24px] font-extrabold text-white">{summary.value}</p>
                <p className="mt-1 text-[16px] text-slate-300">{summary.detail}</p>
              </div>
            ))}
          </div>
        </DashboardPanel>
      </div>

      <DashboardPanel>
        <h2 className="text-[30px] font-extrabold text-white">Quick actions</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            ['Predict Bolus', '/bolus-prediction'],
            ['Generate Basal Schedule', '/basal-schedule'],
            ['Recommend Food Portion', '/food-portion'],
            ['View AI Models', '/ai-models'],
          ].map(([label, path]) => (
            <button key={label} className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-5 text-[18px] font-extrabold text-white shadow-[0_4px_14px_rgba(37,194,160,0.39)] transition-all hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(37,194,160,0.5)]" type="button" onClick={() => navigate(path)}>
              {label}
            </button>
          ))}
        </div>
      </DashboardPanel>
    </AppLayout>
  )
}
