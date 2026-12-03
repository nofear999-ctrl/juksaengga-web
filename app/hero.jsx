'use client'

import { useEffect, useState } from 'react'

const slides = [
  { title: <>가을 밥상에,<br />생선 한 마리.</>, description: '오늘 저녁에 어울리는 생선을 골라보세요.', image: '/portrait.webp', alt: '손질한 생선을 담은 도마를 든 가게 주인', link: '#fish', action: '생선 둘러보기' },
  { title: <>노릇하게 구워<br />갓 지은 밥과 함께.</>, description: '담백한 생선구이로 차리는 저녁 밥상.', image: '/grill.webp', alt: '나무 도마 위 붉은빛 생선', link: '#grill', action: '구이용 생선 보기' },
  { title: <>무를 깔고<br />자작하게 조려요.</>, description: '생선과 무에 양념이 배어드는 따뜻한 한 끼.', image: '/braise.webp', alt: '나무 도마 위 은빛과 분홍빛 생선', link: '#braise', action: '조림용 생선 보기' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const slide = slides[index]

  useEffect(() => {
    if (!playing) return

    const timer = window.setTimeout(() => {
      setIndex(current => (current + 1) % slides.length)
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [index, playing])

  function move(direction) {
    setIndex(current => (current + direction + slides.length) % slides.length)
  }

  return (
    <section className="hero" aria-label="가을 생선 추천 배너">
      <div className="shell">
        <div className={index === 0 ? 'banner portrait-banner' : 'banner food-banner'}>
          <div className="banner-content" aria-live={playing ? "off" : "polite"}>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <a className="button" href={slide.link}>{slide.action}</a>
          </div>
          <img src={slide.image} alt={slide.alt} fetchPriority={index === 0 ? 'high' : 'auto'} />
        </div>
        <div className="controls" aria-label="배너 선택">
          <button type="button" className="step" onClick={() => move(-1)} aria-label="이전 배너">‹</button>
          {slides.map((item, position) => (
            <button type="button" key={item.image} className="dot" aria-label={`배너 ${position + 1}`} aria-pressed={position === index} onClick={() => setIndex(position)} />
          ))}
          <button type="button" className="step" onClick={() => move(1)} aria-label="다음 배너">›</button>
          <button type="button" className="playback" onClick={() => setPlaying(current => !current)}>
            {playing ? '일시정지' : '자동 재생'}
          </button>
        </div>
      </div>
    </section>
  )
}
