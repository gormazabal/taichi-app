import { useNavigate } from 'react-router-dom'
import { useWorkoutStore } from '../store/workoutStore'
import { WEEKLY_PLAN } from '../data/exercises'

export function HomePage() {
  const navigate = useNavigate()
  const { completedSessions, postponedDays, currentStreak, currentDay, setDay } = useWorkoutStore()

  const todayStr = new Date().toISOString().slice(0, 10)
  const todayPlanDay = new Date().getDay() // 0=Sun, 1=Mon...6=Sat → matches plan days
  const isSunday = todayPlanDay === 0

  const todayCompleted = completedSessions.some(s => s.date === todayStr)
  const todayPostponed = postponedDays.some(p => p.date === todayStr)
  const totalSessions = completedSessions.length

  const handleStartDay = (day: number) => {
    setDay(day)
    navigate(`/session/${day}`)
  }

  return (
    <div style={{ minHeight: '100dvh', background: '#0f0f1a', color: '#fff', paddingBottom: 32 }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)',
        padding: '48px 24px 32px',
        textAlign: 'center',
        position: 'relative',
      }}>
        {/* Calendar button */}
        <button
          onClick={() => navigate('/calendar')}
          style={{
            position: 'absolute', top: 20, right: 20,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 12, padding: '8px 14px',
            color: 'rgba(255,255,255,0.7)', fontSize: 13,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
            fontWeight: 600,
          }}
        >
          📅 Calendario
        </button>

        <div style={{ fontSize: 48, marginBottom: 8 }}>🧘</div>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>
          Tai Chi en Silla
        </h1>
        <p style={{ margin: '8px 0 0', color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
          25 minutos · 6 días/semana · Máxima quema calórica
        </p>

        {isSunday && (
          <div style={{
            marginTop: 16, display: 'inline-block',
            background: 'rgba(125,211,252,0.1)',
            border: '1px solid rgba(125,211,252,0.2)',
            borderRadius: 100, padding: '6px 16px',
            fontSize: 13, color: '#7dd3fc',
          }}>
            🌿 Hoy es domingo — día de descanso
          </div>
        )}
      </div>

      <div style={{ padding: '0 20px', maxWidth: 480, margin: '0 auto' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 28 }}>
          {[
            { label: 'Racha', value: currentStreak, unit: 'días' },
            { label: 'Sesiones', value: totalSessions, unit: 'total' },
            {
              label: 'Hoy',
              value: todayCompleted ? '✓' : todayPostponed ? '~' : isSunday ? '—' : '·',
              unit: todayCompleted ? 'completado' : todayPostponed ? 'postergado' : isSunday ? 'descanso' : 'pendiente',
            },
          ].map(stat => (
            <div key={stat.label} style={{
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 12, padding: '14px 12px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#7dd3fc' }}>{stat.value}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{stat.unit}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: 1 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Plan semanal */}
        <h2 style={{
          fontSize: 15, fontWeight: 700, letterSpacing: 1,
          color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase',
          margin: '0 0 14px',
        }}>
          Plan Semanal
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {WEEKLY_PLAN.map((day) => {
            const doneDates = completedSessions.filter(s => s.day === day.day)
            const doneToday = completedSessions.some(s => s.date === todayStr && s.day === day.day)
            const postponedToday = postponedDays.some(p => p.date === todayStr && p.planDay === day.day)
            const isActive = day.day === currentDay
            const isTodayCard = day.day === todayPlanDay
            const isCardio = day.type === 'cardio'

            return (
              <div key={day.day}>
                <button
                  onClick={() => handleStartDay(day.day)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    background: isTodayCard
                      ? 'rgba(125,211,252,0.07)'
                      : isActive
                      ? 'rgba(125,211,252,0.05)'
                      : 'rgba(255,255,255,0.04)',
                    border: isTodayCard
                      ? '1.5px solid rgba(125,211,252,0.35)'
                      : isActive
                      ? '1px solid rgba(125,211,252,0.2)'
                      : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 14,
                    padding: '14px 16px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: isCardio
                      ? 'linear-gradient(135deg, #10b981, #059669)'
                      : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, flexShrink: 0,
                    position: 'relative',
                  }}>
                    {isCardio ? '🏃' : '💪'}
                    {isTodayCard && !isSunday && (
                      <div style={{
                        position: 'absolute', top: -4, right: -4,
                        width: 12, height: 12, borderRadius: '50%',
                        background: '#7dd3fc',
                        border: '2px solid #0f0f1a',
                      }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      {day.title}
                      {isTodayCard && !isSunday && (
                        <span style={{ fontSize: 11, color: '#7dd3fc', fontWeight: 700 }}>HOY</span>
                      )}
                      {doneToday && (
                        <span style={{ fontSize: 12, color: '#10b981' }}>✓ Completado</span>
                      )}
                      {postponedToday && !doneToday && (
                        <span style={{ fontSize: 12, color: '#f59e0b' }}>⌛ Postergado</span>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>
                      {day.subtitle} · {day.exercises.length} ejercicios
                    </div>
                    {doneDates.length > 0 && (
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 3 }}>
                        {doneDates.length}× completado en total
                      </div>
                    )}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 18 }}>›</div>
                </button>
              </div>
            )
          })}
        </div>

        {/* Instrucciones */}
        <div style={{
          marginTop: 28,
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.2)',
          borderRadius: 14,
          padding: '16px 18px',
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fbbf24', marginBottom: 8 }}>
            Estructura de cada sesión
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>
            🌅 Calentamiento activo (3 min)<br />
            🔥 3 rondas × 6 ejercicios<br />
            &nbsp;&nbsp;&nbsp;↳ 45 seg trabajo + 15 seg descanso<br />
            🌙 Enfriamiento Tai Chi (3 min)
          </div>
        </div>
      </div>
    </div>
  )
}
