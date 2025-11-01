# 🎲 랜덤 여행지 선택기 (Next.js)

네이버 지도 API를 활용한 대한민국 랜덤 여행지 선택 애플리케이션입니다.

## 주요 기능

- 🗺️ 네이버 지도 API 연동
- 🎯 대한민국 시 단위 랜덤 여행지 선택
- ✨ 부드러운 애니메이션 효과
- 🚫 제외 지역 선택 기능
- 🎨 인터랙티브한 UI/UX
- ⚡ Next.js 14 App Router 사용
- 🔥 TypeScript 지원

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
# 또는
yarn install
# 또는
pnpm install
```

### 2. 네이버 지도 API 키 설정

1. [네이버 클라우드 플랫폼](https://www.ncloud.com/product/applicationService/maps) 접속
2. 콘솔에서 Application 등록 후 Client ID 발급
3. `.env.local` 파일 생성:

```bash
cp .env.local.example .env.local
```

4. `.env.local` 파일에 발급받은 Client ID 입력:

```
NEXT_PUBLIC_NAVER_MAP_CLIENT_ID=your_client_id_here
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:8000](http://localhost:8000) 접속

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

## 프로젝트 구조

```
├── app/
│   ├── components/
│   │   ├── ControlPanel.tsx    # 제어 패널 컴포넌트
│   │   └── NaverMap.tsx         # 네이버 지도 컴포넌트
│   ├── data/
│   │   └── cities.ts            # 도시 데이터
│   ├── globals.css              # 전역 스타일
│   ├── layout.tsx               # 루트 레이아웃
│   └── page.tsx                 # 메인 페이지
├── .env.local.example           # 환경변수 예제
├── next.config.js               # Next.js 설정
├── package.json
└── tsconfig.json
```

## 사용 방법

1. 좌측 패널에서 제외하고 싶은 지역을 클릭
2. "랜덤 선택 시작!" 버튼 클릭
3. 애니메이션과 함께 랜덤 여행지가 선택됩니다

## 기술 스택

- Next.js 14 (App Router)
- React 18
- TypeScript
- Naver Maps API v3
- CSS3 (Animations & Transitions)

## 포트 설정

기본 포트는 8000으로 설정되어 있습니다. 변경하려면 `package.json`의 scripts를 수정하세요:

```json
"scripts": {
  "dev": "next dev -p 원하는포트",
  "start": "next start -p 원하는포트"
}
```
