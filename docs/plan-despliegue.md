# Plan de Despliegue — Tai Chi en Silla

Objetivo: publicar la app como PWA instalable en el móvil, con soporte offline.

**URL en producción:** `https://gormazabal.github.io/taichi-app/`

---

## Estado actual

| Item | Estado |
|------|--------|
| `vite-plugin-pwa` configurado en `vite.config.ts` | ✅ |
| Iconos `icon-192.png` / `icon-512.png` en `public/` | ✅ generados con script Node.js |
| `apple-touch-icon` en `index.html` | ✅ |
| `start_url` correcto para GitHub Pages (`/taichi-app/`) | ✅ |
| Rutas de GIFs corregidas para subdirectorio | ✅ |
| Build de producción (`npm run build`) | ✅ |
| Hosting en GitHub Pages | ✅ rama `gh-pages`, repo público |
| PWA instalable en iOS (Safari) | ✅ |
| Soporte offline (Service Worker Workbox) | ✅ |

---

## Cómo redesplegar

```bash
npm run deploy
```

Este comando ejecuta `predeploy` (build) y luego publica `dist/` en la rama `gh-pages`.
GitHub Pages sirve la nueva versión en ~1-2 minutos.

---

## Decisiones de arquitectura

### `vite.config.ts`

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/taichi-app/',   // necesario para GitHub Pages en subdirectorio
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['vite.svg', 'videos/**/*'],
      manifest: {
        name: 'Tai Chi en Silla',
        short_name: 'TaiChi',
        start_url: '/taichi-app/',   // debe coincidir con base
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#1a1a2e',
        background_color: '#0f0f1a',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,gif}'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,  // GIFs superan el límite por defecto de 2 MB
      },
    }),
  ],
})
```

### Polyfill de `crypto` para Node.js 18

`workbox-build` usa `serialize-javascript` que requiere `globalThis.crypto`, no disponible
como global en Node.js 18 sin flag especial. Solución: preload en `scripts/crypto-polyfill.cjs`
inyectado en el script `build` de `package.json`:

```json
"build": "tsc -b && node --require ./scripts/crypto-polyfill.cjs node_modules/.bin/vite build"
```

### Rutas de GIFs

Los `videoSrc` en `exercises.ts` usan rutas absolutas (`/videos/x.gif`). Con `base: '/taichi-app/'`
esas rutas apuntarían a la raíz del dominio en vez del subdirectorio. El fix está en `VideoPlayer.tsx`:

```ts
const resolvedSrc = import.meta.env.BASE_URL + exercise.videoSrc.replace(/^\//, '')
```

### `apple-touch-icon`

iOS Safari no usa los iconos del manifest para la pantalla de inicio — requiere la etiqueta
`<link rel="apple-touch-icon">` en el HTML. Sin esto el ícono aparece como captura de pantalla.

### Un solo `<link rel="manifest">`

El `public/manifest.json` original fue eliminado. Vite-plugin-pwa genera `manifest.webmanifest`
automáticamente; tener dos manifests en el HTML causaba que iOS usara el primero (con
`start_url: "/"` incorrecto).

---

## Instalar en el móvil

### iOS (Safari) — único método válido
1. Abrir `https://gormazabal.github.io/taichi-app/` en **Safari** (Chrome en iOS no puede instalar PWAs)
2. Tocar el botón Compartir (□↑) en la barra inferior
3. Desplazarse y tocar **"Añadir a pantalla de inicio"**
4. Confirmar y tocar **"Añadir"**

> Si la app ya estaba instalada con una versión anterior: eliminarla primero desde la pantalla de inicio
> (mantener presionado → Eliminar app) y volver a instalar.

### Android (Chrome)
1. Abrir la URL en Chrome
2. Aparece banner automático o menú (⋮) → "Instalar app"

---

## Verificar funcionamiento offline

1. Instalar la app en el móvil
2. Poner el móvil en modo avión
3. Abrir la app — debe funcionar completamente sin conexión (GIFs incluidos)

Para inspeccionar en desktop: Chrome DevTools → Application → Service Workers → verificar estado `activated`.

---

## Notas de tamaño

Los GIFs suman ~37 MB en total (caché de Workbox). En la primera carga se descargan en background.
Si el rendimiento fuera un problema a futuro:
- Comprimir con `gifsicle -O3` o Squoosh
- Convertir a WebP animado (mejor compresión)
- Lazy-load los GIFs en vez de pre-cachearlos todos
