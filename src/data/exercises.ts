export type DayType = 'cardio' | 'strength'

export interface Exercise {
  id: string
  name: string
  description: string
  tip: string
  videoSrc?: string
  youtubeId?: string
  muscles: string[]
}

export interface DayPlan {
  day: number
  type: DayType
  title: string
  subtitle: string
  exercises: Exercise[]
}

// Durations in seconds
export const PREPARE_DURATION = 5
export const WORK_DURATION = 45
export const WARMUP_WORK_DURATION = 40
export const COOLDOWN_WORK_DURATION = 40
export const REST_DURATION = 15
export const ROUNDS = 3

export const WARMUP_EXERCISES: Exercise[] = [
  {
    id: 'warmup-respiracion',
    name: 'Respiración Profunda + Giros de Hombros',
    videoSrc: '/videos/warmup-respiracion.gif',
    description: 'Inhala lento por la nariz levantando los hombros, exhala soltándolos hacia atrás y abajo. Haz círculos completos hacia adelante y hacia atrás.',
    tip: 'Comienza despacio. Este ejercicio activa la circulación y lubrica las articulaciones del hombro.',
    muscles: ['Hombros', 'Trapecio', 'Respiración'],
  },
  {
    id: 'warmup-marcha',
    name: 'Marcha en Sitio + Balanceo de Brazos',
    videoSrc: '/videos/warmup-marcha.gif',
    description: 'Sube las rodillas alternadamente al ritmo de un balanceo suave de brazos al frente. Comienza lento y aumenta el ritmo progresivamente.',
    tip: 'El balanceo de brazos debe ser relajado, no forzado. Siente cómo el cuerpo se va calentando.',
    muscles: ['Cuádriceps', 'Flexores de cadera', 'Cardiovascular'],
  },
  {
    id: 'warmup-giros',
    name: 'Giros de Torso + Estiramiento Lateral',
    videoSrc: '/videos/warmup-giros.gif',
    description: 'Gira el tronco suavemente de lado a lado con los brazos sueltos. Luego estira un brazo sobre la cabeza hacia el lado opuesto para abrir los costados.',
    tip: 'No fuerces el rango. La columna debe ir despertando progresivamente.',
    muscles: ['Oblicuos', 'Columna', 'Costados'],
  },
]

export const COOLDOWN_EXERCISES: Exercise[] = [
  {
    id: 'cooldown-arbol',
    name: 'Abrazar el Árbol (Tai Chi lento)',
    videoSrc: '/videos/cooldown-arbol.gif',
    description: 'Coloca los brazos como si abrazaras un árbol frente a ti, codos abajo, palmas hacia adentro. Cierra los ojos y respira profundo y lento.',
    tip: 'Visualiza que el movimiento de tu respiración mueve ligeramente los brazos. Deja que las pulsaciones bajen solas.',
    muscles: ['Hombros', 'Pecho', 'Respiración'],
  },
  {
    id: 'cooldown-pecho',
    name: 'Estiramiento de Pecho y Espalda',
    videoSrc: '/videos/cooldown-pecho.gif',
    description: 'Entrelaza las manos detrás de la espalda y abre el pecho hacia arriba. Luego redondea la espalda y lleva los brazos al frente entrelazados para estirar la espalda alta.',
    tip: 'Mantén cada posición 5 segundos. Libera la tensión acumulada en hombros durante la sesión.',
    muscles: ['Pectorales', 'Romboides', 'Trapecio'],
  },
  {
    id: 'cooldown-respiracion',
    name: 'Respiración Abdominal Profunda',
    videoSrc: '/videos/cooldown-respiracion.gif',
    description: 'Coloca una mano en el abdomen. Inhala 4 segundos llenando primero el vientre, luego el pecho. Exhala 6 segundos vaciando de arriba hacia abajo.',
    tip: 'Exhala más lento que inhalas — eso activa el sistema nervioso parasimpático y reduce el cortisol.',
    muscles: ['Diafragma', 'Core profundo', 'Sistema nervioso'],
  },
]

