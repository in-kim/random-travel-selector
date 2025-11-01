'use client'

import { regions } from '../data/cities'

interface ControlPanelProps {
  excludedRegions: Set<string>
  onToggleRegion: (region: string) => void
  onRandomSelect: () => void
  isAnimating: boolean
  selectedCity: any
}

export default function ControlPanel({
  excludedRegions,
  onToggleRegion,
  onRandomSelect,
  isAnimating,
  selectedCity
}: ControlPanelProps) {
  return (
    <div className="control-panel">
      <div className="exclude-section">
        <h3>제외할 지역 선택</h3>
        <div className="region-grid">
          {regions.map(region => (
            <button
              key={region}
              className={`region-item ${excludedRegions.has(region) ? 'excluded' : ''} ${isAnimating ? 'disabled' : ''}`}
              onClick={() => onToggleRegion(region)}
              disabled={isAnimating}
            >
              {region}
            </button>
          ))}
        </div>
      </div>
      
      <button
        className={`random-btn ${isAnimating ? 'spinning' : ''}`}
        onClick={onRandomSelect}
        disabled={isAnimating}
      >
        <span className="btn-icon">🎯</span>
        <span className="btn-text">
          {isAnimating ? '선택 중...' : '랜덤 선택 시작!'}
        </span>
      </button>

      <div className={`result-section ${selectedCity ? 'show' : ''}`}>
        <div className="result-card">
          <h3>선택된 여행지</h3>
          <div className="result-city">
            {selectedCity ? selectedCity.name : '?'}
          </div>
          <div className="result-info">
            {selectedCity && `${selectedCity.region} 지역의 멋진 여행지입니다! 🎉`}
          </div>
        </div>
      </div>
    </div>
  )
}
