const tripPlaces = {
  "checked": "2026-12-17",
  "lots": {
    "market": {
      "name": "중앙시장 제1공영주차장",
      "address": "강릉시 성남동 85-2",
      "fee": "1급지 적용 시 최초 30분 600원 · 이후 10분당 300원 · 1일 상한 10,000원. 현장 요금 우선.",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://its.gn.go.kr/parking/ParkingInfo",
        "https://www.law.go.kr/ordinInfoP.do?ordinSeq=1969911",
        "https://platformdodam.com/parking-lots/13646"
      ],
      "free": false
    },
    "oldTerminal": {
      "name": "구 터미널주차장",
      "address": "강릉시 교동 156-35",
      "fee": "무료",
      "hours": "공공데이터 기준 24시간",
      "sources": [
        "https://juchaindex.com/parking/상세/구-터미널주차장-p02c106b94/"
      ],
      "free": true
    },
    "anmok": {
      "name": "안목커피거리 공영주차장",
      "address": "강릉시 견소동 156",
      "fee": "무료 안내 · 현장 표지 우선",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://its.gn.go.kr/parking/ParkingInfo",
        "https://trip.beomtachi.com/anmok-beach"
      ],
      "free": true
    },
    "anmokPort": {
      "name": "강릉항 공영주차장",
      "address": "강릉시 견소동 286-4",
      "fee": "요금은 현장 표지 확인",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://its.gn.go.kr/parking/ParkingInfo",
        "https://platformdodam.com/parking-lots/13766"
      ],
      "free": false
    },
    "gangmun": {
      "name": "강문해변 제1공영주차장",
      "address": "강릉시 강문동 182-37",
      "fee": "1급지 적용 시 최초 30분 600원 · 이후 10분당 300원 · 1일 상한 10,000원. 현장 요금 우선.",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://its.gn.go.kr/parking/ParkingInfo",
        "https://www.law.go.kr/ordinInfoP.do?ordinSeq=1969911",
        "https://platformdodam.com/parking-lots/13617"
      ],
      "free": false
    },
    "hourglass": {
      "name": "모래시계공원 주차장",
      "address": "강릉시 강동면 정동진리 567",
      "fee": "무료 · 승용 약 200면",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://searoad.gtdc.or.kr/buchae_location.html"
      ],
      "free": true
    },
    "jeongdong": {
      "name": "정동 제3무료주차장",
      "address": "강릉시 강동면 정동진리 52-7",
      "fee": "무료 · 승용 47면",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://searoad.gtdc.or.kr/buchae_location.html"
      ],
      "free": true
    },
    "simgok": {
      "name": "심곡 제1무료주차장",
      "address": "강릉시 강동면 심곡리 157-1",
      "fee": "무료 · 승용 50면",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://searoad.gtdc.or.kr/buchae_location.html"
      ],
      "free": true
    },
    "namhangjin": {
      "name": "남항진항 해수욕장 주차장",
      "address": "강릉시 공항길127번길 67 일대",
      "fee": "무료 안내 · 현장 표지 우선",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://access.visitkorea.or.kr/ms/detail.do?cotId=24d422c4-4037-4bda-b18b-787d95f8e02a",
        "https://koreamate.co.kr/place/125691"
      ],
      "free": true
    },
    "west": {
      "name": "서부시장 주차장",
      "address": "강릉시 용강동 26",
      "fee": "유료 · 기본·추가 요금은 현장 확인",
      "hours": "공공데이터 기준 24시간",
      "sources": [
        "https://114.ai.kr/parking/p/252-2-000163"
      ],
      "free": false
    },
    "dawn": {
      "name": "고수부지 공영주차장(새벽시장)",
      "address": "강릉시 옥천동 25-2",
      "fee": "무료 안내 · 256면",
      "hours": "공개 자료 기준 24시간",
      "sources": [
        "https://open.114.ai.kr/s/atooyjwluwcf",
        "https://clik.nanet.go.kr/clikr-collection/policyinfo/74/631/2016/CLIKC1999523981956378_attach_1.pdf#page=246"
      ],
      "free": true
    },
    "myeongju": {
      "name": "명주동 공영주차장",
      "address": "강릉시 명주동 14",
      "fee": "무료 안내 · 11면",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://gangneung.webforai.kr/places/danotaunjeonsigwan/",
        "https://festival.kbizin.com/festival/1119"
      ],
      "free": true
    },
    "hongje": {
      "name": "강릉관광개발공사 옆 주차장",
      "address": "강릉시 홍제동 992-3 일대",
      "fee": "무료 안내 · 153면",
      "hours": "운영시간 확인 필요",
      "sources": [
        "https://energy.statnorth.kr/oil/parking/강원/강릉시/홍제동"
      ],
      "free": true
    }
  },
  "places": {
    "강릉김밥": {
      "address": "강릉시 용지로 121",
      "parking": "자체 주차 여부 확인 필요. 대안은 구 터미널주차장.",
      "sources": [
        "https://koreamate.co.kr/place/3535112"
      ],
      "summary": "무료 공영 대안",
      "status": "free",
      "lots": [
        [
          "oldTerminal",
          "직선 약 570m · 도보 경로 확인"
        ]
      ],
      "kakao": "https://place.map.kakao.com/1277114797"
    },
    "강릉길감자": {
      "address": "강릉시 금성로 16 해인빌딩 103호",
      "parking": "자체 주차 여부 확인 필요. 매장 안내에 중앙시장 공영주차장 이용 표기.",
      "sources": [
        "https://www.diningcode.com/profile.php?rid=Ov543Tw9rtXx"
      ],
      "summary": "유료 공영 · 1급지 30분 600원",
      "status": "paid",
      "lots": [
        [
          "market",
          "시장 입구 방면 · 도보 시간은 지도 확인"
        ]
      ],
      "kakao": "https://place.map.kakao.com/1545071550"
    },
    "안목해변": {
      "address": "강릉시 창해로14번길 20-1",
      "parking": "해변 맞은편 공영 구역 이용. 연휴 만차 시 항구 쪽 공영 구역을 확인.",
      "sources": [
        "https://www.nculture.org/cul/localCultureDetail.do?contentType=G&targetId=127722"
      ],
      "summary": "무료 공영주차",
      "status": "free",
      "lots": [
        [
          "anmok",
          "해변 인접 · 도보 약 2분 안내"
        ],
        [
          "anmokPort",
          "해변 방향 도보 이동 · 거리와 요금은 현장 확인"
        ]
      ]
    },
    "산토리니 커피": {
      "address": "강릉시 경강로 2667",
      "parking": "인근 공영 구역 이용 안내. 전용 주차 여부와 조건은 매장 확인.",
      "sources": [
        "https://www.diningcode.com/profile.php?rid=WgVficeCtQvz"
      ],
      "summary": "공영 대안 있음",
      "status": "check",
      "lots": [
        [
          "anmok",
          "카페까지 도보 경로 확인"
        ],
        [
          "anmokPort",
          "항구 쪽 대안 · 요금 확인"
        ]
      ],
      "kakao": "https://place.map.kakao.com/18837970"
    },
    "커피씨엘": {
      "address": "강릉시 창해로14번길 8",
      "parking": "안목해변 공영주차장 이용 안내. 매장 앞 전용 구역은 확인 필요.",
      "sources": [
        "https://koreamate.co.kr/place/2910619"
      ],
      "summary": "무료 공영 대안",
      "status": "free",
      "lots": [
        [
          "anmok",
          "카페까지 도보 경로 확인"
        ]
      ],
      "kakao": "https://place.map.kakao.com/12581009"
    },
    "강릉축산농협 하나로마트 송정해안로점": {
      "address": "강릉시 해안로 121",
      "parking": "농협 공식 자료에서 매장 1층 주차 구역 확인. 입구·주차 요금·구매 시 무료 조건은 매장 확인.",
      "sources": [
        "https://www.hanwooboard.or.kr/pages/notification/notice/view.html?seq=15050",
        "https://gnch.nonghyup.com/gnch/69474/subview.do",
        "https://foxcg.com/nonghyeop-hours-info/",
        "https://place.map.kakao.com/2098729792"
      ],
      "summary": "매장 주차 가능 · 요금 확인",
      "status": "check",
      "lots": [],
      "hours": "카카오맵 등록 및 공개 동절기 안내 09:00~21:00. 12/23(수)은 통상 영업일로 보이지만 당일 영업은 매장에 확인 필요.",
      "phone": "033-653-9112",
      "kakao": "https://place.map.kakao.com/2098729792"
    },
    "타코야": {
      "address": "강릉시 단오장길 10",
      "parking": "자체 주차 미확인. 명주동 공영은 11면이므로 연휴 만차 가능.",
      "sources": [
        "https://www.daangn.com/kr/local-profile/타코야-bu9qwes68x5m/"
      ],
      "summary": "무료 공영 대안",
      "status": "free",
      "lots": [
        [
          "myeongju",
          "단오타운 기준 직선 약 370m · 남산교 건너 도보 경로 확인"
        ]
      ],
      "kakao": "https://place.map.kakao.com/202457005"
    },
    "강릉 더이스트 펜션": {
      "address": "강릉시 해안로 663-14",
      "parking": "숙소 내 주차장 안내. 차량 수 제한·요금·입차 방법은 예약처 확인.",
      "sources": [
        "https://nol.yanolja.com/stay/domestic/10064399"
      ],
      "summary": "숙소 내 주차 · 조건 확인",
      "status": "check",
      "lots": [],
      "kakao": "https://place.map.kakao.com/21044131"
    },
    "못잊어분식": {
      "address": "강릉시 옥천로62번길 17",
      "parking": "자체 주차 여부 확인 필요. 야간에도 구 터미널 공영주차장 운영 안내.",
      "sources": [
        "https://open.114.ai.kr/s/p36v5kbgqcmu",
        "https://dining.ayo.pe.kr/restaurant/1d14192a59fc0cf03aa20fc7e132d0b7"
      ],
      "summary": "무료 공영 대안",
      "status": "free",
      "lots": [
        [
          "oldTerminal",
          "공개 위치 자료 약 145m · 도보 약 2~4분 추정"
        ]
      ],
      "kakao": "https://place.map.kakao.com/1289374919"
    },
    "남매식당": {
      "address": "강릉시 경강로2234번길 6",
      "parking": "매장 자체 주차 여부 확인 필요. 거리가 있는 무료 대안으로 새벽시장 주차장 안내.",
      "sources": [
        "https://open.114.ai.kr/s/atooyjwluwcf"
      ],
      "summary": "무료 공영 대안",
      "status": "free",
      "lots": [
        [
          "dawn",
          "매장 기준 공개 위치 자료 약 800m · 도보 경로 확인"
        ]
      ]
    },
    "팡팡 셀프빨래방 관동대점": {
      "address": "강릉시 범일로579번길 29-14",
      "parking": "건물 전용주차 가능 여부 및 조건 확인 필요.",
      "sources": [
        "https://fms.purpleo.co.kr/view/71194"
      ],
      "summary": "주차 확인 필요",
      "status": "check",
      "lots": [],
      "title": "워시팡팡셀프빨래방 관동대점",
      "kakao": "https://place.map.kakao.com/1223167692"
    },
    "모래시계공원": {
      "address": "강릉시 강동면 정동진리 6-2",
      "parking": "공원 인접 공영 구역 이용. 주차장 개방 시간은 현장 안내 확인.",
      "sources": [
        "https://searoad.gtdc.or.kr/buchae_location.html",
        "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=f6e58315-7057-445e-a132-9621b33561fb"
      ],
      "summary": "무료 공원 주차장",
      "status": "free",
      "lots": [
        [
          "hourglass",
          "공원 인접"
        ]
      ]
    },
    "정동심곡 바다부채길": {
      "address": "강릉시 강동면 정동진리 50-13",
      "parking": "정동·심곡 매표소 방향에 맞는 주차장을 선택. 정동 매표소 바로 앞에는 주차장이 없으며 공식 안내 기준 외부 주차장에서 최대 25분.",
      "sources": [
        "https://searoad.gtdc.or.kr/buchae_location.html"
      ],
      "summary": "무료 · 매표소별 주차",
      "status": "free",
      "lots": [
        [
          "jeongdong",
          "정동 매표소 방면 · 도보 시간은 지도 확인"
        ],
        [
          "hourglass",
          "공식 안내: 정동 매표소까지 약 800m, 도보 10~15분"
        ],
        [
          "simgok",
          "심곡 매표소 방면 · 도보 시간은 지도 확인"
        ]
      ],
      "kakao": "https://place.map.kakao.com/88649275"
    },
    "강릉시장": {
      "address": "강릉시 금성로 21",
      "parking": "중앙시장 남대천 둔치 공영주차장 이용. 성탄 행사일 진입 통제와 현장 감면 안내 확인.",
      "sources": [
        "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=66096"
      ],
      "summary": "유료 공영 · 1급지 30분 600원",
      "status": "paid",
      "lots": [
        [
          "market",
          "시장 방향으로 도보 이동"
        ]
      ],
      "title": "강릉 중앙시장",
      "kakao": "https://place.map.kakao.com/18525909"
    },
    "남항진해변 솔바람다리": {
      "address": "강릉시 공항길127번길 67",
      "parking": "관광공사에 솔바람다리 방면과 해변 방면 주차 구역이 안내됨.",
      "sources": [
        "https://access.visitkorea.or.kr/ms/detail.do?cotId=24d422c4-4037-4bda-b18b-787d95f8e02a"
      ],
      "summary": "무료 공영 안내",
      "status": "free",
      "lots": [
        [
          "namhangjin",
          "해변 쪽 공영 구역에서 다리 방면 도보 이동"
        ]
      ]
    },
    "강문해변 솟대다리": {
      "address": "강릉시 강문동 248-4",
      "parking": "강문해변 공영주차장에서 다리 방면으로 도보 이동.",
      "sources": [
        "https://access.visitkorea.or.kr/ms/detail.do?cotId=728e2480-8b56-4f8a-bf80-4cf872439562"
      ],
      "summary": "유료 공영 · 1급지 30분 600원",
      "status": "paid",
      "lots": [
        [
          "gangmun",
          "해변 산책로 이용 · 도보 시간은 지도 확인"
        ]
      ],
      "title": "강문솟대다리",
      "kakao": "https://place.map.kakao.com/27478823"
    },
    "태화펜션": {
      "address": "강릉시 강동면 헌화로 906-9",
      "parking": "예약 안내에 숙소 내 주차와 무료 요금이 표기됨. 객실별 차량 수와 지정 구역은 숙소 확인.",
      "sources": [
        "https://nol.yanolja.com/stay/domestic/3002563?roomTypeId=65048"
      ],
      "summary": "무료 숙소 주차 안내",
      "status": "free",
      "lots": [],
      "kakao": "https://place.map.kakao.com/24975663"
    },
    "기와옥초당순두부 강릉본점": {
      "address": "강릉시 난설헌로 228-7",
      "parking": "매장 정보에 주차 편의시설이 표기됨. 자체 구역·무료 조건·연휴 만차 시 대안 확인 필요.",
      "sources": [
        "https://eatrank.co.kr/매장/기와옥초당순두부-강릉본점"
      ],
      "summary": "주차 안내 있음 · 조건 확인",
      "status": "check",
      "lots": [],
      "kakao": "https://place.map.kakao.com/1312702504"
    },
    "대관령 눈꽃마을 눈썰매장": {
      "address": "평창군 대관령면 차항서녘길 27-22",
      "parking": "눈꽃마을 주차 가능 안내. 입차 방법·요금은 개장 공지와 마을에 확인.",
      "sources": [
        "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=66593",
        "https://koreamate.co.kr/place/801627"
      ],
      "summary": "눈꽃마을 주차 · 요금 확인",
      "status": "check",
      "lots": []
    },
    "발왕산 케이블카": {
      "address": "평창군 대관령면 올림픽로 715",
      "parking": "모나용평 드래곤프라자 탑승장 인근 리조트 주차 구역. 요금·성수기 임시 구역은 현장 확인.",
      "sources": [
        "https://yongpyong.co.kr/kor/convenience/leports/gondola.do",
        "https://www.yongpyong.co.kr/upload/kor/guide_map02.pdf"
      ],
      "summary": "리조트 주차 · 요금 확인",
      "status": "check",
      "lots": [],
      "title": "모나용평 발왕산 관광케이블카"
    },
    "종로김밥 모나용평점": {
      "address": "평창군 대관령면 올림픽로 715 타워콘도 1층",
      "parking": "타워프라자 쪽 리조트 주차 구역. 매장 전용 구역과 무료 조건은 확인 필요.",
      "sources": [
        "https://www.diningcode.com/profile.php?rid=CJGblK84Ezrw",
        "https://www.yongpyong.co.kr/upload/kor/guide_map02.pdf"
      ],
      "summary": "리조트 주차 · 요금 확인",
      "status": "check",
      "lots": [],
      "kakao": "https://place.map.kakao.com/965393773"
    },
    "청년고기장수 강릉노암점": {
      "address": "강릉시 남부로137번길 1, 1층 102호",
      "parking": "자체 주차와 대체 공영주차장 이용 조건 확인 필요.",
      "sources": [
        "https://dining.ayo.pe.kr/restaurant/e942a1054707c564372951250e4a0ec4"
      ],
      "summary": "주차 확인 필요",
      "status": "check",
      "lots": []
    },
    "강릉 월화거리": {
      "address": "강릉시 경강로 2111",
      "parking": "중앙시장 공영 구역을 이용하고 행사 당일 차량 통제 여부를 확인.",
      "sources": [
        "https://access.visitkorea.or.kr/ms/detail.do?cotId=b9560f37-c615-48dd-8c66-28bb6dbae173"
      ],
      "summary": "유료 공영 · 1급지 30분 600원",
      "status": "paid",
      "lots": [
        [
          "market",
          "행사장까지 도보 경로 확인"
        ]
      ]
    },
    "강릉 월화교": {
      "address": "강릉시 성남동 남대천 일대",
      "parking": "중앙시장 공영 구역을 이용하고 행사 당일 차량 통제 여부를 확인.",
      "sources": [
        "https://access.visitkorea.or.kr/ms/detail.do?cotId=b9560f37-c615-48dd-8c66-28bb6dbae173"
      ],
      "summary": "유료 공영 · 1급지 30분 600원",
      "status": "paid",
      "lots": [
        [
          "market",
          "행사장까지 도보 경로 확인"
        ]
      ]
    },
    "강릉일번가게임장": {
      "address": "강릉시 신대학길 17 강릉 일번가 1층",
      "parking": "공개 인허가 자료에 같은 건물의 겜플릭스 강릉 중앙점이 확인됨. 기존 게임장 명칭과 현장 간판 일치 여부, 건물 자체 주차는 확인 필요.",
      "sources": [
        "https://ygp.purpleo.co.kr/view/8815"
      ],
      "summary": "시장 공영 대안 · 현장 확인",
      "status": "check",
      "lots": [
        [
          "market",
          "일번가 건물까지 도보 경로 확인"
        ]
      ],
      "query": "겜플릭스 강릉 중앙점 신대학길 17"
    },
    "맛마루부대찌개": {
      "address": "강릉시 해안로 298-5",
      "parking": "매장 주차 안내 있음. 제휴·무료 이용 시간은 결제 시 매장에 확인.",
      "sources": [
        "https://koreamate.co.kr/place/3536080"
      ],
      "summary": "매장 주차 · 이용 조건 확인",
      "status": "check",
      "lots": [
        [
          "gangmun",
          "공개 위치 자료 직선 약 410m · 도보 경로 확인"
        ]
      ]
    },
    "호리가": {
      "address": "강릉시 임영로 167, 1층 101호",
      "parking": "매장 전용 주차 불가 안내. 서부시장 공영주차장을 이용.",
      "sources": [
        "https://www.diningcode.com/profile.php?rid=PIahSeGte43c"
      ],
      "summary": "유료 공영 · 요금 확인",
      "status": "paid",
      "lots": [
        [
          "west",
          "공개 위치 자료 약 90m · 도보 약 2분 추정"
        ]
      ]
    },
    "강릉시외버스터미널": {
      "address": "강릉시 하슬라로 27",
      "parking": "터미널 자체 주차장의 요금은 확인 필요. 인근 무료 공영 구역을 대안으로 안내.",
      "sources": [
        "https://allnosun.com/terminal/8aotK/parking"
      ],
      "summary": "무료 공영 대안",
      "status": "free",
      "lots": [
        [
          "hongje",
          "터미널 인접 구역 · 승하차 지점까지 도보 경로 확인"
        ]
      ],
      "kakao": "https://place.map.kakao.com/18723804"
    }
  }
};
