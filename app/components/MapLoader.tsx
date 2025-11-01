'use client'

import { useEffect, useState } from 'react'

export default function MapLoader({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const checkNaverMaps = () => {
      if (window.naver && window.naver.maps) {
        setIsLoaded(true)
      } else {
        setTimeout(checkNaverMaps, 100)
      }
    }
    
    checkNaverMaps()
  }, [])

  if (!isLoaded) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        color: 'white',
        fontSize: '1.5em'
      }}>
        지도를 불러오는 중...
      </div>
    )
  }

  return <>{children}</>
}
