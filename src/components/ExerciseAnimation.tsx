import { type Exercise } from '../data/exercises'

interface Props {
  exercise: Exercise
  compact?: boolean
}

// ── Colores ──────────────────────────────────────────────────────────────────
const CHAIR  = 'rgba(255,255,255,0.18)'
const BODY   = 'rgba(226,232,240,0.88)'
const JOINT  = '#7dd3fc'
const ACCENT = '#7dd3fc'

// ── Tipos ────────────────────────────────────────────────────────────────────
interface PartAnim {
  animation: string
  transformOrigin: string
}
interface AnimDef {
  keyframes: string
  speed: number          // segundos
  torso?:       PartAnim
  leftArm?:     PartAnim
  leftForearm?: PartAnim
  rightArm?:    PartAnim
  rightForearm?:PartAnim
  leftLeg?:     PartAnim
  leftShin?:    PartAnim
  rightLeg?:    PartAnim
  rightShin?:   PartAnim
  shoulders?:   PartAnim // para subir/bajar hombros
}

// ── Diccionario de animaciones ────────────────────────────────────────────────
// Coordenadas clave dentro del viewBox "0 0 180 255":
//   hombro izq: (60,76)   hombro der: (120,76)
//   codo izq:   (50,112)  codo der:   (130,112)
//   cadera:     (90,152)  — pivot de torso
//   cadera izq: (78,152)  cadera der: (102,152)
//   rodilla izq:(70,196)  rodilla der:(110,196)