const CARDIO_DAYS: Exercise[] = [
  {
    id: 'marcha-poder',
    name: 'Marcha de Poder + Brazos Tai Chi',
    videoSrc: '/videos/marcha-poder.gif',
    description: 'Sube las rodillas lo más alto que puedas al ritmo rápido mientras empujas y jalas con ambos brazos al frente, como en "Empujar la Ola" pero a ritmo enérgico.',
    tip: 'Mantén el abdomen apretado todo el tiempo. Las rodillas deben llegar al menos a la altura de la cintura.',
    muscles: ['Cuádriceps', 'Abdomen', 'Hombros'],
  },
  {
    id: 'boxeo-silla',
    name: 'Boxeo en Silla (Estilo Tai Chi)',
    videoSrc: '/videos/boxeo-silla.gif',
    description: 'Gira el torso con fuerza lanzando golpes rápidos y controlados al frente alternando brazos. Mantén los codos cerca del cuerpo.',
    tip: 'El poder viene de la rotación del tronco, no solo del brazo. Activa pecho y espalda en cada golpe.',
    muscles: ['Pecho', 'Espalda', 'Oblicuos'],
  },
  {
    id: 'remo-talones',
    name: 'Remo Intenso + Elevación de Talones',
    videoSrc: '/videos/remo-talones.gif',
    description: 'Inclina el torso hacia adelante y atrás remando con fuerza con ambos brazos. Cada vez que jalas hacia atrás, aprieta el abdomen y sube ambos talones.',
    tip: 'El movimiento es continuo y fluido. No te detengas entre el remo y la elevación.',
    muscles: ['Espalda alta', 'Pantorrillas', 'Core'],
  },
  {
    id: 'codo-rodilla',
    name: 'Codo a Rodilla Opuesta',
    videoSrc: '/videos/codo-rodilla.gif',
    description: 'Lleva tu codo derecho hacia la rodilla izquierda levantando la pierna, luego alterna. Mantén un ritmo constante y controlado.',
    tip: 'El giro del torso debe ser pronunciado para activar toda la faja abdominal.',
    muscles: ['Recto abdominal', 'Oblicuos', 'Flexores de cadera'],
  },
  {
    id: 'separar-nubes',
    name: 'Separar las Nubes (Rápido)',
    videoSrc: '/videos/separar-nubes.gif',
    description: 'Abre los brazos hacia los lados y arriba con vigor mientras extiendes alternadamente una pierna hacia adelante con el talón al suelo.',
    tip: 'Movimiento clásico de Tai Chi ejecutado con más velocidad. Respira en cada apertura.',
    muscles: ['Hombros', 'Pecho', 'Cuádriceps'],
  },
  {
    id: 'jacks-sentado',
    name: 'Jacks Sentado (Sin Impacto)',
    videoSrc: '/videos/jacks-sentado.gif',
    description: 'Abre y cierra las piernas hacia los lados al mismo tiempo que subes y bajas los brazos por encima de la cabeza a ritmo ágil.',
    tip: 'Mantén los pies apoyados al abrir — sin saltos. El movimiento es amplio y coordinado.',
    muscles: ['Abductores', 'Hombros', 'Cardiovascular'],
  },
]

