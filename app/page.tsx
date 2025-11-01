'use client'

import { useState } from 'react'
import NaverMap from './components/NaverMap'
import ControlPanel from './components/ControlPanel'
import MapLoader from './components/MapLoader'

export default function Home() {
  const [excludedRegions, setExcludedRegions] = useState<Set<string>>(new Set())
  const [selectedCity, setSelectedCity] = useState<any>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [animationTrigger, setAnimationTrigger] = useState(0)

  const handleToggleRegion = (region: string) => {
    // 애니메이션 중에는 제외 지역 변경 불가
    if (isAnimating) return
    
    setExcludedRegions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(region)) {
        newSet.delete(region)
      } else {
        newSet.add(region)
      }
      return newSet
    })
  }

  const handleRandomSelect = () => {
    setIsAnimating(true)
    setAnimationTrigger(prev => prev + 1)
  }

  const handleAnimationComplete = (city: any) => {
    setSelectedCity(city)
    setIsAnimating(false)
  }

  return (
    <MapLoader>
      <div className="container">
        <header className="header">
          <h1 className="title">🎲 랜덤 여행지 선택기</h1>
          <p className="subtitle">대한민국 어디로 떠나볼까요?</p>
        </header>

        <div className="main-content">
          <ControlPanel
            excludedRegions={excludedRegions}
            onToggleRegion={handleToggleRegion}
            onRandomSelect={handleRandomSelect}
            isAnimating={isAnimating}
            selectedCity={selectedCity}
          />

          <NaverMap
            excludedRegions={excludedRegions}
            animationTrigger={animationTrigger}
            onAnimationComplete={handleAnimationComplete}
          />
        </div>
      </div>
    </MapLoader>
  )
}
