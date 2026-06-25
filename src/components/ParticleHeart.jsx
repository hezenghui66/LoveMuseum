import { useRef, useEffect } from 'react'

const PARTICLE_COUNT = 600
const BASE_SCALE = 9.5

/* 心形参数方程 */
function heartX(t) { return 16 * Math.pow(Math.sin(t), 3) }
function heartY(t) { return -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) }

export default function ParticleHeart() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let time = 0
    let displayW, displayH

    /* 生成粒子 */
    const particles = Array.from({ length: PARTICLE_COUNT }, () => {
      const t = Math.random() * Math.PI * 2
      const bx = heartX(t)
      const by = heartY(t)
      const spread = Math.random() * 6 + 1.5
      const hue = Math.random() < 0.5 ? 330 + Math.random() * 30 : 270 + Math.random() * 30
      return {
        bx, by,
        spread,
        hue,
        size: Math.random() * 2.2 + 0.8,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
      }
    })

    function draw() {
      const dpr = window.devicePixelRatio || 1
      /* 每次用 save/restore 包裹，避免残留状态 */
      ctx.save()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, displayW, displayH)

      const cx = displayW / 2
      const cy = displayH / 2 + 4
      /* 根据画布尺寸动态缩放 */
      const scale = Math.min(displayW, displayH) / 340 * BASE_SCALE

      particles.forEach((p) => {
        const driftX = Math.sin(time * p.speed * 10 + p.phase) * p.spread * 0.5
        const driftY = Math.cos(time * p.speed * 10 + p.phase) * p.spread * 0.5
        const px = cx + p.bx * scale + driftX
        const py = cy + p.by * scale + driftY
        const alpha = 0.5 + 0.5 * Math.sin(time * 0.03 + p.phase)

        /* 外光晕 */
        const glow = ctx.createRadialGradient(px, py, 0, px, py, p.size * 3)
        glow.addColorStop(0, `hsla(${p.hue}, 90%, 70%, ${alpha * 0.9})`)
        glow.addColorStop(0.4, `hsla(${p.hue}, 80%, 60%, ${alpha * 0.3})`)
        glow.addColorStop(1, 'transparent')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(px, py, p.size * 3, 0, Math.PI * 2)
        ctx.fill()

        /* 核心亮点 */
        ctx.fillStyle = `hsla(${p.hue}, 70%, 85%, ${alpha})`
        ctx.beginPath()
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.restore()
      time++
      animId = requestAnimationFrame(draw)
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1
      displayW = Math.min(canvas.parentElement.clientWidth, 380)
      displayH = Math.min(canvas.parentElement.clientHeight, 380)
      canvas.width = displayW * dpr
      canvas.height = displayH * dpr
      canvas.style.width = displayW + 'px'
      canvas.style.height = displayH + 'px'
    }

    resize()
    window.addEventListener('resize', resize)
    animId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" />
}
