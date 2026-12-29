import { useNavigate, useParams } from 'react-router-dom'
import { useWorkoutStore, WorkoutBlock } from '../store/workoutStore'
import { useTimer, useBlockExercises } from '../hooks/useTimer'
import { CircularTimer } from '../components/CircularTimer'
import { VideoPlayer } from '../components/VideoPlayer'
import {
  WEEKLY_PLAN, ROUNDS, Exercise, COOLDOWN_EXERCISES, DayPlan,
} from '../data/exercises'

// ─── Block preview screen ────────────────────────────────────────────────────

const BLOCK_META: Record<WorkoutBlock, { emoji: string; title: string; color: string; rounds: string }> = {
  warmup:   { emoji: '🌅', title: 'Calentamiento',  color: '#f59e0b', rounds: '1 ronda · 40 seg c/u' },
  main:     { emoji: '🔥', title: 'Ejercicios',      color: '#10b981', rounds: `${ROUNDS} rondas · 45 seg c/u` },
  cooldown: { emoji: '🌙', title: 'Enfriamiento',    color: '#8b5cf6', rounds: '1 ronda · 40 seg c/u' },
}

function BlockPreview({ block, exercises, onStart }: {
  block: WorkoutBlock
  exercises: Exercise[]
  onStart: () => void
}) {
  const meta = BLOCK_META[block]
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      padding: '24px 20px', maxWidth: 480, margin: '0 auto', width: '100%',
    }}>
      <div style={{
        textAlign: 'center', marginBottom: 24,
        padding: '20px 16px',
        background: `${meta.color}12`,
        border: `1px solid ${meta.color}30`,
        borderRadius: 20,
      }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>{meta.emoji}</div>
        <h2 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 800 }}>{meta.title}</h2>
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>{meta.rounds}</p>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {exercises.map((ex, i) => (
          <div key={ex.id} style={{
            display: 'flex', gap: 12, alignItems: 'flex-start',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 14,
            padding: '12px 14px',
          }}>
            <div style={{
              width: 64, height: 48, borderRadius: 8,
              background: 'linear-gradient(135deg, #1e3a5f, #0f2027)',
              flexShrink: 0, overflow: 'hidden',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {ex.youtubeId ? (
                <img
                  src={`https://img.youtube.com/vi/${ex.youtubeId}/default.jpg`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  alt=""
                />
              ) : (
                <span style={{ fontSize: 20 }}>{meta.emoji}</span>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <span style={{
                  width: 18, height: 18, borderRadius: 6,
                  background: meta.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 800, color: '#fff', flexShrink: 0,
                }}>{i + 1}</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{ex.name}</span>
              </div>
              <p style={{ margin: 0, fontSize: 11, color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>
                {ex.muscles.join(' · ')}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        style={{
          background: `linear-gradient(135deg, ${meta.color}, ${meta.color}99)`,
          color: '#fff', border: 'none',
          borderRadius: 100, padding: '18px 0',
          fontSize: 17, fontWeight: 800, cursor: 'pointer',
          width: '100%',
          boxShadow: `0 0 40px ${meta.color}44`,
        }}
      >
        Comenzar {meta.title} {meta.emoji}
      </button>
    </div>
  )
}

// ─── Phase label chip ────────────────────────────────────────────────────────

function PhaseLabel({ phase }: { phase: string }) {
  const configs: Record<string, { bg: string; label: string }> = {
    prepare:  { bg: 'rgba(249,115,22,0.2)',   label: '⏱ Prepárate' },
    work:     { bg: 'rgba(16,185,129,0.15)',  label: '🔥 ¡Ejercicio!' },
    rest:     { bg: 'rgba(59,130,246,0.15)',  label: '💨 Descanso' },
  }
  const c = configs[phase]
  if (!c) return null
  return (
    <div style={{
      display: 'inline-block', background: c.bg,
      borderRadius: 100, padding: '6px 16px',
      fontSize: 13, fontWeight: 600,
    }}>
      {c.label}
    </div>
  )
}

// ─── Complete screen ─────────────────────────────────────────────────────────

function CompleteScreen({ dayPlan, accentColor, onCloseDay, onSkip }: {
  dayPlan: DayPlan
  accentColor: string
  onCloseDay: () => void
  onSkip: () => void
}) {
  return (
    <div style={{
      minHeight: '100dvh', background: '#0f0f1a',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: 24, textAlign: 'center', color: '#fff',
    }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
      <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 8px' }}>¡Sesión Completa!</h1>
      <p style={{ color: 'rgba(255,255,255,0.5)', margin: '0 0 32px', fontSize: 15 }}>
        {dayPlan.title} — {dayPlan.subtitle}
      </p>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
        width: '100%', maxWidth: 320, marginBottom: 32,
      }}>
        {[
          { label: 'Calentamiento', value: '3 ej.' },
          { label: 'Ejercicios', value: `${dayPlan.exercises.length} ej.` },
          { label: 'Rondas', value: ROUNDS },
          { label: 'Minutos', value: '~25' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '14px 12px',
          }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: accentColor }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Primary: close the day */}
      <button
        onClick={onCloseDay}
        style={{
          background: accentColor,
          color: '#fff', border: 'none',
          borderRadius: 100, padding: '18px 48px',
          fontSize: 17, fontWeight: 800, cursor: 'pointer',
          width: '100%', maxWidth: 320,
          boxShadow: `0 0 32px ${accentColor}55`,
          marginBottom: 12,
        }}
      >
        ✅ Cerrar el día
      </button>

      <button
        onClick={onSkip}
        style={{
          background: 'none', color: 'rgba(255,255,255,0.35)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 100, padding: '12px 32px',
          fontSize: 13, cursor: 'pointer',
          width: '100%', maxWidth: 320,
        }}
      >
        Volver sin registrar
      </button>
    </div>
  )
}

// ─── Main SessionPage ─────────────────────────────────────────────────────────

export function SessionPage() {
  const navigate = useNavigate()
  const { dayParam } = useParams<{ dayParam: string }>()
  const day = parseInt(dayParam || '1', 10)

  const {
    phase, secondsLeft, isRunning,
    currentRound, currentExerciseIndex, currentBlock,
    startSession, resetSession, beginBlock,
    completeSession, postponeDay,
    pendingSessionDuration, completedSessions, postponedDays,
  } = useWorkoutStore()

  const { toggle, skip, progress } = useTimer()
  const blockExercises = useBlockExercises()

  const dayPlan = WEEKLY_PLAN[day - 1]
  if (!dayPlan) { navigate('/'); return null }

  const isCardio = dayPlan.type === 'cardio'
  const accentColor = isCardio ? '#10b981' : '#8b5cf6'

  const todayStr = new Date().toISOString().slice(0, 10)
  const todayPlanDay = new Date().getDay() // 0=Sun,1=Mon...6=Sat → matches plan days 1-6
  const isToday = day === todayPlanDay
  const alreadyDone = completedSessions.some(s => s.date === todayStr)
  const alreadyPostponed = postponedDays.some(p => p.date === todayStr)
  const canPostpone = isToday && !alreadyDone && !alreadyPostponed

  const handleBack = () => { resetSession(); navigate('/') }
  const handleStart = () => startSession(day)

  const handleCloseDay = () => {
    completeSession(day, pendingSessionDuration ?? 25)
    resetSession()
    navigate('/')
  }

  const handlePostpone = () => {
    postponeDay(day)
    navigate('/')
  }

  if (phase === 'complete') {
    return (
      <CompleteScreen
        dayPlan={dayPlan}
        accentColor={accentColor}
        onCloseDay={handleCloseDay}
        onSkip={handleBack}
      />
    )
  }

  const currentExercise = blockExercises[Math.min(currentExerciseIndex, blockExercises.length - 1)]

  const nextExercise: Exercise | null = (() => {
    if (phase !== 'rest') return null
    const withinBlock = blockExercises[currentExerciseIndex + 1]
    if (withinBlock) return withinBlock
    if (currentBlock === 'warmup') return dayPlan.exercises[0]
    if (currentBlock === 'main' && currentRound >= ROUNDS) return COOLDOWN_EXERCISES[0]
    if (currentBlock === 'main') return blockExercises[0]  // siguiente ronda empieza desde el primer ejercicio
    return null
  })()

  const blockLabel = (() => {
    if (phase === 'idle') return 'Inicio'
    if (phase === 'preview') return BLOCK_META[currentBlock].title
    if (currentBlock === 'warmup') return '🌅 Calent.'
    if (currentBlock === 'cooldown') return '🌙 Enfr.'
    return `R${currentRound}/${ROUNDS}`
  })()

  return (
    <div style={{ minHeight: '100dvh', background: '#0f0f1a', color: '#fff', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 20px',
        background: 'rgba(0,0,0,0.3)',
      }}>
        <button
          onClick={handleBack}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 24, cursor: 'pointer', padding: 4 }}
        >‹</button>
        <button
          onClick={() => navigate(`/session/${day}/exercises`)}
          style={{ background: 'none', border: 'none', textAlign: 'center', cursor: 'pointer', padding: 0 }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{dayPlan.title}</div>
          <div style={{ fontSize: 11, color: 'rgba(125,211,252,0.7)' }}>Ver programa ›</div>
        </button>
        <div style={{
          fontSize: 12, color: 'rgba(255,255,255,0.4)',
          background: 'rgba(255,255,255,0.08)',
          padding: '4px 10px', borderRadius: 100,
        }}>
          {blockLabel}
        </div>
      </div>

      {/* Preview screen */}
      {phase === 'preview' && (
        <BlockPreview block={currentBlock} exercises={blockExercises} onStart={beginBlock} />
      )}

      {/* Idle screen */}
      {phase === 'idle' && (
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: 24, gap: 16,
        }}>
          <div style={{ fontSize: 56 }}>🧘</div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{dayPlan.subtitle}</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textAlign: 'center', margin: 0 }}>
            Calentamiento · {dayPlan.exercises.length} ejercicios × 3 rondas · Enfriamiento
          </p>

          {alreadyDone && (
            <div style={{
              background: 'rgba(16,185,129,0.12)',
              border: '1px solid rgba(16,185,129,0.3)',
              borderRadius: 12, padding: '10px 20px',
              fontSize: 13, color: '#10b981', fontWeight: 600,
            }}>
              ✅ Ya completaste este día hoy
            </div>
          )}

          {alreadyPostponed && !alreadyDone && (
            <div style={{
              background: 'rgba(245,158,11,0.1)',
              border: '1px solid rgba(245,158,11,0.3)',
              borderRadius: 12, padding: '10px 20px',
              fontSize: 13, color: '#f59e0b', fontWeight: 600,
            }}>
              ⌛ Sesión postergada hoy
            </div>
          )}

          <button
            onClick={handleStart}
            style={{
              marginTop: 8,
              background: `linear-gradient(135deg, ${accentColor}, ${isCardio ? '#059669' : '#6d28d9'})`,
              color: '#fff', border: 'none',
              borderRadius: 100, padding: '18px 60px',
              fontSize: 18, fontWeight: 800, cursor: 'pointer',
              boxShadow: `0 0 40px ${accentColor}44`,
            }}
          >
            ▶ Comenzar sesión
          </button>

          {canPostpone && (
            <button
              onClick={handlePostpone}
              style={{
                background: 'none',
                color: 'rgba(255,255,255,0.35)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 100, padding: '12px 32px',
                fontSize: 13, cursor: 'pointer',
              }}
            >
              ⌛ Postergar sesión de hoy
            </button>
          )}
        </div>
      )}

      {/* Active workout */}
      {(phase === 'prepare' || phase === 'work' || phase === 'rest') && (
        <div style={{ flex: 1, padding: '8px 20px 20px', overflowY: 'auto', maxWidth: 480, margin: '0 auto', width: '100%' }}>
          <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden' }}>
            <VideoPlayer exercise={phase === 'rest' && nextExercise ? nextExercise : currentExercise} compact />
            {phase === 'rest' && nextExercise && (
              <div style={{
                position: 'absolute', inset: 0,
                backdropFilter: 'blur(2px)',
                background: 'rgba(0,0,0,0.25)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 4,
              }}>
                <div style={{ fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>SIGUIENTE</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', textAlign: 'center', padding: '0 16px' }}>
                  {nextExercise.name}
                </div>
              </div>
            )}
          </div>

          <div style={{ margin: '14px 0 10px', textAlign: 'center' }}>
            <PhaseLabel phase={phase} />
            <h2 style={{ fontSize: 18, fontWeight: 800, margin: '10px 0 4px', lineHeight: 1.2 }}>
              {currentExercise.name}
            </h2>
            {(phase === 'work' || phase === 'prepare') && (
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', margin: 0, lineHeight: 1.5 }}>
                {currentExercise.tip}
              </p>
            )}
          </div>

          <CircularTimer secondsLeft={secondsLeft} progress={progress} phase={phase} />

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', margin: '20px 0' }}>
            <button
              onClick={toggle}
              style={{
                width: 64, height: 64, borderRadius: '50%',
                background: isRunning ? 'rgba(255,255,255,0.1)' : accentColor,
                border: `2px solid ${isRunning ? 'rgba(255,255,255,0.2)' : accentColor}`,
                color: '#fff', fontSize: 24, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
            >
              {isRunning ? '⏸' : '▶'}
            </button>
            <button
              onClick={skip}
              style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: 'rgba(255,255,255,0.6)', fontSize: 20, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              title="Saltar fase"
            >⏭</button>
          </div>

          <div style={{ marginTop: 4 }}>
            {/* Serie badge — solo visible en bloque principal */}
            {currentBlock === 'main' && (
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: `${accentColor}22`,
                  border: `1.5px solid ${accentColor}66`,
                  borderRadius: 100,
                  padding: '8px 20px',
                }}>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 600, letterSpacing: 1 }}>SERIE</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {Array.from({ length: ROUNDS }, (_, i) => (
                      <div key={i} style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: i + 1 < currentRound ? accentColor
                          : i + 1 === currentRound ? '#fff'
                          : 'rgba(255,255,255,0.12)',
                        border: i + 1 === currentRound ? `2px solid ${accentColor}` : '2px solid transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 800,
                        color: i + 1 < currentRound ? '#fff' : i + 1 === currentRound ? '#0f0f1a' : 'rgba(255,255,255,0.3)',
                        transition: 'all 0.3s',
                      }}>{i + 1}</div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Dots de progreso de ejercicios */}
            {phase !== 'prepare' && (
              <div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginBottom: 8, letterSpacing: 1 }}>
                  {currentBlock === 'warmup' ? 'CALENTAMIENTO' : currentBlock === 'cooldown' ? 'ENFRIAMIENTO' : 'EJERCICIOS'}
                </div>
                <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {blockExercises.map((ex, i) => (
                    <div key={ex.id} title={ex.name} style={{
                      width: 10, height: 10, borderRadius: '50%',
                      background: i < currentExerciseIndex ? accentColor
                        : i === currentExerciseIndex ? '#fff'
                        : 'rgba(255,255,255,0.15)',
                      transition: 'background 0.3s',
                    }} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
