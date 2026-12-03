import Link from 'next/link'
import { shopName } from '../../../lib/shop'
import styles from './page.module.css'

export const metadata = {
  title: `고등어 | ${shopName}`,
  description: '고등어 손질 장면과 구이·조림 활용법을 소개합니다.',
}

export default function MackerelPage() {
  return <>
    <header className="top">
      <div className="shell header">
        <Link className="brand" href="/"><span className="mark" aria-hidden="true"><i /></span>{shopName}</Link>
        <nav aria-label="고등어 상세 메뉴">
          <a href="#preparation">손질 장면</a>
          <a href="#cooking">조리법</a>
          <a href="#product-info">상품 정보</a>
        </nav>
      </div>
    </header>
    <main className={styles.page}>
      <div className="shell">
        <div className={styles.breadcrumb}><Link href="/">홈</Link><span aria-hidden="true">/</span><span aria-current="page">고등어</span></div>
        <section className={styles.hero} aria-labelledby="mackerel-title">
          <figure className={styles.productPhoto}>
            <img src="/mackerel-product.webp" width="1440" height="960" fetchPriority="high" alt="접시 위에 놓인 은빛 고등어 필렛 두 쪽" />
            <figcaption>AI 생성 연출 이미지</figcaption>
          </figure>
          <div className={styles.summary}>
            <p className={styles.category}>구이 · 조림</p>
            <h1 id="mackerel-title">고등어</h1>
            <p className={styles.lead}>노릇하게 구워도, 무와 함께 자작하게 조려도 좋은 고등어. 오늘 밥상에 어울리는 조리법을 골라보세요.</p>
            <a className={styles.primary} href="#product-info">상품 정보 보기</a>
          </div>
        </section>
      </div>

      <section id="preparation" className={styles.process}>
        <div className={`shell ${styles.processGrid}`}>
          <div className={styles.processCopy}>
            <h2>고등어를<br />손질하는 모습</h2>
            <p>고등어의 은빛 껍질과 결이 보이도록, 도마 위에서 필렛을 뜨는 장면을 담았습니다.</p>
          </div>
          <figure>
            <img src="/mackerel-preparation.webp" width="1440" height="960" alt="가게 주인이 장갑을 끼고 도마 위에서 고등어를 손질하는 연출 장면" loading="lazy" />
            <figcaption>가게 주인 사진을 바탕으로 만든 AI 연출 이미지</figcaption>
          </figure>
        </div>
      </section>

      <section id="cooking" className={`shell ${styles.section}`} aria-labelledby="cooking-title">
        <h2 id="cooking-title">고등어, 이렇게 드세요</h2>
        <div className={styles.cookingGrid}>
          <article><h3>노릇한 고등어구이</h3><p>겉면의 물기를 닦고 껍질 쪽부터 팬에 올려요. 껍질이 노릇해지면 뒤집어 속까지 익힌 뒤 레몬을 곁들여 보세요.</p></article>
          <article><h3>자작한 무 고등어조림</h3><p>냄비 바닥에 무를 깔고 고등어와 양념을 올려요. 끓는 양념을 고등어 위에 끼얹어 골고루 배도록 조려요.</p></article>
        </div>
      </section>

      <section id="product-info" className={`shell ${styles.section} ${styles.info}`} aria-labelledby="product-title">
        <h2 id="product-title">상품 정보</h2>
        <p>원산지, 중량, 가격, 포장 및 배송 정보는 준비 중입니다.</p>
        <Link className={styles.primary} href="/#sns">가게 SNS 보기</Link>
      </section>
    </main>
    <footer className="shell footer"><span>{shopName}</span><Link href="/">홈으로</Link></footer>
  </>
}
