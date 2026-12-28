import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkoutStore } from '../store/workoutStore'

const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]
const DAY_HEADERS = ['L', 'M', 'M', 'J', 'V', 'S']

type DayStatus = 'completed' | 'postponed' | 'missed' | 'today' | 'future'

function toDateStr(d: Date): string {
  return d.toISOString().slice(0, 10)
}

// Builds a 6-column (Mon–Sat) grid of weeks, skipping Sundays
function buildCalendarWeeks(year: number, month: number): (Date | null)[][] {
  const weeks: (Date | null)[][] = []
  let week: (Date | null)[] = new Array(6).fill(null)
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d)
    const dow = date.getDay() // 0=Sun, 1=Mon...6=Sat

    if (dow === 0) {
      if (week.some(x => x !== null)) {
        weeks.push(week)
        week = new Array(6).fill(null)
      }
      continue
    }

    week[dow - 1] = date // Mon=col0, Sat=col5

    if (dow === 6) {
      weeks.push(week)
      week = new Array(6).fill(null)
    }
  }

  if (week.some(x => x !== null)) weeks.push(week)

  return weeks
}

const STATUS_CONFIG: Record<DayStatus, { bg: string; border: string; color: string; icon: string }> = {
  completed: { bg: 'rgba(16,185,129,0.22)', border: 'rgba(16,185,129,0.4)',  color: '#10b981', icon: '✓' },
  postponed: { bg: 'rgba(245,158,11,0.18)', border: 'rgba(245,158,11,0.35)', color: '#f59e0b', icon: '~' },
  missed:    { bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.15)',  color: '#f87171', icon: '·' },
  today:     { bg: 'rgba(125,211,252,0.1)', border: 'rgba(125,211,252,0.6)', color: '#7dd3fc', icon: '' },
  future:    { bg: 'transparent',           border: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.3)', icon: '' },
}

export function CalendarPage() {
  const navigate = useNavigate()
  const { completedSessions, postponedDays } = useWorkoutStore()

  const now = new Date()
  const todayStr = toDateStr(now)

  const [viewYear, setViewYear] = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0) }
    else setViewMonth(m => m + 1)
  }

  const getStatus = (date: Date): DayStatus => {
    const ds = toDateStr(date)
    if (completedSessions.some(s => s.date === ds)) return 'completed'
    if (postponedDays.some(p => p.date === ds)) return 'postponed'
    if (ds > todayStr) return 'future'
    if (ds === todayStr) return 'today'
    return 'missed'
  }

  const weeks = buildCalendarWeeks(viewYear, viewMonth)
  const monthStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`

  // Monthly stats
  const completedThisMonth = completedSessions.filter(s => s.date.startsWith(monthStr)).length
  const postponedThisMonth = postponedDays.filter(p => p.date.startsWith(monthStr)).length

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = toDateStr(yesterday)

  let workdaysTotal = 0
  let workdaysPast = 0
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(viewYear, viewMonth, d)
    if (date.getDay() !== 0) {
      workdaysTotal++
      if (toDateStr(date) <= yesterdayStr) workdaysPast++
    }
  }

  const missedThisMonth = Math.max(0, workdaysPast - completedThisMonth - postponedThisMonth)
  const completionPct = workdaysPast > 0 ? Math.round((completedThisMonth / workdaysPast) * 100) : 0

  return (
    <div style={{ minHeight: '100dvh', background: '#0f0f1a', color: '#fff', paddingBottom: 40 }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)',
        padding: '48px 24px 24px',
      }}>
        <button
          onClick={() => navigate('/')}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 24, cursor: 'pointer', padding: 0, marginBottom: 12 }}
        >
          ‹ Volver
        </button>
        <h1 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 800 }}>📅 Calendario</h1>
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
          Registro de actividad · Lunes a Sábado
        </p>
      </div>

      <div style={{ padding: '0 20px', maxWidth: 480, margin: '0 auto' }}>

        {/* Month navigation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <button onClick={prevMonth} style={navBtn}>‹</button>
          <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.3 }}>
            {MONTHS_ES[viewMonth]} {viewYear}
          </span>
          <button onClick={nextMonth} style={navBtn}>›</button>
        </div>

        {/* Day headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4, marginBottom: 6 }}>
          {DAY_HEADERS.map((d, i) => (
            <div key={i} style={{
              textAlign: 'center', fontSize: 11, fontWeight: 700,
              color: 'rgba(255,255,255,0.3)', padding: '4px 0', letterSpacing: 1,
            }}>
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {weeks.map((week, wi) => (
            <div key={wi} style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
              {week.map((date, di) => {
                if (!date) return <div key={di} style={{ aspectRatio: '1' }} />

                const status = getStatus(date)
                const cfg = STATUS_CONFIG[status]
                const isToday = toDateStr(date) === todayStr

                return (
                  <div key={di} style={{
                    aspectRatio: '1',
                    borderRadius: 10,
                    background: cfg.bg,
                    border: `${isToday ? '2px' : '1px'} solid ${isToday ? 'rgba(125,211,252,0.7)' : cfg.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                  }}>
                    <span style={{
                      fontSize: 13,
                      fontWeight: isToday ? 800 : 600,
                      color: cfg.color,
                      lineHeight: 1,
                    }}>
                      {date.getDate()}
                    </span>
                    {cfg.icon && (
                      <span style={{ fontSize: 10, color: cfg.color, lineHeight: 1 }}>
                        {cfg.icon}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 14, marginBottom: 24 }}>
          {(['completed', 'postponed', 'missed'] as DayStatus[]).map(status => {
            const cfg = STATUS_CONFIG[status]
            const labels: Record<string, string> = {
              completed: 'Completado',
              postponed: 'Postergado',
              missed: 'Sin registrar',
            }
            return (
              <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{
                  width: 12, height: 12, borderRadius: 4,
                  background: cfg.bg,
                  border: `1px solid ${cfg.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 8, color: cfg.color, fontWeight: 700,
                }}>
                  {cfg.icon}
                </div>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{labels[status]}</span>
              </div>
            )
          })}
        </div>

        {/* Monthly summary */}
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
          padding: '20px',
        }}>
          <h3 style={{
            margin: '0 0 16px', fontSize: 12, fontWeight: 700,
            color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1,
          }}>
            Resumen — {MONTHS_ES[viewMonth]}
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
            {[
              { value: completedThisMonth, label: 'Completadas',   color: '#10b981' },
              { value: postponedThisMonth, label: 'Postergadas',   color: '#f59e0b' },
              { value: missedThisMonth,    label: 'Sin registrar', color: '#f87171' },
              { value: workdaysTotal,      label: 'Días hábiles',  color: '#7dd3fc' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 12, padding: '14px 12px', textAlign: 'center',
              }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {workdaysPast > 0 && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>
                <span>Progreso días transcurridos</span>
                <span style={{ color: '#10b981', fontWeight: 700 }}>{completionPct}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 100, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(100, completionPct)}%`,
                  background: 'linear-gradient(90deg, #10b981, #059669)',
                  borderRadius: 100,
                  transition: 'width 0.5s ease',
                }} />
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  )
}

const navBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 10,
  color: '#fff',
  fontSize: 20,
  width: 40,
  height: 40,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
}