const ANIMS: Record<string, AnimDef> = {

  // ── Calentamiento ──────────────────────────────────────────────────────────

  'warmup-respiracion': {
    speed: 2.2,
    keyframes: `
      @keyframes wr-shoulders { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
      @keyframes wr-armL      { 0%,100%{transform:rotate(0deg)}  50%{transform:rotate(-30deg)} }
      @keyframes wr-armR      { 0%,100%{transform:rotate(0deg)}  50%{transform:rotate(30deg)} }
    `,
    shoulders: { animation: 'wr-shoulders', transformOrigin: '90px 76px' },
    leftArm:   { animation: 'wr-armL',      transformOrigin: '60px 76px' },
    rightArm:  { animation: 'wr-armR',      transformOrigin: '120px 76px' },
  },

  'warmup-marcha': {
    speed: 0.9,
    keyframes: `
      @keyframes wm-legL { 0%,49%,100%{transform:rotate(0deg)} 25%{transform:rotate(-38deg)} }
      @keyframes wm-legR { 0%,50%,100%{transform:rotate(-38deg)} 75%{transform:rotate(0deg)} }
      @keyframes wm-armL { 0%,49%,100%{transform:rotate(0deg)} 25%{transform:rotate(28deg)} }
      @keyframes wm-armR { 0%,50%,100%{transform:rotate(28deg)} 75%{transform:rotate(0deg)} }
    `,
    leftLeg:  { animation: 'wm-legL', transformOrigin: '78px 152px' },
    rightLeg: { animation: 'wm-legR', transformOrigin: '102px 152px' },
    leftArm:  { animation: 'wm-armR', transformOrigin: '60px 76px' },   // en oposición
    rightArm: { animation: 'wm-armL', transformOrigin: '120px 76px' },
  },

  'warmup-giros': {
    speed: 1.8,
    keyframes: `
      @keyframes wg-torso { 0%,100%{transform:rotate(-20deg)} 50%{transform:rotate(20deg)} }
    `,
    torso: { animation: 'wg-torso', transformOrigin: '90px 152px' },
  },

  // ── Enfriamiento ───────────────────────────────────────────────────────────

  'cooldown-arbol': {
    speed: 3,
    keyframes: `
      @keyframes ca-armL { 0%,100%{transform:rotate(-50deg)} 50%{transform:rotate(-55deg)} }
      @keyframes ca-armR { 0%,100%{transform:rotate(50deg)}  50%{transform:rotate(55deg)} }
      @keyframes ca-fore { 0%,100%{transform:rotate(80deg)}  50%{transform:rotate(85deg)} }
    `,
    leftArm:      { animation: 'ca-armL', transformOrigin: '60px 76px' },
    rightArm:     { animation: 'ca-armR', transformOrigin: '120px 76px' },
    leftForearm:  { animation: 'ca-fore', transformOrigin: '50px 112px' },
    rightForearm: { animation: 'ca-fore', transformOrigin: '130px 112px' },
  },

  'cooldown-pecho': {
    speed: 2.5,
    keyframes: `
      @keyframes cp-armL { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-55deg)} }
      @keyframes cp-armR { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(55deg)} }
    `,
    leftArm:  { animation: 'cp-armL', transformOrigin: '60px 76px' },
    rightArm: { animation: 'cp-armR', transformOrigin: '120px 76px' },
  },

  'cooldown-respiracion': {
    speed: 4,
    keyframes: `
      @keyframes cr-torso { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.04)} }
      @keyframes cr-armR  { 0%,100%{transform:rotate(5deg)} 50%{transform:rotate(2deg)} }
    `,
    torso:    { animation: 'cr-torso', transformOrigin: '90px 152px' },
    rightArm: { animation: 'cr-armR',  transformOrigin: '120px 76px' },
  },

  // ── Cardio ─────────────────────────────────────────────────────────────────

  'marcha-poder': {
    speed: 0.7,
    keyframes: `
      @keyframes mp-legL { 0%,49%,100%{transform:rotate(0deg)} 25%{transform:rotate(-55deg)} }
      @keyframes mp-legR { 0%,50%,100%{transform:rotate(-55deg)} 75%{transform:rotate(0deg)} }
      @keyframes mp-armL { 0%,49%,100%{transform:rotate(30deg)} 25%{transform:rotate(-30deg)} }
      @keyframes mp-armR { 0%,50%,100%{transform:rotate(-30deg)} 75%{transform:rotate(30deg)} }
    `,
    leftLeg:  { animation: 'mp-legL', transformOrigin: '78px 152px' },
    rightLeg: { animation: 'mp-legR', transformOrigin: '102px 152px' },
    leftArm:  { animation: 'mp-armL', transformOrigin: '60px 76px' },
    rightArm: { animation: 'mp-armR', transformOrigin: '120px 76px' },
  },

  'boxeo-silla': {
    speed: 0.85,
    keyframes: `
      @keyframes bs-torso { 0%,100%{transform:rotate(-18deg)} 50%{transform:rotate(18deg)} }
      @keyframes bs-armL  { 0%,49%,100%{transform:rotate(0deg)} 25%{transform:rotate(-55deg)} }
      @keyframes bs-armR  { 0%,50%,100%{transform:rotate(-55deg)} 75%{transform:rotate(0deg)} }
      @keyframes bs-foreL { 0%,49%,100%{transform:rotate(0deg)}  25%{transform:rotate(10deg)} }
      @keyframes bs-foreR { 0%,50%,100%{transform:rotate(10deg)} 75%{transform:rotate(0deg)} }
    `,
    torso:        { animation: 'bs-torso', transformOrigin: '90px 152px' },
    leftArm:      { animation: 'bs-armL',  transformOrigin: '60px 76px' },
    rightArm:     { animation: 'bs-armR',  transformOrigin: '120px 76px' },
    leftForearm:  { animation: 'bs-foreL', transformOrigin: '50px 112px' },
    rightForearm: { animation: 'bs-foreR', transformOrigin: '130px 112px' },
  },

  'remo-talones': {
    speed: 1.4,
    keyframes: `
      @keyframes rt-torso { 0%,100%{transform:rotate(12deg)} 50%{transform:rotate(-8deg)} }
      @keyframes rt-armL  { 0%,100%{transform:rotate(-40deg)} 50%{transform:rotate(20deg)} }
      @keyframes rt-armR  { 0%,100%{transform:rotate(40deg)}  50%{transform:rotate(-20deg)} }
      @keyframes rt-shinL { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(-28deg)} }
      @keyframes rt-shinR { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(-28deg)} }
    `,
    torso:     { animation: 'rt-torso', transformOrigin: '90px 152px' },
    leftArm:   { animation: 'rt-armL',  transformOrigin: '60px 76px' },
    rightArm:  { animation: 'rt-armR',  transformOrigin: '120px 76px' },
    leftShin:  { animation: 'rt-shinL', transformOrigin: '70px 196px' },
    rightShin: { animation: 'rt-shinR', transformOrigin: '110px 196px' },
  },

  'codo-rodilla': {
    speed: 1,
    keyframes: `
      @keyframes ck-armL  { 0%,49%,100%{transform:rotate(0deg)}   25%{transform:rotate(50deg)} }
      @keyframes ck-armR  { 0%,50%,100%{transform:rotate(50deg)}  75%{transform:rotate(0deg)} }
      @keyframes ck-legL  { 0%,49%,100%{transform:rotate(0deg)}   25%{transform:rotate(-45deg)} }
      @keyframes ck-legR  { 0%,50%,100%{transform:rotate(-45deg)} 75%{transform:rotate(0deg)} }
    `,
    leftArm:  { animation: 'ck-armR', transformOrigin: '60px 76px' },   // codo der va a rodilla izq
    rightArm: { animation: 'ck-armL', transformOrigin: '120px 76px' },
    leftLeg:  { animation: 'ck-legR', transformOrigin: '78px 152px' },
    rightLeg: { animation: 'ck-legL', transformOrigin: '102px 152px' },
  },

  'separar-nubes': {
    speed: 1.6,
    keyframes: `
      @keyframes sn-armL  { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(-75deg)} }
      @keyframes sn-armR  { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(75deg)} }
      @keyframes sn-legL  { 0%,49%,100%{transform:rotate(0deg)} 25%{transform:rotate(28deg)} }
      @keyframes sn-legR  { 0%,50%,100%{transform:rotate(28deg)} 75%{transform:rotate(0deg)} }
    `,
    leftArm:  { animation: 'sn-armL', transformOrigin: '60px 76px' },
    rightArm: { animation: 'sn-armR', transformOrigin: '120px 76px' },
    leftLeg:  { animation: 'sn-legL', transformOrigin: '78px 152px' },
    rightLeg: { animation: 'sn-legR', transformOrigin: '102px 152px' },
  },

  'jacks-sentado': {
    speed: 0.75,
    keyframes: `
      @keyframes js-armL { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(-80deg)} }
      @keyframes js-armR { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(80deg)} }
      @keyframes js-legL { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(32deg)} }
      @keyframes js-legR { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(-32deg)} }
    `,
    leftArm:  { animation: 'js-armL', transformOrigin: '60px 76px' },
    rightArm: { animation: 'js-armR', transformOrigin: '120px 76px' },
    leftLeg:  { animation: 'js-legL', transformOrigin: '78px 152px' },
    rightLeg: { animation: 'js-legR', transformOrigin: '102px 152px' },
  },

  // ── Fuerza ─────────────────────────────────────────────────────────────────

  'prensa-pecho': {
    speed: 1.5,
    keyframes: `
      @keyframes pp-armL  { 0%,100%{transform:rotate(0deg)}  50%{transform:rotate(-50deg)} }
      @keyframes pp-armR  { 0%,100%{transform:rotate(0deg)}  50%{transform:rotate(50deg)} }
      @keyframes pp-foreL { 0%,100%{transform:rotate(0deg)}  50%{transform:rotate(55deg)} }
      @keyframes pp-foreR { 0%,100%{transform:rotate(0deg)}  50%{transform:rotate(-55deg)} }
    `,
    leftArm:      { animation: 'pp-armL',  transformOrigin: '60px 76px' },
    rightArm:     { animation: 'pp-armR',  transformOrigin: '120px 76px' },
    leftForearm:  { animation: 'pp-foreL', transformOrigin: '50px 112px' },
    rightForearm: { animation: 'pp-foreR', transformOrigin: '130px 112px' },
  },

  'abrazar-arbol-tension': {
    speed: 2,
    keyframes: `
      @keyframes aa-torso { 0%,100%{transform:rotate(-16deg)} 50%{transform:rotate(16deg)} }
      @keyframes aa-armL  { 0%,100%{transform:rotate(-48deg)} 50%{transform:rotate(-52deg)} }
      @keyframes aa-armR  { 0%,100%{transform:rotate(48deg)}  50%{transform:rotate(52deg)} }
      @keyframes aa-fore  { 0%,100%{transform:rotate(78deg)}  50%{transform:rotate(82deg)} }
    `,
    torso:        { animation: 'aa-torso', transformOrigin: '90px 152px' },
    leftArm:      { animation: 'aa-armL',  transformOrigin: '60px 76px' },
    rightArm:     { animation: 'aa-armR',  transformOrigin: '120px 76px' },
    leftForearm:  { animation: 'aa-fore',  transformOrigin: '50px 112px' },
    rightForearm: { animation: 'aa-fore',  transformOrigin: '130px 112px' },
  },

  'manos-nubes-peso': {
    speed: 2.2,
    keyframes: `
      @keyframes mn-torso { 0%,100%{transform:rotate(-12deg)} 50%{transform:rotate(12deg)} }
      @keyframes mn-armL  { 0%,100%{transform:rotate(-20deg)} 50%{transform:rotate(20deg)} }
      @keyframes mn-armR  { 0%,100%{transform:rotate(-20deg)} 50%{transform:rotate(20deg)} }
    `,
    torso:    { animation: 'mn-torso', transformOrigin: '90px 152px' },
    leftArm:  { animation: 'mn-armL',  transformOrigin: '60px 76px' },
    rightArm: { animation: 'mn-armR',  transformOrigin: '120px 76px' },
  },

  'elevacion-rodillas-presion': {
    speed: 1.8,
    keyframes: `
      @keyframes er-legL  { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-18deg)} }
      @keyframes er-legR  { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-18deg)} }
      @keyframes er-armL  { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(12deg)} }
      @keyframes er-armR  { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-12deg)} }
    `,
    leftLeg:  { animation: 'er-legL', transformOrigin: '78px 152px' },
    rightLeg: { animation: 'er-legR', transformOrigin: '102px 152px' },
    leftArm:  { animation: 'er-armL', transformOrigin: '60px 76px' },
    rightArm: { animation: 'er-armR', transformOrigin: '120px 76px' },
  },

  'aperturas-pecho': {
    speed: 1.6,
    keyframes: `
      @keyframes ap-armL  { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(-85deg)} }
      @keyframes ap-armR  { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(85deg)} }
      @keyframes ap-foreL { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(20deg)} }
      @keyframes ap-foreR { 0%,100%{transform:rotate(0deg)}   50%{transform:rotate(-20deg)} }
    `,
    leftArm:      { animation: 'ap-armL',  transformOrigin: '60px 76px' },
    rightArm:     { animation: 'ap-armR',  transformOrigin: '120px 76px' },
    leftForearm:  { animation: 'ap-foreL', transformOrigin: '50px 112px' },
    rightForearm: { animation: 'ap-foreR', transformOrigin: '130px 112px' },
  },

  'torcer-empujar': {
    speed: 1.1,
    keyframes: `
      @keyframes te-torso { 0%,100%{transform:rotate(-22deg)} 50%{transform:rotate(22deg)} }
      @keyframes te-armL  { 0%,49%,100%{transform:rotate(-10deg)} 25%{transform:rotate(-65deg)} }
      @keyframes te-armR  { 0%,50%,100%{transform:rotate(-65deg)} 75%{transform:rotate(-10deg)} }
    `,
    torso:    { animation: 'te-torso', transformOrigin: '90px 152px' },
    leftArm:  { animation: 'te-armL',  transformOrigin: '60px 76px' },
    rightArm: { animation: 'te-armR',  transformOrigin: '120px 76px' },
  },

  // ── Default ────────────────────────────────────────────────────────────────
  default: {
    speed: 2.5,
    keyframes: `
      @keyframes def-arms { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-15deg)} }
    `,
    leftArm:  { animation: 'def-arms', transformOrigin: '60px 76px' },
    rightArm: { animation: 'def-arms', transformOrigin: '120px 76px' },
  },
}

