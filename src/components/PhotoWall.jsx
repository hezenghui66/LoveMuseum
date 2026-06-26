import { useState, useMemo, useEffect, useCallback } from 'react'
import './PhotoWall.css'

const INNER_EXTS = ['png','jpg','jpg','png','jpg','jpg','jpg','jpg','png','jpg']
const getPhoto = (i) => `photos/photo${i + 1}.${INNER_EXTS[i]}`
const getOuterPhoto = (i) => `photos/photo${i + 11}.jpg`

const INNER = [
  { title: '俯瞰青岛',       story: '爬到最适合看青岛的地方了，站在高处，整个青岛尽收眼底。' },
  { title: '海边合照',       story: '第一次找摄影师拍照嘞，还不错，留下了最美的瞬间！' },
  { title: '我的女孩',       story: '尽显勇武酷帅之姿，我的女孩永远最飒！' },
  { title: '我是你永远的依靠', story: '河边的依靠，我陪着你，豆包这次干得不错。' },
  { title: '俏皮宝贝',       story: '分离前的照片，要好好记住这个笑容。' },
  { title: '新年要穿红色',   story: '元旦肯定要跟闺蜜穿红色，喜庆又好看！' },
  { title: '这是镜头吗？',   story: '疑惑地看向镜头，哈哈哈，太可爱了！' },
  { title: '第一次打台球',   story: '第一次打台球耶，已经超过师傅了！' },
  { title: '路灯太有氛围',   story: '金融岛很美，宝宝也很美，这夜晚真的很有氛围。' },
  { title: '大大羊肉串',     story: '这么大的羊肉串，挡住挡住，哈哈吃得好开心！' },
]

const OUTER = [
  { title: '合照里的我们',     story: '想起来一个新的拍照姿势，还挺好看的！' },
  { title: '约会约会',         story: '日常约会出游，宝宝今天很漂亮。' },
  { title: '抱着花花的宝宝',   story: '宝宝，生日快乐！送你的花花，愿你永远开心美丽。' },
  { title: '留影洛阳',         story: '感谢路人拍的照片，不错不错嘞！' },
  { title: '奔赴大海',         story: '看到海边的公园就是不一样，快快奔赴吧！' },
  { title: '沙滩下的你我',     story: '沙滩真不错，第一次见到沙滩嘞，好激动！' },
  { title: '拥抱大海',         story: '内陆孩子看到海了，快快拥抱一下，太震撼了！' },
  { title: '落日比心',         story: '给温柔的夕阳比个心，美到没朋友️' },
  { title: '你才是最美的花',   story: '怎么样这角度还行吧，你才是这里最美的风景。' },
  { title: '鼓鼓嘴好可爱',     story: '嘟嘟嘴的宝宝最可爱了！' },
  { title: '美呆了',           story: '谁的小猫咪嘞，美得让人挪不开眼。' },
  { title: '元旦合照',         story: '第一次一起过元旦，要年年都在一起！' },
  { title: '与玉兔精的拥抱',   story: '跟玉兔公主贴贴喽，好开心，宝宝妆造真漂亮！' },
  { title: '学院JK风',         story: '主题突出鲜明，我的JK宝宝最漂亮！' },
  { title: '合照跟铁花',       story: '在铁花的见证下，小贺同学跟小杨同学有了第一张出游合照。' },
]

export default function PhotoWall() {
  const [selected, setSelected] = useState(null)
  const [modalHearts, setModalHearts] = useState([])

  const openModal = useCallback((card) => {
    setSelected(card)
    setModalHearts(
      Array.from({ length: 5 + Math.floor(Math.random() * 4) }, (_, i) => ({
        id: Date.now() + i,
        left: 10 + Math.random() * 80,
        size: 10 + Math.random() * 14,
        delay: Math.random() * 2,
        duration: 2.5 + Math.random() * 3,
        hue: 320 + Math.random() * 30,
      }))
    )
  }, [])

  const closeModal = useCallback(() => { setSelected(null); setModalHearts([]) }, [])

  useEffect(() => {
    if (!selected) return
    const id = setInterval(() => {
      setModalHearts((prev) => {
        if (prev.length >= 6) return prev
        return [...prev.slice(-10), ...Array.from({ length: 3 + Math.floor(Math.random() * 4) }, (_, i) => ({
          id: Date.now() + i, left: 10 + Math.random() * 80, size: 10 + Math.random() * 14,
          delay: 0, duration: 2.5 + Math.random() * 3, hue: 320 + Math.random() * 30,
        }))]
      })
    }, 2000)
    return () => clearInterval(id)
  }, [selected])

  const innerCards = useMemo(() =>
    INNER.map((c, i) => ({ ...c, photo: getPhoto(i), angle: (360 / 10) * i })), [])

  const outerCards = useMemo(() =>
    OUTER.map((c, i) => ({ ...c, photo: getOuterPhoto(i), angle: (360 / 15) * i })), [])

  return (
    <>
      <div className={`photo-wall${selected ? ' paused' : ''}`}>
        {/* 上排 — 10 张 顺时针 */}
        <div className="carousel-row">
          <div className="ring ring--cw">
            {innerCards.map((card) => (
              <div key={card.title} className="card-wrap card-wrap--inner"
                style={{ '--a': `${card.angle}deg` }}>
                <div className="card card--inner" onClick={() => openModal(card)}>
                  <img className="card-img" src={card.photo} alt={card.title} loading="lazy" />
                </div>
                <span className="card-title">{card.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 下排 — 15 张 逆时针 */}
        <div className="carousel-row carousel-row--lower">
          <div className="ring ring--ccw">
            {outerCards.map((card) => (
              <div key={card.title} className="card-wrap card-wrap--outer"
                style={{ '--a': `${card.angle}deg` }}>
                <div className="card card--outer" onClick={() => openModal(card)}>
                  <img className="card-img" src={card.photo} alt={card.title} loading="lazy" />
                </div>
                <span className="card-title">{card.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <h2 className="modal-title">{selected.title}</h2>
            <img className="modal-photo" src={selected.photo} alt={selected.title} loading="lazy" />
            <p className="modal-story">{selected.story}</p>
            <button className="modal-btn" onClick={closeModal}>关闭</button>
            {modalHearts.map((h) => (
              <div key={h.id} className="modal-float-heart" style={{
                left: `${h.left}%`, width: h.size, height: h.size,
                animationDelay: `${h.delay}s`, animationDuration: `${h.duration}s`,
                background: `hsl(${h.hue}, 80%, 65%)`,
              }} />
            ))}
          </div>
        </div>
      )}
    </>
  )
}