const STRENGTH_DAYS: Exercise[] = [
  {
    id: 'prensa-pecho',
    name: 'Prensa de Pecho en Silla',
    videoSrc: '/videos/prensa-pecho.gif',
    description: 'Sostén las botellas frente al pecho, empuja hacia el frente apretando los pectorales durante 1 segundo y regresa controladamente.',
    tip: 'Usa botellas de 500ml a 1L. La lentitud en el regreso quema más calorías.',
    muscles: ['Pectorales', 'Tríceps', 'Hombros anteriores'],
  },
  {
    id: 'abrazar-arbol-tension',
    name: 'Abrazar el Árbol con Tensión',
    videoSrc: '/videos/abrazar-arbol-tension.gif',
    description: 'Sostén las botellas con los brazos semiflexionados frente al pecho y junta las palmas haciendo fuerza una contra otra mientras haces ligeras torsiones de cintura.',
    tip: 'Esta es una contracción isométrica. Siente el trabajo en el pecho aunque no haya mucho movimiento.',
    muscles: ['Pectorales', 'Core', 'Hombros'],
  },
  {
    id: 'manos-nubes-peso',
    name: 'Manos como Nubes (con Peso)',
    videoSrc: '/videos/manos-nubes-peso.gif',
    description: 'Movimiento clásico de Tai Chi de lado a lado sosteniendo el peso a un ritmo un poco más ágil para fatigar hombros y abdomen.',
    tip: 'Sigue la mano con los ojos. El peso aumenta la dificultad sin cambiar la esencia del movimiento.',
    muscles: ['Hombros', 'Oblicuos', 'Core'],
  },
  {
    id: 'elevacion-rodillas-presion',
    name: 'Elevación de Rodillas con Presión',
    videoSrc: '/videos/elevacion-rodillas-presion.gif',
    description: 'Coloca tus manos sobre tus muslos. Empuja con las manos hacia abajo mientras intentas subir las rodillas hacia arriba. Fuerza isométrica abdominal.',
    tip: 'No hay movimiento visible, pero el trabajo muscular es intenso. Mantén la contracción 3 segundos por rep.',
    muscles: ['Recto abdominal', 'Flexores de cadera', 'Core profundo'],
  },
  {
    id: 'aperturas-pecho',
    name: 'Aperturas de Pecho (Pájaros)',
    videoSrc: '/videos/aperturas-pecho.gif',
    description: 'Inclina ligeramente la espalda recta hacia adelante y abre los brazos hacia los lados juntando los omóplatos.',
    tip: 'Imagina que sostienes algo entre los omóplatos. Mantén la apertura 1 segundo antes de cerrar.',
    muscles: ['Romboides', 'Trapecio', 'Pectorales (estiramiento)'],
  },
  {
    id: 'torcer-empujar',
    name: 'Torcer el Tronco y Empujar',
    videoSrc: '/videos/empuje-rotacional.gif',
    description: 'Gira la cintura con rapidez hacia un lado y empuja el peso hacia adelante. Vuelve al centro y repite al otro lado.',
    tip: 'El giro viene de la cintura, no de los hombros. Exhala al empujar para activar el core.',
    muscles: ['Oblicuos', 'Hombros', 'Core'],
  },
]

// ─── Rutinas por día ─────────────────────────────────────────────────────────
// Cada día tiene su propio array. Para personalizar un día específico,
// edita solo su lista sin afectar a los demás.

const LUNES_EXERCISES: Exercise[] = [...CARDIO_DAYS]
const MARTES_EXERCISES: Exercise[] = [...STRENGTH_DAYS]
const MIERCOLES_EXERCISES: Exercise[] = [...CARDIO_DAYS]
const JUEVES_EXERCISES: Exercise[] = [...STRENGTH_DAYS]
const VIERNES_EXERCISES: Exercise[] = [...CARDIO_DAYS]
const SABADO_EXERCISES: Exercise[] = [...STRENGTH_DAYS]

export const WEEKLY_PLAN: DayPlan[] = [
  { day: 1, type: 'cardio',    title: 'Lunes',    subtitle: 'Cardio Fluido y Abdomen', exercises: LUNES_EXERCISES    },
  { day: 2, type: 'strength',  title: 'Martes',   subtitle: 'Fuerza y Tensión',        exercises: MARTES_EXERCISES   },
  { day: 3, type: 'cardio',    title: 'Miércoles', subtitle: 'Cardio Fluido y Abdomen', exercises: MIERCOLES_EXERCISES },
  { day: 4, type: 'strength',  title: 'Jueves',   subtitle: 'Fuerza y Tensión',        exercises: JUEVES_EXERCISES   },
  { day: 5, type: 'cardio',    title: 'Viernes',  subtitle: 'Cardio Fluido y Abdomen', exercises: VIERNES_EXERCISES  },
  { day: 6, type: 'strength',  title: 'Sábado',   subtitle: 'Fuerza y Tensión',        exercises: SABADO_EXERCISES   },
]
