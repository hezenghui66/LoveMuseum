import { useState, useEffect } from 'react'

const START = new Date('2024-09-01T00:00:00')

function getElapsed() {
  const now = Date.now()
  const diff = Math.max(0, now - START.getTime())
  const totalSec = Math.floor(diff / 1000)
  const d = Math.floor(totalSec / 86400)
  const h = Math.floor((totalSec % 86400) / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return { d, h, m, s }
}

export default function LoveTimer() {
  const [t, setT] = useState(getElapsed)

  useEffect(() => {
    const id = setInterval(() => setT(getElapsed()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <p className="subtitle love-timer">
      我们已经在一起&nbsp;
      <span>{t.d}</span>天&nbsp;
      <span>{String(t.h).padStart(2, '0')}</span>时&nbsp;
      <span>{String(t.m).padStart(2, '0')}</span>分&nbsp;
      <span>{String(t.s).padStart(2, '0')}</span>秒
    </p>
  )
}
