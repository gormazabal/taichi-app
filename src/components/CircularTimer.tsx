import { WorkoutPhase } from '../store/workoutStore'

interface Props {
  secondsLeft: number
  progress: number
  phase: WorkoutPhase
}

const PHASE_COLORS: Record<string, string> = {
  warmup: '#f59e0b',
  prepare: '#f97316',
  work: '#10b981',
  rest: '#3b82f6',
  cooldown: '#8b5cf6',
  complete: '#10b981',
  idle: '#6b7280',
}

const PHASE_LABELS: Record<string, string> = {
  warmup: 'CALENTAMIENTO',
  prepare: '¡PREPÁRATE!',
  work: 'EJERCICIO',
  rest: 'DESCANSO',
  cooldown: 'ENFRIAMIENTO',
  complete: 'COMPLETADO',
  idle: '',
}

export function CircularTimer({ secondsLeft, progress, phase }: Props) {
  const color = PHASE_COLORS[phase] || '#6b7280'
  const label = PHASE_LABELS[phase] || ''
  const size = 220
  const stroke = 12
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const dash = circumference * (1 - progress)

  const mins = Math.floor(secondsLeft / 60)
  const secs = secondsLeft % 60
  const timeStr = mins > 0
    ? `${mins}:${secs.toString().padStart(2, '0')}`
    : `${secs}`

  const isPrepare = phase === 'prepare'

  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      {isPrepare && (
        <style>{`
          @keyframes pulse-scale {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.15); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
      )}
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dash}
          style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 4,
      }}>
        <span style={{
          fontSize: 11, fontWeight: 700, letterSpacing: 2,
          color, opacity: 0.9,
        }}>{label}</span>
        <span
          key={isPrepare ? secondsLeft : undefined}
          style={{
            fontSize: isPrepare ? 88 : mins > 0 ? 52 : 68,
            fontWeight: 800,
            color: isPrepare ? color : '#fff',
            lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
            animation: isPrepare ? 'pulse-scale 1s ease-out' : undefined,
          }}
        >
          {timeStr}
        </span>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: 1 }}>
          {isPrepare ? 'segundos' : 'seg'}
        </span>
      </div>
    </div>
  )
}
