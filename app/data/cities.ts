export interface City {
  name: string
  lat: number
  lng: number
  region: string
}

export const cities: City[] = [
  { name: '서울', lat: 37.5665, lng: 126.9780, region: '서울' },
  { name: '부산', lat: 35.1796, lng: 129.0756, region: '부산' },
  { name: '인천', lat: 37.4563, lng: 126.7052, region: '인천' },
  { name: '대구', lat: 35.8714, lng: 128.6014, region: '대구' },
  { name: '대전', lat: 36.3504, lng: 127.3845, region: '대전' },
  { name: '광주', lat: 35.1595, lng: 126.8526, region: '광주' },
  { name: '울산', lat: 35.5384, lng: 129.3114, region: '울산' },
  { name: '세종', lat: 36.4800, lng: 127.2890, region: '세종' },
  { name: '수원', lat: 37.2636, lng: 127.0286, region: '경기' },
  { name: '성남', lat: 37.4201, lng: 127.1262, region: '경기' },
  { name: '고양', lat: 37.6584, lng: 126.8320, region: '경기' },
  { name: '용인', lat: 37.2411, lng: 127.1776, region: '경기' },
  { name: '부천', lat: 37.5034, lng: 126.7660, region: '경기' },
  { name: '안산', lat: 37.3219, lng: 126.8309, region: '경기' },
  { name: '안양', lat: 37.3943, lng: 126.9568, region: '경기' },
  { name: '남양주', lat: 37.6361, lng: 127.2168, region: '경기' },
  { name: '화성', lat: 37.1995, lng: 126.8311, region: '경기' },
  { name: '평택', lat: 36.9921, lng: 127.1129, region: '경기' },
  { name: '의정부', lat: 37.7382, lng: 127.0338, region: '경기' },
  { name: '파주', lat: 37.7599, lng: 126.7800, region: '경기' },
  { name: '춘천', lat: 37.8813, lng: 127.7298, region: '강원' },
  { name: '원주', lat: 37.3422, lng: 127.9202, region: '강원' },
  { name: '강릉', lat: 37.7519, lng: 128.8761, region: '강원' },
  { name: '속초', lat: 38.2070, lng: 128.5918, region: '강원' },
  { name: '동해', lat: 37.5247, lng: 129.1144, region: '강원' },
  { name: '청주', lat: 36.6424, lng: 127.4890, region: '충북' },
  { name: '충주', lat: 36.9910, lng: 127.9260, region: '충북' },
  { name: '제천', lat: 37.1326, lng: 128.1910, region: '충북' },
  { name: '천안', lat: 36.8151, lng: 127.1139, region: '충남' },
  { name: '아산', lat: 36.7898, lng: 127.0019, region: '충남' },
  { name: '서산', lat: 36.7847, lng: 126.4504, region: '충남' },
  { name: '논산', lat: 36.1874, lng: 127.0989, region: '충남' },
  { name: '전주', lat: 35.8242, lng: 127.1480, region: '전북' },
  { name: '익산', lat: 35.9483, lng: 126.9575, region: '전북' },
  { name: '군산', lat: 35.9676, lng: 126.7369, region: '전북' },
  { name: '목포', lat: 34.8118, lng: 126.3922, region: '전남' },
  { name: '여수', lat: 34.7604, lng: 127.6622, region: '전남' },
  { name: '순천', lat: 34.9506, lng: 127.4872, region: '전남' },
  { name: '나주', lat: 35.0160, lng: 126.7107, region: '전남' },
  { name: '포항', lat: 36.0190, lng: 129.3435, region: '경북' },
  { name: '경주', lat: 35.8562, lng: 129.2247, region: '경북' },
  { name: '안동', lat: 36.5684, lng: 128.7294, region: '경북' },
  { name: '구미', lat: 36.1195, lng: 128.3445, region: '경북' },
  { name: '김천', lat: 36.1399, lng: 128.1137, region: '경북' },
  { name: '창원', lat: 35.2280, lng: 128.6811, region: '경남' },
  { name: '진주', lat: 35.1800, lng: 128.1076, region: '경남' },
  { name: '김해', lat: 35.2285, lng: 128.8894, region: '경남' },
  { name: '양산', lat: 35.3350, lng: 129.0374, region: '경남' },
  { name: '거제', lat: 34.8806, lng: 128.6211, region: '경남' },
  { name: '제주', lat: 33.4996, lng: 126.5312, region: '제주' },
  { name: '서귀포', lat: 33.2541, lng: 126.5601, region: '제주' }
]

export const regions = [
  '서울', '부산', '인천', '대구', '대전', '광주', '울산', '세종',
  '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'
]
