# 죽은척하는 생선가게

사진을 중심으로 구성한 가게 소개 홈페이지입니다. Next.js App Router로 화면과 생선 목록 API를 제공합니다.

## 실행

Node.js 20.9 이상에서 프로젝트 폴더를 열고 실행합니다.

```sh
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 생선 목록은 `GET /api/fish`에서 JSON으로 확인할 수 있습니다.

## 가게 정보 수정

- `.env.example`을 `.env.local`로 복사하고 영업시간과 전화번호를 입력합니다. 사업장 주소의 기본값은 `lib/shop.js`에 있으며, `SHOP_ADDRESS`로 변경할 수 있습니다. 운영용으로 빌드할 경우 환경 변수를 먼저 설정합니다.
- `lib/shop.js`의 목록은 조리법별 예시입니다. 실제 판매 품목과 이미지를 등록할 때 페이지의 안내 문구와 API의 `isSample` 값도 함께 갱신합니다.
- `public/`의 이미지는 제공된 사진을 홈페이지용으로 잘라내고 압축한 파일입니다.
