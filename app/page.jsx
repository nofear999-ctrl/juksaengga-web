import { fish, shopName } from '../lib/shop'

export default function Home() {
  const phone = process.env.SHOP_PHONE
  const address = process.env.SHOP_ADDRESS
  const hours = process.env.SHOP_HOURS

  return <>
    <header className="top" id="top">
      <div className="shell nav">
        <a className="brand" href="#top"><span className="mark" aria-hidden="true"><i /></span>{shopName}</a>
        <nav aria-label="주 메뉴"><a href="#fish">생선 둘러보기</a><a href="#shop">가게 안내</a></nav>
      </div>
    </header>
    <main>
      <section className="hero" aria-labelledby="headline">
        <div className="shell hero-grid">
          <div className="intro">
            <p className="eyebrow"><span />{shopName}</p>
            <h1 id="headline">가을 밥상에,<br /><em>생선 한 마리.</em></h1>
            <p className="lede">노릇한 생선구이부터 자작한 생선조림까지.<br />오늘 저녁에 어울리는 생선을 골라보세요.</p>
            <a className="button" href="#fish">생선 둘러보기</a>
          </div>
          <div className="portrait-frame">
            <img className="portrait" src="/portrait.webp" width="1050" height="1050" fetchPriority="high" alt="앞치마를 입고 생선을 담은 나무 도마를 든 가게 주인" />
          </div>
        </div>
      </section>
      <section className="shell selection" id="fish">
        <div className="section-head"><h2>어떻게 드실래요?</h2><p>조리법별 예시입니다. 실제 판매 품목과 가격은 준비 중입니다.</p></div>
        <ul className="cards">{fish.map(item => <li key={item.id}>
          <img src={item.image} alt={item.alt} width="600" height="390" loading="lazy" />
          <div><h3>{item.name}</h3><p>{item.text}</p></div>
        </li>)}</ul>
      </section>
      <section className="visit" id="shop"><div className="shell visit-grid">
        <div><h2>가게 안내</h2><p>{shopName}</p></div>
        <div>{address || hours || phone ? <dl>
          {address && <><dt>주소</dt><dd>{address}</dd></>}
          {hours && <><dt>영업시간</dt><dd>{hours}</dd></>}
          {phone && <><dt>전화</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a></dd></>}
        </dl> : <p>주소, 영업시간, 연락처를 준비 중입니다.</p>}</div>
      </div></section>
    </main>
    <footer className="shell footer"><span>{shopName}</span><a href="#top">맨 위로</a></footer>
  </>
}
