const days = [
  { date: '12/23', weekday: '수', stops: [
    { type: '점심', name: '강릉김밥', duration: '40분', price: [5000, 10000] },
    { type: '디저트', name: '강릉길감자', duration: '20~40분', price: [3800, 4900] },
    { type: '관광', name: '안목해변', transfer: '15분', duration: '40분', price: [0] },
    { type: '카페', name: '산토리니 커피 또는 커피씨엘', options: ['산토리니 커피', '커피씨엘'], duration: '1시간', price: [6000, 10000] },
    { type: '장보기', name: '강릉축산농협 하나로마트 송정해안로점', subtype: '대형슈퍼' },
    { type: '저녁', name: '타코야', duration: '1시간', price: [10000, 20000] },
    { type: '숙소', name: '강릉 더이스트 펜션' },
    { type: '야식', name: '못잊어분식', note: '21시경 방문 · 익일 03:30까지 영업 예정 · 떡볶이, 순대, 튀김, 어묵' }
  ] },
  { date: '12/24', weekday: '목', stops: [
    { type: '점심', name: '남매식당', duration: '40분', price: [8000, 9000] },
    { type: '세탁', name: '팡팡 셀프빨래방 관동대점', transfer: '15분', duration: '1~1.5시간', price: [8000, 15000], note: '13시 방문' },
    { type: '디저트', name: '강릉길감자', duration: '20~40분', price: [3800, 4900] },
    { type: '관광', name: '모래시계공원', duration: '30분', price: [0] },
    { type: '관광', name: '정동심곡 바다부채길', duration: '1.5~2시간', price: [5000] },
    { type: '저녁', name: '강릉시장' },
    { type: '야간 관광', name: '남항진해변·솔바람다리 또는 강문해변·솟대다리', options: ['남항진해변 솔바람다리', '강문해변 솟대다리'] },
    { type: '야식', name: '민우 픽업 → 숙소에서 야식', note: '장 본 음식으로 야식', options: [] },
    { type: '숙소', name: '태화펜션' }
  ] },
  { date: '12/25', weekday: '금', stops: [
    { type: '점심', name: '기와옥초당순두부 강릉본점', duration: '40분', price: [12500, 13500] },
    { type: '액티비티', name: '대관령 눈꽃마을 눈썰매장', transfer: '45~60분', duration: '2시간', price: [15000], note: '12/24 개장 예정 · 확인 필요', warning: true },
    { type: '액티비티', name: '발왕산 케이블카', transfer: '20~25분', duration: '1.5~2시간', price: [18900, 27000] },
    { type: '간식', name: '편의점 또는 종로김밥 모나용평점 포장', options: ['종로김밥 모나용평점'] },
    { type: '저녁', name: '청년고기장수 강릉노암점', duration: '1.5시간', price: [20900] },
    { type: '야간 관광', name: '강릉 크리스마스 겨울축제', note: '월화거리·월화교', options: ['강릉 월화거리', '강릉 월화교'] },
    { type: '숙소', name: '태화펜션' }
  ] },
  { date: '12/26', weekday: '토', stops: [
    { type: '숙소', name: '숙소 체크아웃', options: [] },
    { type: '액티비티', name: '강릉일번가게임장' },
    { type: '점심', name: '맛마루부대찌개', transfer: '30~40분', duration: '1시간', price: [12000, 13000] },
    { type: '디저트', name: '호리가', transfer: '15~20분', duration: '20분', price: [3900, 8000] },
    { type: '이동', name: '진우 시외버스', options: ['강릉시외버스터미널'] }
  ] }
];
