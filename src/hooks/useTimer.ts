import { useEffect, useRef, useCallback } from 'react'
import { useWorkoutStore, WorkoutBlock } from '../store/workoutStore'
import {
  PREPARE_DURATION, WORK_DURATION, WARMUP_WORK_DURATION, COOLDOWN_WORK_DURATION,
  REST_DURATION, ROUNDS, WEEKLY_PLAN,
  WARMUP_EXERCISES, COOLDOWN_EXERCISES, Exercise,
} from '../data/exercises'

// Singleton AudioContext — iOS suspende un contexto nuevo sin gesto previo
let _ctx: AudioContext | null = null
function getCtx(): AudioContext | null {
  try {
    if (!_ctx) _ctx = new AudioContext()
    if (_ctx.state === 'suspended') _ctx.resume()
    return _ctx
  } catch { return null }
}
// Desbloquear en el primer tap del usuario
if (typeof window !== 'undefined') {
  const unlock = () => { getCtx(); window.removeEventListener('touchstart', unlock) }
  window.addEventListener('touchstart', unlock, { once: true })
}

function beep(freq: number, duration: number, vol = 0.3) {
  try {
    const ctx = getCtx()
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = freq
    gain.gain.setValueAtTime(vol, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    osc.start()
    osc.stop(ctx.currentTime + duration)
  } catch { /* silently ignore */ }
}

function tick() { beep(1200, 0.06, 0.15) }
function countdown() { beep(1050, 0.12, 0.3) }

function getBlockExercises(block: WorkoutBlock, dayIndex: number): Exercise[] {
  if (block === 'warmup') return WARMUP_EXERCISES
  if (block === 'cooldown') return COOLDOWN_EXERCISES
  return WEEKLY_PLAN[dayIndex].exercises
}

function getBlockRounds(block: WorkoutBlock): number {
  return block === 'main' ? ROUNDS : 1
}

function getWorkDuration(block: WorkoutBlock): number {
  if (block === 'main') return WORK_DURATION
  if (block === 'warmup') return WARMUP_WORK_DURATION
  return COOLDOWN_WORK_DURATION
}

export function useBlockExercises() {
  const { currentBlock, currentDay } = useWorkoutStore()
  return getBlockExercises(currentBlock, currentDay - 1)
}

export function useTimer() {
  const {
    phase, secondsLeft, isRunning,
    currentRound, currentExerciseIndex, currentDay, currentBlock,
    setPhase, setSecondsLeft, setRunning, setBlock,
    nextExercise, nextRound, sessionStartTime,
  } = useWorkoutStore()

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const advance = useCallback(() => {
    const dayIndex = currentDay - 1
    const blockExercises = getBlockExercises(currentBlock, dayIndex)
    const blockRounds = getBlockRounds(currentBlock)
    const workDur = getWorkDuration(currentBlock)

    if (phase === 'prepare') {
      beep(880, 0.2)
      setPhase('work')
      setSecondsLeft(workDur)

    } else if (phase === 'work') {
      beep(660, 0.1)
      setPhase('rest')
      setSecondsLeft(REST_DURATION)

    } else if (phase === 'rest') {
      const isLastExercise = currentExerciseIndex >= blockExercises.length - 1
      const isLastRound = currentRound >= blockRounds

      if (!isLastExercise) {
        nextExercise()
        setPhase('prepare')
        setSecondsLeft(PREPARE_DURATION)
      } else if (!isLastRound) {
        nextRound()
        setPhase('prepare')
        setSecondsLeft(PREPARE_DURATION)
      } else {
        if (currentBlock === 'warmup') {
          beep(550, 0.15)
          useWorkoutStore.setState({ currentBlock: 'main', currentRound: 1, currentExerciseIndex: 0, phase: 'preview', isRunning: false })
        } else if (currentBlock === 'main') {
          beep(550, 0.15)
          useWorkoutStore.setState({ currentBlock: 'cooldown', currentRound: 1, currentExerciseIndex: 0, phase: 'preview', isRunning: false })
        } else {
          // cooldown done → store duration, wait for explicit "close day"
          beep(880, 0.3)
          setTimeout(() => beep(1100, 0.3), 300)
          const dur = sessionStartTime ? Math.round((Date.now() - sessionStartTime) / 60000) : 25
          useWorkoutStore.setState({ pendingSessionDuration: dur, phase: 'complete', isRunning: false })
        }
      }
    }
  }, [
    phase, currentRound, currentExerciseIndex, currentDay, currentBlock, sessionStartTime,
    setPhase, setSecondsLeft, setRunning, setBlock,
    nextExercise, nextRound,
  ])

  useEffect(() => {
    if (!isRunning || phase === 'idle' || phase === 'complete' || phase === 'preview') {
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = setInterval(() => {
      const next = Math.max(0, secondsLeft - 1)
      setSecondsLeft(next)
      if (phase === 'prepare' && next > 0) tick()
      if (phase === 'work' && next <= 5 && next > 0) countdown()
      if (secondsLeft <= 1) advance()
    }, 1000)

    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isRunning, phase, secondsLeft, advance, setSecondsLeft])

  const toggle = useCallback(() => setRunning(!isRunning), [isRunning, setRunning])
  const skip = useCallback(() => advance(), [advance])

  const phaseDuration = (() => {
    if (phase === 'prepare') return PREPARE_DURATION
    if (phase === 'work') return getWorkDuration(currentBlock)
    if (phase === 'rest') return REST_DURATION
    return 0
  })()

  const progress = phaseDuration > 0 ? 1 - secondsLeft / phaseDuration : 0

  return { toggle, skip, progress }
}
