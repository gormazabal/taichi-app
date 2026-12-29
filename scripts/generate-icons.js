// Genera icon-192.png e icon-512.png en public/
// Sin dependencias externas — usa zlib built-in de Node.js

import zlib from 'zlib'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.join(__dirname, '..', 'public')

function writePng(filePath, size) {
  // Colores del tema
  const BG  = [26, 26, 46]    // #1a1a2e — fondo oscuro
  const ACC = [201, 169, 110]  // #c9a96e — dorado

  const pixels = new Uint8Array(size * size * 3)

  const cx = size / 2
  const cy = size / 2
  const r  = size * 0.42   // círculo exterior
  const ri = size * 0.28   // yin-yang inner

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - cx
      const dy = y - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      const idx = (y * size + x) * 3

      let color = BG

      if (dist <= r) {
        // Dentro del círculo principal
        // Mitad superior: dorado; mitad inferior: oscuro (yin-yang simplificado)
        if (dy < 0) {
          color = ACC
          // Pequeño círculo oscuro en la mitad superior
          const dxS = dx
          const dyS = dy + ri
          if (Math.sqrt(dxS * dxS + dyS * dyS) <= ri * 0.35) color = BG
        } else {
          color = BG
          // Pequeño círculo dorado en la mitad inferior
          const dxS = dx
          const dyS = dy - ri
          if (Math.sqrt(dxS * dxS + dyS * dyS) <= ri * 0.35) color = ACC
        }
        // Borde del círculo interior (yin-yang)
        const distInner = Math.sqrt(dx * dx + (dy - 0) ** 2)
        if (distInner > r * 0.95 && distInner <= r) {
          color = ACC  // anillo exterior dorado
        }
      }

      pixels[idx]     = color[0]
      pixels[idx + 1] = color[1]
      pixels[idx + 2] = color[2]
    }
  }

  // Construir PNG binario
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  function chunk(type, data) {
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length, 0)
    const typeB = Buffer.from(type, 'ascii')
    const crc = crc32(Buffer.concat([typeB, data]))
    const crcB = Buffer.alloc(4)
    crcB.writeInt32BE(crc, 0)
    return Buffer.concat([len, typeB, data, crcB])
  }

  // IHDR
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8]  = 8   // bit depth
  ihdr[9]  = 2   // color type: RGB
  ihdr[10] = 0   // compression
  ihdr[11] = 0   // filter
  ihdr[12] = 0   // interlace

  // Raw image data: cada fila empieza con byte de filtro 0
  const raw = Buffer.alloc(size * (1 + size * 3))
  for (let y = 0; y < size; y++) {
    raw[y * (1 + size * 3)] = 0  // filtro None
    for (let x = 0; x < size; x++) {
      const srcIdx = (y * size + x) * 3
      const dstIdx = y * (1 + size * 3) + 1 + x * 3
      raw[dstIdx]     = pixels[srcIdx]
      raw[dstIdx + 1] = pixels[srcIdx + 1]
      raw[dstIdx + 2] = pixels[srcIdx + 2]
    }
  }

  const compressed = zlib.deflateSync(raw, { level: 6 })

  const png = Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0)),
  ])

  fs.writeFileSync(filePath, png)
  console.log(`Creado: ${filePath} (${size}×${size})`)
}

// CRC-32 para chunks PNG
function crc32(buf) {
  const table = makeCrcTable()
  let crc = 0xffffffff
  for (const byte of buf) {
    crc = (crc >>> 8) ^ table[(crc ^ byte) & 0xff]
  }
  return (crc ^ 0xffffffff) | 0
}

function makeCrcTable() {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
}

writePng(path.join(publicDir, 'icon-512.png'), 512)
writePng(path.join(publicDir, 'icon-192.png'), 192)
