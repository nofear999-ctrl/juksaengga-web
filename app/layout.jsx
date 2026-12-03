import './style.css'

export const metadata = {
  title: '죽은척하는 생선가게',
  description: '우리 집 밥상에 어울리는 생선을 만나보세요.',
}

export default function Layout({ children }) {
  return <html lang="ko"><body>{children}</body></html>
}
