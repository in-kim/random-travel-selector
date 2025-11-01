'use client'

import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { cities } from '../data/cities'

interface NaverMapProps {
  excludedRegions: Set<string>
  animationTrigger: number
  onAnimationComplete: (city: any) => void
}

declare global {
  interface Window {
    naver: any
  }
}

export default function NaverMap({
  excludedRegions,
  animationTrigger,
  onAnimationComplete
}: NaverMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<any>(null)
  const [markers, setMarkers] = useState<any[]>([])

  // 지도 초기화
  useEffect(() => {
    if (!mapRef.current || !window.naver) return

    const mapOptions = {
      center: new window.naver.maps.LatLng(36.5, 127.5),
      zoom: 7,
      minZoom: 6,
      maxZoom: 13
    }
    
    const mapInstance = new window.naver.maps.Map(mapRef.current, mapOptions)
    setMap(mapInstance)

    // 마커 생성
    const newMarkers = cities.map(city => {
      const marker = new window.naver.maps.Marker({
        position: new window.naver.maps.LatLng(city.lat, city.lng),
        map: mapInstance,
        title: city.name,
        icon: {
          content: createMarkerContent(city.name, false),
          anchor: new window.naver.maps.Point(0, 0)
        }
      })
      
      return { marker, city }
    })

    setMarkers(newMarkers)
  }, [])

  // 제외 지역 업데이트
  useEffect(() => {
    if (!map || markers.length === 0) return

    markers.forEach(({ marker, city }) => {
      const isExcluded = excludedRegions.has(city.region)
      marker.setIcon({
        content: createMarkerContent(city.name, isExcluded),
        anchor: new window.naver.maps.Point(0, 0)
      })
    })
  }, [excludedRegions, map, markers])

  // 랜덤 애니메이션
  useEffect(() => {
    if (animationTrigger === 0 || !map || markers.length === 0) return

    const availableCities = cities.filter(city => !excludedRegions.has(city.region))
    
    if (availableCities.length === 0) {
      alert('선택 가능한 도시가 없습니다! 제외 지역을 해제해주세요.')
      return
    }

    performRandomAnimation(availableCities)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animationTrigger, map, markers])

  const createMarkerContent = (name: string, isExcluded: boolean) => {
    const bgColor = isExcluded ? '#555' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    const opacity = isExcluded ? 'opacity: 0.5;' : ''
    
    return `<div style="
      background: ${bgColor};
      color: white;
      padding: 8px 12px;
      border-radius: 20px;
      font-weight: bold;
      font-size: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      white-space: nowrap;
      transition: all 0.3s ease;
      ${opacity}
    ">${name}</div>`
  }

  const createFocusRing = (position: any, isFinal: boolean = false) => {
    if (!map || !overlayRef.current) return

    const projection = map.getProjection()
    const point = projection.fromCoordToOffset(position)
    
    // 외부 링
    const ring = document.createElement('div')
    ring.className = 'focus-ring'
    const size = isFinal ? 120 : 80
    ring.style.left = (point.x - size / 2) + 'px'
    ring.style.top = (point.y - size / 2) + 'px'
    ring.style.width = size + 'px'
    ring.style.height = size + 'px'
    ring.style.border = isFinal ? '5px solid #f5576c' : '4px solid #667eea'
    
    overlayRef.current.appendChild(ring)
    
    // 내부 배경 원
    const bgCircle = document.createElement('div')
    bgCircle.style.position = 'absolute'
    bgCircle.style.left = (point.x - size / 2) + 'px'
    bgCircle.style.top = (point.y - size / 2) + 'px'
    bgCircle.style.width = size + 'px'
    bgCircle.style.height = size + 'px'
    bgCircle.style.borderRadius = '50%'
    bgCircle.style.background = isFinal 
      ? 'radial-gradient(circle, rgba(245, 87, 108, 0.3) 0%, rgba(245, 87, 108, 0.1) 50%, transparent 70%)'
      : 'radial-gradient(circle, rgba(102, 126, 234, 0.2) 0%, rgba(102, 126, 234, 0.05) 50%, transparent 70%)'
    bgCircle.style.pointerEvents = 'none'
    bgCircle.style.animation = isFinal ? 'pulse 1.5s ease-in-out infinite' : 'focusRing 0.5s ease'
    
    overlayRef.current.appendChild(bgCircle)
    
    // 펄스 효과 (최종 선택시)
    if (isFinal) {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const pulse = document.createElement('div')
          pulse.style.position = 'absolute'
          pulse.style.left = (point.x - size / 2) + 'px'
          pulse.style.top = (point.y - size / 2) + 'px'
          pulse.style.width = size + 'px'
          pulse.style.height = size + 'px'
          pulse.style.borderRadius = '50%'
          pulse.style.border = '3px solid #f5576c'
          pulse.style.pointerEvents = 'none'
          pulse.style.animation = 'pulseRing 2s ease-out'
          
          overlayRef.current?.appendChild(pulse)
          setTimeout(() => pulse.remove(), 2000)
        }, i * 300)
      }
    }
    
    setTimeout(() => {
      ring.remove()
      bgCircle.remove()
    }, isFinal ? 3000 : 500)
  }

  const createConfetti = () => {
    const duration = 3000
    const animationEnd = Date.now() + duration
    const defaults = { 
      startVelocity: 30, 
      spread: 360, 
      ticks: 60, 
      zIndex: 2000,
      colors: ['#f093fb', '#f5576c', '#667eea', '#764ba2', '#ffecd2', '#fcb69f']
    }

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min
    }

    // 폭죽 효과
    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      
      // 양쪽에서 발사
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      })
    }, 250)

    // 초기 대폭발
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f093fb', '#f5576c', '#667eea', '#764ba2']
    })

    // 별 모양 폭죽
    setTimeout(() => {
      const count = 200
      const defaults2 = {
        origin: { y: 0.7 },
        zIndex: 2000
      }

      const fire = (particleRatio: number, opts: any) => {
        confetti({
          ...defaults2,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
          colors: ['#f093fb', '#f5576c', '#667eea', '#764ba2', '#ffecd2']
        })
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
      })
      fire(0.2, {
        spread: 60,
      })
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
      })
      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
      })
      fire(0.1, {
        spread: 120,
        startVelocity: 45,
      })
    }, 500)

    // 하트 모양 효과
    setTimeout(() => {
      const scalar = 2
      const heart = confetti.shapeFromPath({
        path: 'M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z',
      })

      confetti({
        particleCount: 30,
        spread: 100,
        startVelocity: 30,
        scalar,
        shapes: [heart],
        colors: ['#f093fb', '#f5576c', '#ff6b9d'],
        origin: { y: 0.5 }
      })
    }, 1000)

    // 반짝이는 별 효과
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.5 },
        colors: ['#ffd700', '#ffed4e', '#fff44f'],
        shapes: ['star']
      })
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.5 },
        colors: ['#ffd700', '#ffed4e', '#fff44f'],
        shapes: ['star']
      })
    }, 1500)
  }

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const focusOnCity = async (city: any, isFinal: boolean, isFirst: boolean = false) => {
    const position = new window.naver.maps.LatLng(city.lat, city.lng)
    
    // 첫 번째 포커스 시 줌 레벨 설정
    if (isFirst) {
      map.morph(position, 10, {
        duration: 500,
        easing: 'easeOutCubic'
      })
      await sleep(500)
    } else {
      // 지도 중앙으로 정확하게 이동
      map.setCenter(position)
      
      // 최종 선택 시 부드러운 줌인
      if (isFinal) {
        await sleep(100)
        map.morph(position, 12, {
          duration: 800,
          easing: 'easeOutCubic'
        })
      }
    }
    
    // 포커스 링 생성 (중앙 정렬 후)
    await sleep(isFinal ? 200 : 50)
    createFocusRing(position, isFinal)
    
    // 마커 스타일 업데이트
    markers.forEach(({ marker, city: markerCity }) => {
      if (markerCity.name === city.name) {
        // 포커스된 마커 - 색상과 테두리로 강조
        const bgColor = isFinal ? 
          'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' :
          'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        const border = isFinal ?
          'border: 3px solid #fff;' :
          'border: 2px solid #fff;'
        const boxShadow = isFinal ?
          '0 8px 30px rgba(245, 87, 108, 0.8), 0 0 0 4px rgba(255, 255, 255, 0.9), 0 0 0 8px rgba(245, 87, 108, 0.4)' :
          '0 4px 20px rgba(79, 172, 254, 0.8), 0 0 0 3px rgba(255, 255, 255, 0.7)'
        const animation = isFinal ? 'markerBounce 0.6s ease' : 'markerPulse 0.4s ease'
        
        marker.setIcon({
          content: `<div style="
            background: ${bgColor};
            color: white;
            padding: 10px 14px;
            border-radius: 20px;
            font-weight: bold;
            font-size: 13px;
            ${border}
            box-shadow: ${boxShadow};
            white-space: nowrap;
            transform: translateY(-5px);
            animation: ${animation};
          ">${city.name}</div>`,
          anchor: new window.naver.maps.Point(0, 0)
        })
      } else {
        // 다른 마커는 원래 스타일로 복원
        const isExcluded = excludedRegions.has(markerCity.region)
        marker.setIcon({
          content: createMarkerContent(markerCity.name, isExcluded),
          anchor: new window.naver.maps.Point(0, 0)
        })
      }
    })
    
    await sleep(isFinal ? 1500 : (isFirst ? 200 : 180))
  }

  const showWinnerOverlay = (cityName: string) => {
    if (!overlayRef.current) return

    const overlay = document.createElement('div')
    overlay.className = 'winner-overlay'
    overlay.innerHTML = `
      <div class="winner-text">
        이번 여행지는 <span class="winner-city">${cityName}</span> 입니다! 🎉
      </div>
    `
    
    overlayRef.current.appendChild(overlay)
    
    // 5초 후 우측으로 사라짐
    setTimeout(() => {
      overlay.classList.add('exit')
      setTimeout(() => overlay.remove(), 1000)
    }, 5000)
  }

  const performRandomAnimation = async (availableCities: any[]) => {
    // 첫 번째 도시로 줌인하여 시작
    const firstCity = availableCities[Math.floor(Math.random() * availableCities.length)]
    await focusOnCity(firstCity, false, true)
    
    const iterations = 15
    const baseDelay = 80
    
    for (let i = 0; i < iterations; i++) {
      const randomCity = availableCities[Math.floor(Math.random() * availableCities.length)]
      await focusOnCity(randomCity, false, false)
      
      const delay = baseDelay + (i * 25)
      await sleep(delay)
    }
    
    // 최종 선택
    const selectedCity = availableCities[Math.floor(Math.random() * availableCities.length)]
    await focusOnCity(selectedCity, true, false)
    
    // 당첨 오버레이 표시
    await sleep(800)
    showWinnerOverlay(selectedCity.name)
    
    createConfetti()
    onAnimationComplete(selectedCity)
  }

  return (
    <div className="map-container">
      <div ref={mapRef} className="map-wrapper" />
      <div ref={overlayRef} className="animation-overlay" />
    </div>
  )
}
