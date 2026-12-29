import { useState } from 'react'
import { Exercise } from '../data/exercises'
import { ExerciseAnimation } from './ExerciseAnimation'

interface Props {
  exercise: Exercise
  compact?: boolean
}

export function VideoPlayer({ exercise, compact }: Props) {
  const [failed, setFailed] = useState(false)
  const maxH = compact ? 220 : 480

  if (exercise.videoSrc && !failed) {
    const isGif = exercise.videoSrc.toLowerCase().endsWith('.gif')
    // videoSrc starts with '/' — replace with BASE_URL so paths work in subdirectory deploys
    const resolvedSrc = import.meta.env.BASE_URL + exercise.videoSrc.replace(/^\//, '')
    return (
      <div style={{ width: '100%', maxHeight: maxH, borderRadius: 12, overflow: 'hidden', background: '#000', display: 'flex', justifyContent: 'center' }}>
        {isGif ? (
          <img
            key={resolvedSrc}
            src={resolvedSrc}
            alt={exercise.name}
            onError={() => setFailed(true)}
            style={{ maxWidth: '100%', maxHeight: maxH, display: 'block', objectFit: 'contain' }}
          />
        ) : (
          <video
            key={resolvedSrc}
            src={resolvedSrc}
            autoPlay loop muted playsInline
            onError={() => setFailed(true)}
            style={{ maxWidth: '100%', maxHeight: maxH, display: 'block' }}
          />
        )}
      </div>
    )
  }

  if (exercise.youtubeId) {
    return (
      <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: 12, overflow: 'hidden', background: '#000' }}>
        <iframe
          width="100%" height="100%"
          src={`https://www.youtube.com/embed/${exercise.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ border: 'none', display: 'block' }}
        />
      </div>
    )
  }

  return <ExerciseAnimation exercise={exercise} compact={compact} />
}
