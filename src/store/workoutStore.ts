import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PREPARE_DURATION } from '../data/exercises'

export type WorkoutBlock = 'warmup' | 'main' | 'cooldown'
export type WorkoutPhase = 'idle' | 'preview' | 'prepare' | 'work' | 'rest' | 'complete'

export interface CompletedSession {
  date: string
  day: number
  durationMin: number
}

export interface PostponedDay {
  date: string
  planDay: number
}

interface WorkoutState {
  currentDay: number
  currentBlock: WorkoutBlock
  currentRound: number
  currentExerciseIndex: number
  phase: WorkoutPhase
  secondsLeft: number
  isRunning: boolean
  sessionStartTime: number | null
  pendingSessionDuration: number | null

  completedSessions: CompletedSession[]
  postponedDays: PostponedDay[]
  currentStreak: number

  setDay: (day: number) => void
  setBlock: (block: WorkoutBlock) => void
  setPhase: (phase: WorkoutPhase) => void
  setSecondsLeft: (s: number) => void
  setRunning: (v: boolean) => void
  nextExercise: () => void
  nextRound: () => void
  startSession: (day: number) => void
  beginBlock: () => void
  resetSession: () => void
  completeSession: (day: number, durationMin: number) => void
  postponeDay: (planDay: number) => void
}

function computeStreak(sessions: CompletedSession[]): number {
  const todayStr = new Date().toISOString().slice(0, 10)
  const todayDone = sessions.some(s => s.date === todayStr)
  let streak = todayDone ? 1 : 0
  for (let i = 1; i <= 90; i++) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    if (d.getDay() === 0) continue // skip Sundays
    const ds = d.toISOString().slice(0, 10)
    if (sessions.some(s => s.date === ds)) streak++
    else break
  }
  return streak
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      currentDay: 1,
      currentBlock: 'warmup',
      currentRound: 1,
      currentExerciseIndex: 0,
      phase: 'idle',
      secondsLeft: PREPARE_DURATION,
      isRunning: false,
      sessionStartTime: null,
      pendingSessionDuration: null,
      completedSessions: [],
      postponedDays: [],
      currentStreak: 0,

      setDay: (day) => set({ currentDay: day }),
      setBlock: (block) => set({ currentBlock: block }),
      setPhase: (phase) => set({ phase }),
      setSecondsLeft: (s) => set({ secondsLeft: s }),
      setRunning: (v) => set({ isRunning: v }),

      nextExercise: () => {
        const { currentExerciseIndex } = get()
        set({ currentExerciseIndex: currentExerciseIndex + 1 })
      },

      nextRound: () => {
        const { currentRound } = get()
        set({ currentRound: currentRound + 1, currentExerciseIndex: 0 })
      },

      startSession: (day) => set({
        currentDay: day,
        currentBlock: 'warmup',
        currentRound: 1,
        currentExerciseIndex: 0,
        phase: 'preview',
        isRunning: false,
        sessionStartTime: null,
        pendingSessionDuration: null,
      }),

      beginBlock: () => set({
        phase: 'prepare',
        secondsLeft: PREPARE_DURATION,
        isRunning: true,
        sessionStartTime: get().sessionStartTime ?? Date.now(),
      }),

      resetSession: () => set({
        currentBlock: 'warmup',
        currentRound: 1,
        currentExerciseIndex: 0,
        phase: 'idle',
        isRunning: false,
        sessionStartTime: null,
        pendingSessionDuration: null,
      }),

      completeSession: (day, durationMin) => {
        const { completedSessions } = get()
        const today = new Date().toISOString().slice(0, 10)
        const alreadyDone = completedSessions.some(s => s.date === today && s.day === day)
        if (alreadyDone) return
        const newSessions = [...completedSessions, { date: today, day, durationMin }]
        set({ completedSessions: newSessions, currentStreak: computeStreak(newSessions) })
      },

      postponeDay: (planDay) => {
        const { postponedDays } = get()
        const today = new Date().toISOString().slice(0, 10)
        const already = postponedDays.some(p => p.date === today)
        if (already) return
        set({ postponedDays: [...postponedDays, { date: today, planDay }] })
      },
    }),
    { name: 'taichi-workout' }
  )
)
