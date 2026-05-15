import { type ReactNode } from 'react'
import { type SafetyStatus } from '../data/mockPatientData'

type BadgeTone = SafetyStatus | 'Adaptation' | 'Fine-tuning' | 'Active' | 'Mock' | 'Prototype' | 'Mock data' | 'Simulation only' | 'Connected to MongoDB'

const badgeStyles: Record<string, string> = {
  Safe: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Caution: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Unsafe: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  'Needs More Data': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  Adaptation: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'Fine-tuning': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Mock: 'bg-white/5 text-slate-300 border-white/10',
  Prototype: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'Mock data': 'bg-white/5 text-slate-300 border-white/10',
  'Simulation only': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Connected to MongoDB': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
}

export function StatusBadge({ status }: { status: BadgeTone | string }) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1.5 text-sm font-extrabold ${badgeStyles[status] ?? badgeStyles.Mock}`}>
      {status}
    </span>
  )
}

export function PrototypeNotice({ children }: { children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-[16px] font-bold leading-6 text-slate-300 backdrop-blur shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
      <span className="text-white">Simulation only.</span> {children ?? 'This prototype uses mock clinical data and is not for real medical use.'}
    </div>
  )
}

export function MiniLineChart({ data, height = 'h-64' }: { data: Array<{ label: string; value: number }>; height?: string }) {
  const width = 640
  const heightValue = 220
  const values = data.map((point) => point.value)
  const min = Math.min(...values) - 12
  const max = Math.max(...values) + 12
  const points = data.map((point, index) => {
    const x = data.length === 1 ? width / 2 : (index / (data.length - 1)) * width
    const y = heightValue - ((point.value - min) / (max - min || 1)) * heightValue
    return `${x},${y}`
  }).join(' ')

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 ${height}`}>
      <svg className="h-full w-full" viewBox={`0 0 ${width} ${heightValue + 42}`} preserveAspectRatio="none" role="img" aria-label="Mock glucose curve">
        <line x1="0" x2={width} y1="82" y2="82" stroke="rgba(255,255,255,0.1)" strokeDasharray="8 8" strokeWidth="3" />
        <line x1="0" x2={width} y1="150" y2="150" stroke="rgba(255,255,255,0.1)" strokeDasharray="8 8" strokeWidth="3" />
        <polyline points={points} fill="none" stroke="#25c2a0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8" />
        {data.map((point, index) => {
          const [x, y] = points.split(' ')[index].split(',').map(Number)
          return <circle key={point.label} cx={x} cy={y} r="8" fill="#fff" />
        })}
      </svg>
      <div className="absolute inset-x-5 bottom-3 flex justify-between text-xs font-extrabold text-slate-400">
        {data.map((point) => <span key={point.label}>{point.label}</span>)}
      </div>
    </div>
  )
}

export function BarChart({ data, suffix = '', height = 'h-56' }: { data: Array<{ label: string; value: number }>; suffix?: string; height?: string }) {
  const max = Math.max(...data.map((item) => Math.abs(item.value)), 1)

  return (
    <div className={`flex items-end gap-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 ${height}`}>
      {data.map((item) => {
        const barHeight = `${Math.max((Math.abs(item.value) / max) * 82, 8)}%`
        return (
          <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div className="flex h-32 w-full items-end">
              <div className="w-full rounded-t-md bg-gradient-to-t from-indigo-500/50 to-[#2f6fee]" style={{ height: barHeight }} />
            </div>
            <span className="max-w-full truncate text-xs font-extrabold text-white">{item.label}</span>
            <span className="text-xs font-bold text-slate-400">{item.value}{suffix}</span>
          </div>
        )
      })}
    </div>
  )
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-3 overflow-hidden rounded-full bg-white/10">
      <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_10px_rgba(37,194,160,0.5)]" style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  )
}

export function FieldGroup({ children }: { children: ReactNode }) {
  return <div className="grid gap-5 md:grid-cols-2">{children}</div>
}

export function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-[17px] font-extrabold text-slate-300">{label}</span>
      <select
        className="mt-2 h-[56px] w-full rounded-xl border border-white/10 bg-white/5 px-4 text-[18px] font-bold text-white outline-none transition-shadow focus:border-cyan-500 focus:shadow-[0_0_0_4px_rgba(37,194,160,0.2)]"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => <option key={option} className="bg-[#0B1120]">{option}</option>)}
      </select>
    </label>
  )
}
