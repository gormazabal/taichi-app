import { useNavigate, useParams } from 'react-router-dom'
import {
  WEEKLY_PLAN, WARMUP_EXERCISES, COOLDOWN_EXERCISES,
  Exercise, WARMUP_WORK_DURATION, COOLDOWN_WORK_DURATION, WORK_DURATION,
} from '../data/exercises'
import { VideoPlayer } from '../components/VideoPlayer'

interface ExerciseCardProps {
  exercise: Exercise
  badge: string | number
  badgeColor: string
  accentColor: string
  duration: string
}

function ExerciseCard({ exercise, badge, badgeColor, accentColor, duration }: ExerciseCardProps) {
  return (
    <div style={{
      marginTop: 16,
      background: 'rgba(255,255,255,0.03)',
      border: `1px solid ${accentColor}33`,
      borderRadius: 16,
      overflow: 'hidden',
    }}>
      <VideoPlayer exercise={exercise} />
      <div style={{ padding: '14px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{
            width: 24, height: 24, borderRadius: 8,
            background: badgeColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0,
          }}>{badge}</span>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, flex: 1 }}>{exercise.name}</h3>
          <span style={{
            fontSize: 11, fontWeight: 700, color: badgeColor,
            background: `${badgeColor}22`, borderRadius: 100, padding: '2px 8px',
            whiteSpace: 'nowrap',
          }}>{duration}</span>
        </div>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
          {exercise.description}
        </p>
        <div style={{
          background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: '10px 12px',
          fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5,
        }}>
          💡 {exercise.tip}
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          {exercise.muscles.map(m => (
            <span key={m} style={{
              background: `${accentColor}22`, color: accentColor,
              borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 600,
            }}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function SectionDivider({ emoji, label, meta }: { emoji: string; label: string; meta: string }) {
  return (
    <div style={{ marginTop: 28, marginBottom: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
        <span style={{ fontSize: 16 }}>{emoji}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>{label}</span>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
      </div>
      <p style={{ margin: '4px 0 0', textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: 0.5 }}>
        {meta}
      </p>
    </div>
  )
}

export function ExerciseListPage() {
  const navigate = useNavigate()
  const { dayParam } = useParams<{ dayParam: string }>()
  const day = parseInt(dayParam || '1', 10)
  const dayPlan = WEEKLY_PLAN[day - 1]

  if (!dayPlan) { navigate('/'); return null }

  const isCardio = dayPlan.type === 'cardio'
  const accentColor = isCardio ? '#10b981' : '#8b5cf6'

  return (
    <div style={{ minHeight: '100dvh', background: '#0f0f1a', color: '#fff', paddingBottom: 40 }}>
      <div style={{
        background: `linear-gradient(135deg, ${isCardio ? '#064e3b' : '#2e1065'} 0%, #0f0f1a 100%)`,
        padding: '48px 24px 24px',
      }}>
        <button
          onClick={() => navigate(`/session/${day}`)}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 24, cursor: 'pointer', padding: 0, marginBottom: 12 }}
        >
          ‹ Volver
        </button>
        <h1 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 800 }}>
          {dayPlan.title} — Programa completo
        </h1>
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
          {WARMUP_EXERCISES.length} calentamiento · {dayPlan.exercises.length} ejercicios × 3 rondas · {COOLDOWN_EXERCISES.length} enfriamiento
        </p>
      </div>

      <div style={{ padding: '0 20px', maxWidth: 480, margin: '0 auto' }}>

        <SectionDivider
          emoji="🌅"
          label="Calentamiento"
          meta={`${WARMUP_EXERCISES.length} ejercicios · ${WARMUP_WORK_DURATION} seg c/u · 1 ronda`}
        />
        {WARMUP_EXERCISES.map((ex, i) => (
          <ExerciseCard
            key={ex.id} exercise={ex} badge={i + 1}
            badgeColor="#f59e0b" accentColor="#f59e0b"
            duration={`${WARMUP_WORK_DURATION} seg`}
          />
        ))}

        <SectionDivider
          emoji="🔥"
          label="Ejercicios principales"
          meta={`${dayPlan.exercises.length} ejercicios · ${WORK_DURATION} seg c/u · 3 rondas`}
        />
        {dayPlan.exercises.map((ex, i) => (
          <ExerciseCard
            key={ex.id} exercise={ex} badge={i + 1}
            badgeColor={accentColor} accentColor={accentColor}
            duration={`${WORK_DURATION} seg`}
          />
        ))}

        <SectionDivider
          emoji="🌙"
          label="Enfriamiento"
          meta={`${COOLDOWN_EXERCISES.length} ejercicios · ${COOLDOWN_WORK_DURATION} seg c/u · 1 ronda`}
        />
        {COOLDOWN_EXERCISES.map((ex, i) => (
          <ExerciseCard
            key={ex.id} exercise={ex} badge={i + 1}
            badgeColor="#8b5cf6" accentColor="#8b5cf6"
            duration={`${COOLDOWN_WORK_DURATION} seg`}
          />
        ))}

      </div>
    </div>
  )
}
