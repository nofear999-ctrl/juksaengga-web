export const shopName = '죽은척하는 생선가게'

export const business = {
  owner: '박준규',
  registrationNumber: '607-92-14616',
  address: '부산광역시 동래구 사직북로28번길 35 (사직동)',
  businessType: '도매 및 소매업',
  businessItems: [
    '신선, 냉동 및 기타 수산물 도매업',
    '신선, 냉동 및 기타 수산물 소매업',
  ],
}

export const shopLocation = {
  mapUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=129.0586%2C35.1975%2C129.0647%2C35.2013&layer=mapnik&marker=35.1993838%2C129.0616429',
  naverUrl: 'https://naver.me/xD82XyYD',
}

export const fish = [
  { id: 'grill', name: '구이용 생선', text: '노릇하게 구워 밥 한 공기와 함께.', image: '/grill.webp', alt: '나무 도마 위 붉은빛 생선' },
  { id: 'braise', name: '조림용 생선', text: '무와 함께 자작하게 졸여 든든한 한 끼.', image: '/braise.webp', alt: '도마 위 은빛과 분홍빛 생선' },
  { id: 'steam', name: '찜용 생선', text: '부드럽게 쪄서 생선 본연의 맛을 즐겨보세요.', image: '/steam.webp', alt: '나무 도마 오른쪽에 놓인 생선' },
]
