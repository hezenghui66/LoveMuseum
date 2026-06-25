import { useMemo } from 'react'
import ParticleHeart from './components/ParticleHeart'
import LoveTimer from './components/LoveTimer'
import PhotoWall from './components/PhotoWall'
import MusicPlayer from './components/MusicPlayer'
import './App.css'

function App() {
  const stars = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 4,
      duration: Math.random() * 2 + 1.5,
    })), [])

  /* 背景漂浮爱心 */
  const bgHearts = useMemo(() =>
    Array.from({ length: 2 }, (_, i) => ({
      id: i,
      left: 10 + Math.random() * 80,
      size: 14 + Math.random() * 16,
      delay: Math.random() * 8,
      duration: 18 + Math.random() * 14,
    })), [])

  return (
    <div className="sky">
      {/* 背景漂浮爱心 */}
      {bgHearts.map((h) => (
        <div
          key={`bg-heart-${h.id}`}
          className="bg-heart"
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            opacity: 0.18,
          }}
        />
      ))}

      {/* 星空 */}
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* 流星 */}
      <div className="shooting-star" />
      <div className="shooting-star shooting-star--2" />

      {/* 主内容 */}
      <div className="content">
        <h1 className="title">我们的恋爱纪念馆</h1>
        <LoveTimer />

        {/* 粒子爱心 */}
        <div className="particle-heart-wrap">
          <ParticleHeart />
        </div>

        {/* 3D 双环照片墙 */}
        <PhotoWall />
      </div>

      {/* 迷你音乐播放器 — position:fixed 固定在视口 */}
      <MusicPlayer />
    </div>
  )
}

export default App
