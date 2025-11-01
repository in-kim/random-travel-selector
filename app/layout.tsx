import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  title: '랜덤 여행지 선택기',
  description: '대한민국 어디로 떠나볼까요?',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const clientId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID

  console.log('clientId', clientId);
  
  return (
    <html lang="ko">
      <body>
        <Script
          strategy="beforeInteractive"
          src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${clientId}`}
        />
        {children}
      </body>
    </html>
  )
}
