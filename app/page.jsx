import Link from 'next/link'
import Hero from './hero'
import { business, fish, shopLocation, shopName } from '../lib/shop'

const tips = [
  { title: '팬에서 노릇하게 굽기', text: '생선의 겉면 물기를 닦고 팬에 기름을 얇게 둘러요. 한쪽 면이 노릇해지고 팬에서 쉽게 떨어질 때 뒤집어요.' },
  { title: '무를 깔고 생선조림 만들기', text: '냄비 바닥에 무를 깔고 생선과 양념을 올려요. 끓는 동안 국물을 생선 위에 끼얹으면 위쪽에도 양념이 고르게 배어요.' },
  { title: '채소와 함께 생선 찌기', text: '김이 오른 찜기에 대파나 양파를 먼저 깔고 생선을 올려요. 생선이 익으면 간장과 레몬즙을 곁들여도 좋아요.' },
]

export default function Home() {
  const phone = process.env.SHOP_PHONE
  const address = process.env.SHOP_ADDRESS?.trim() || business.address
  const hours = process.env.SHOP_HOURS

  return <>
    <header className="top" id="top">
      <div className="shell header">
        <a className="brand" href="#top"><span className="mark" aria-hidden="true"><i /></span>{shopName}</a>
        <nav aria-label="주 메뉴">
          <a href="#fish">생선 둘러보기</a>
          <Link href="/products/mackerel">고등어</Link>
          <a href="#tips">조리 가이드</a>
          <a href="#sns">SNS</a>
          <a className="visit-link" href="#shop">가게 안내</a>
        </nav>
      </div>
    </header>
    <main>
      <Hero />
      <section className="shell categories" aria-labelledby="categories-title">
        <h2 id="categories-title">어떻게 드실래요?</h2>
        <ul>{fish.map(item => <li key={item.id}><a href={`#${item.id}`}>
          <img src={item.image} alt="" width="120" height="120" />
          <span>{item.name}</span>
        </a></li>)}</ul>
      </section>
      <section className="shell selection" id="fish" aria-labelledby="fish-title">
        <div className="section-head"><h2 id="fish-title">밥상에 어울리는 생선</h2><p>조리법별 예시입니다. 실제 판매 품목과 가격은 준비 중입니다.</p></div>
        <ul className="cards">{fish.map(item => <li key={item.id} id={item.id}>
          <img src={item.image} alt={item.alt} width="600" height="390" loading="lazy" />
          <div><h3>{item.name}</h3><p>{item.text}</p></div>
        </li>)}</ul>
      </section>
      <section className="guides" id="tips" aria-labelledby="tips-title">
        <div className="shell guides-grid">
          <div><h2 id="tips-title">집에서 더 맛있게</h2><p>구이·조림·찜을 준비하는 간단한 요령</p></div>
          <div>{tips.map(tip => <details key={tip.title}><summary>{tip.title}</summary><p>{tip.text}</p></details>)}</div>
        </div>
      </section>
      <section className="visit" id="shop"><div className="shell visit-grid">
        <div><h2>가게 안내</h2><p>{shopName}</p></div>
        <div>
          <dl>
            <dt>대표자</dt><dd>{business.owner}</dd>
            <dt>사업자등록번호</dt><dd>{business.registrationNumber}</dd>
            <dt>사업장 주소</dt><dd>{address}</dd>
            <dt>업태</dt><dd>{business.businessType}</dd>
            <dt>종목</dt>
            <dd><ul>{business.businessItems.map(item => <li key={item}>{item}</li>)}</ul></dd>
            {hours && <><dt>영업시간</dt><dd>{hours}</dd></>}
            {phone && <><dt>전화</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a></dd></>}
          </dl>
        </div>
      </div>
        <div className="shell shop-map">
          <div className="shop-map-header">
            <h3>찾아오시는 길</h3>
            <a className="button" href={shopLocation.naverUrl} target="_blank" rel="noopener noreferrer">
              네이버지도에서 위치 보기
            </a>
          </div>
          <iframe title="죽은척하는 생선가게 방문 위치 지도 (OpenStreetMap)" src={shopLocation.mapUrl} loading="lazy" />
        </div>
      </section>
      <section className="shell social" id="sns" aria-labelledby="sns-title">
        <h2 id="sns-title">가게 SNS</h2>
        <ul className="social-links">
          <li><a href="https://www.instagram.com/goodfish99999/" target="_blank" rel="noopener noreferrer">인스타그램 <span>@goodfish99999</span></a></li>
          <li><a href="https://www.youtube.com/channel/UClttprSP8yEPi0eS9oLrQgA" target="_blank" rel="noopener noreferrer">유튜브 <span>{shopName}</span></a></li>
        </ul>
      </section>
    </main>
    <footer className="shell footer"><span>{shopName}</span><a href="#top">맨 위로</a></footer>
  </>
}
