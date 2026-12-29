# Plan de Despliegue — Tai Chi en Silla

Objetivo: publicar la app como PWA instalable en el móvil, con soporte offline.

---

## Estado actual

| Item | Estado |
|------|--------|
| `vite-plugin-pwa` instalado | ✅ |
| `vite-plugin-pwa` configurado en `vite.config.ts` | ❌ (pendiente) |
| `manifest.json` creado | ✅ |
| Iconos `icon-192.png` / `icon-512.png` | ❌ (pendiente) |
| Build de producción | ✅ (carpeta `dist/` existe) |
| Hosting | ❌ (pendiente) |

---

## Paso 1 — Configurar `vite-plugin-pwa`

El plugin está instalado pero `vite.config.ts` solo tiene el plugin de React. Hay que registrarlo para activar el Service Worker y el manifiesto gestionado por Vite.

**`vite.config.ts` resultante:**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['vite.svg', 'videos/**/*'],
      manifest: {
        name: 'Tai Chi en Silla',
        short_name: 'TaiChi',
        description: 'Plan de ejercicios Tai Chi adaptado en silla — 6 días/semana, 25 minutos',
        start_url: '/',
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
        // Cachear todo el contenido estático (JS, CSS, imágenes, GIFs)
        globPatterns: ['**/*.{js,css,html,ico,png,svg,gif}'],
        // Los GIFs son grandes; aumentar el límite de tamaño (default: 2 MB)
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
      },
    }),
  ],
})
```

**Por qué `maximumFileSizeToCacheInBytes`:** los GIFs de ejercicios superan el límite por defecto de Workbox (2 MB). Sin esto, los videos no se cachean y la app no funciona offline.

---

## Paso 2 — Crear los iconos

La app necesita `public/icon-192.png` y `public/icon-512.png`. Sin ellos el navegador ignora el manifiesto y no muestra el prompt de instalación.

**Opciones:**

### Opción A — Desde la web (más rápido)
1. Ir a [https://favicon.io/favicon-generator/](https://favicon.io/favicon-generator/) o [https://realfavicongenerator.net/](https://realfavicongenerator.net/)
2. Subir una imagen de Tai Chi o generar con texto "TC"
3. Descargar y renombrar a `icon-192.png` y `icon-512.png`
4. Copiar a `public/`

### Opción B — Con ImageMagick (desde terminal)
```bash
# Crear un icono simple con texto si no tienes imagen base
convert -size 512x512 xc:'#1a1a2e' \
  -fill '#c9a96e' -font Liberation-Sans -pointsize 180 \
  -gravity center -annotate 0 '太\n极' \
  public/icon-512.png

convert public/icon-512.png -resize 192x192 public/icon-192.png
```

### Opción C — Con un archivo PNG propio
```bash
# Si tienes un logo en logo.png:
cp logo.png public/icon-512.png
convert public/icon-512.png -resize 192x192 public/icon-192.png
```

---

## Paso 3 — Build de producción

```bash
npm run build
```

Esto genera la carpeta `dist/` con:
- `index.html`
- Assets hasheados (JS, CSS)
- `sw.js` — Service Worker generado por Workbox
- `manifest.webmanifest` — manifiesto PWA
- Todos los GIFs de `public/videos/`

**Verificación local antes de desplegar:**
```bash
npm run preview
# Abrir http://localhost:4173 en el móvil (misma red WiFi)
```

---

## Paso 4 — Hosting

La app es 100% estática (sin backend), por lo que cualquier CDN sirve. Las opciones más simples:

### Opción A — GitHub Pages (recomendado si ya usas GitHub)

**Ventajas:** gratuito, integrado con el repo, URL estable.

1. Subir el repo a GitHub (si no está):
   ```bash
   git remote add origin https://github.com/TU_USUARIO/taichi-app.git
   git push -u origin main
   ```

2. Instalar el helper de despliegue:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Agregar scripts en `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. Si el repo no está en la raíz del dominio, ajustar `base` en `vite.config.ts`:
   ```ts
   export default defineConfig({
     base: '/taichi-app/',   // nombre del repositorio
     plugins: [ ... ]
   })
   ```

5. Desplegar:
   ```bash
   npm run deploy
   ```

6. En GitHub → Settings → Pages → Source: seleccionar rama `gh-pages`.

**URL resultante:** `https://TU_USUARIO.github.io/taichi-app/`

---

### Opción B — Netlify (más simple, deploy con drag & drop)

1. Hacer `npm run build`
2. Ir a [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Arrastrar la carpeta `dist/` al navegador
4. Netlify entrega una URL pública en segundos

**Para deploys automáticos desde Git:**
- Conectar el repo en Netlify
- Build command: `npm run build`
- Publish directory: `dist`

---

### Opción C — Vercel

```bash
npm install -g vercel
vercel --prod
```

Sigue el asistente interactivo. Detecta Vite automáticamente.

---

## Paso 5 — Instalar en el móvil

Una vez la app esté en HTTPS:

**Android (Chrome):**
1. Abrir la URL en Chrome
2. Aparece banner "Agregar a pantalla de inicio" automáticamente
3. O tocar menú (⋮) → "Instalar app"

**iOS (Safari):**
1. Abrir la URL en Safari (no Chrome)
2. Tocar el botón Compartir (□↑)
3. "Agregar a pantalla de inicio"
4. Confirmar nombre y tocar "Agregar"

> **Nota iOS:** Safari en iOS requiere HTTPS para instalar PWAs. GitHub Pages, Netlify y Vercel lo incluyen automáticamente.

---

## Paso 6 — Verificar funcionamiento offline

1. Instalar la app en el móvil
2. Abrir DevTools en Chrome (desktop) → Application → Service Workers → verificar que está activo
3. Poner el móvil en modo avión
4. Abrir la app — debe funcionar completamente sin conexión

---

## Checklist final

- [ ] `vite-plugin-pwa` configurado en `vite.config.ts`
- [ ] `icon-192.png` y `icon-512.png` en `public/`
- [ ] `npm run build` sin errores
- [ ] `npm run preview` funciona localmente
- [ ] App subida a hosting HTTPS
- [ ] PWA instalable en Android/iOS
- [ ] App funciona en modo avión (caché Workbox)

---

## Notas de tamaño

Los GIFs actuales en `public/videos/` pueden sumar varios MB. Si el tiempo de carga inicial es lento:
- Comprimir GIFs con [Squoosh](https://squoosh.app/) o `gifsicle -O3`
- Considerar convertir a WebP animado (mejor compresión que GIF)
- O cargar los GIFs bajo demanda en lugar de pre-cachearlos todos
