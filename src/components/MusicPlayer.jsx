import { useState, useRef, useEffect, useCallback } from 'react'
import './MusicPlayer.css'

const PLAYLIST = [
  { title: '水星记', artist: '郭顶',  src: 'music/song1.mp3' },
  { title: '我们俩', artist: '郭顶',  src: 'music/song2.mp3' },
  { title: '晴天',   artist: '周杰伦', src: 'music/song3.mp3' },
  { title: '太阳',   artist: '曲肖冰', src: 'music/song4.mp3' },
  { title: '形容',   artist: '沈以诚', src: 'music/song5.mp3' },
]

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)

  const current = PLAYLIST[index]

  /* 切换歌曲 */
  const loadAndPlay = useCallback((i) => {
    const audio = audioRef.current
    if (!audio) return
    audio.src = PLAYLIST[i].src
    audio.load()
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }, [])

  /* 播放/暂停 */
  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      audio.pause()
      setPlaying(false)
    }
  }, [])

  const prev = useCallback(() => {
    setIndex((i) => {
      const next = i === 0 ? PLAYLIST.length - 1 : i - 1
      return next
    })
  }, [])

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % PLAYLIST.length)
  }, [])

  /* index 变化时加载新歌 */
  useEffect(() => {
    loadAndPlay(index)
  }, [index, loadAndPlay])

  /* 尝试自动播放（浏览器可能拦截） */
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.src = PLAYLIST[0].src
    audio.load()
    audio.play().then(() => setPlaying(true)).catch(() => {})
  }, [])

  return (
    <div className="music-player">
      <audio ref={audioRef} onEnded={next} />

      {/* 旋转唱片 */}
      <div className={`disc ${playing ? 'disc--spin' : ''}`}>
        <div className="disc-inner" />
      </div>

      {/* 信息区 */}
      <div className="music-info">
        <span className="music-title">{current.title}</span>
        <span className="music-artist">{current.artist}</span>
      </div>

      {/* 控制按钮 */}
      <div className="music-controls">
        <button className="ctrl-btn" onClick={prev} title="上一首">
          ⏮
        </button>
        <button className="ctrl-btn ctrl-btn--play" onClick={toggle} title={playing ? '暂停' : '播放'}>
          {playing ? '⏸' : '▶'}
        </button>
        <button className="ctrl-btn" onClick={next} title="下一首">
          ⏭
        </button>
      </div>
    </div>
  )
}