// ── Helpers SVG ───────────────────────────────────────────────────────────────

const sw = { strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

function animStyle(def: PartAnim | undefined, speed: number): React.CSSProperties {
  if (!def) return {}
  return {
    animation: `${def.animation} ${speed}s ease-in-out infinite`,
    transformOrigin: def.transformOrigin,
    transformBox: 'fill-box',   // fallback para algunos browsers
  } as React.CSSProperties
}

// ── Componente principal ──────────────────────────────────────────────────────

export function ExerciseAnimation({ exercise, compact }: Props) {
  const cfg = ANIMS[exercise.id] ?? ANIMS.default
  const anim = (part: keyof Omit<AnimDef, 'keyframes' | 'speed'>) =>
    animStyle(cfg[part] as PartAnim | undefined, cfg.speed)

  const height = compact ? 190 : 380

  return (
    <div style={{
      width: '100%',
      height,
      borderRadius: 12,
      background: 'linear-gradient(135deg, #1a2744 0%, #0d1829 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    }}>
      <style>{cfg.keyframes}</style>

      <svg
        viewBox="0 0 180 255"
        style={{ height: compact ? 165 : 330, width: 'auto' }}
        aria-label={exercise.name}
      >
        {/* ── Silla ─────────────────────────────────────────── */}
        <g stroke={CHAIR} fill="none" {...sw}>
          {/* asiento */}
          <rect x="22" y="150" width="136" height="9" rx="4" strokeWidth="2.5" />
          {/* respaldo superior */}
          <line x1="26" y1="70" x2="154" y2="70" strokeWidth="2.5" />
          {/* soportes laterales del respaldo */}
          <line x1="28"  y1="70" x2="28"  y2="159" strokeWidth="2.5" />
          <line x1="152" y1="70" x2="152" y2="159" strokeWidth="2.5" />
          {/* patas delanteras */}
          <line x1="40"  y1="159" x2="40"  y2="248" strokeWidth="2.5" />
          <line x1="140" y1="159" x2="140" y2="248" strokeWidth="2.5" />
        </g>

        {/* ── Torso (rota en caderas) ────────────────────────── */}
        <g style={anim('torso')}>
          {/* columna */}
          <line x1="90" y1="68" x2="90" y2="150" stroke={BODY} strokeWidth="3.5" {...sw} />
          {/* hombros */}
          <g style={anim('shoulders')}>
            <line x1="60" y1="80" x2="120" y2="80" stroke={BODY} strokeWidth="3.5" {...sw} />
            {/* círculos de hombro */}
            <circle cx="60"  cy="80" r="3.5" fill={JOINT} />
            <circle cx="120" cy="80" r="3.5" fill={JOINT} />
          </g>

          {/* cuello + cabeza */}
          <line x1="90" y1="68" x2="90" y2="56" stroke={BODY} strokeWidth="3" {...sw} />
          <circle cx="90" cy="42" r="16" fill="none" stroke={BODY} strokeWidth="3" />

          {/* ── Brazo izquierdo ──────────────────────────────── */}
          <g style={anim('leftArm')}>
            <line x1="60" y1="80" x2="50" y2="114" stroke={ACCENT} strokeWidth="3" {...sw} />
            <circle cx="50" cy="114" r="3" fill={JOINT} />
            <g style={anim('leftForearm')}>
              <line x1="50" y1="114" x2="46" y2="150" stroke={ACCENT} strokeWidth="2.5" {...sw} />
            </g>
          </g>

          {/* ── Brazo derecho ────────────────────────────────── */}
          <g style={anim('rightArm')}>
            <line x1="120" y1="80" x2="130" y2="114" stroke={ACCENT} strokeWidth="3" {...sw} />
            <circle cx="130" cy="114" r="3" fill={JOINT} />
            <g style={anim('rightForearm')}>
              <line x1="130" y1="114" x2="134" y2="150" stroke={ACCENT} strokeWidth="2.5" {...sw} />
            </g>
          </g>
        </g>

        {/* ── Cadera / punto de unión ───────────────────────── */}
        <line x1="76" y1="150" x2="104" y2="150" stroke={BODY} strokeWidth="3.5" {...sw} />

        {/* ── Pierna izquierda ─────────────────────────────── */}
        <g style={anim('leftLeg')}>
          <line x1="78" y1="150" x2="70" y2="196" stroke={BODY} strokeWidth="3.5" {...sw} />
          <circle cx="70" cy="196" r="3.5" fill={JOINT} />
          <g style={anim('leftShin')}>
            <line x1="70" y1="196" x2="70" y2="240" stroke={BODY} strokeWidth="3" {...sw} />
            <line x1="54" y1="240" x2="86" y2="240" stroke={BODY} strokeWidth="3" {...sw} />
          </g>
        </g>

        {/* ── Pierna derecha ───────────────────────────────── */}
        <g style={anim('rightLeg')}>
          <line x1="102" y1="150" x2="110" y2="196" stroke={BODY} strokeWidth="3.5" {...sw} />
          <circle cx="110" cy="196" r="3.5" fill={JOINT} />
          <g style={anim('rightShin')}>
            <line x1="110" y1="196" x2="110" y2="240" stroke={BODY} strokeWidth="3" {...sw} />
            <line x1="94"  y1="240" x2="126" y2="240" stroke={BODY} strokeWidth="3" {...sw} />
          </g>
        </g>
      </svg>
    </div>
  )
}
