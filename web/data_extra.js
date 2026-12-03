// Round 1~5 확장 데이터 (+54 스팟 → 총 131개 스팟 + 실전 생존 툴킷)
// 기존 web/data.js의 HANOI_DATA에 자동 병합됩니다.

(function () {
  if (typeof HANOI_DATA === "undefined") return;

  // 1. 추가 5성급/부티크 호텔 6곳 (총 21곳)
  HANOI_DATA.hotels.push(
    {
      id: "hotel-l7westlake",
      name: "L7 웨스트레이크 하노이 바이 롯데",
      enName: "L7 West Lake Hanoi by Lotte",
      agodaDirect: "https://www.agoda.com/ko-kr/l7-west-lake-hanoi-by-lotte-hotels/hotel/hanoi-vn.html",
      hotelscomDirect: "https://kr.hotels.com/ho92187008/",
      hcDirect: "https://www.hotelscombined.co.kr/hotels/Hanoi,Vietnam-c14065?q=L7+West+Lake+Hanoi",
      prices: { agoda: 155000, hotelscom: 185000, hotelscombined: 162000 },
      area: "서호 (롯데몰 직결)",
      tier: "5성급 신축 라이프스타일",
      price: "15만 ~ 22만 원",
      lat: 21.0760, lng: 105.8127,
      address: "Alley 683 Lạc Long Quân, Tây Hồ, Hà Nội",
      image: IMG.westlake,
      tags: ["23층 인피니티풀", "롯데몰 직결", "신축 5성급"],
      desc: "롯데호텔의 신축 5성급 라이프스타일 호텔. 23층 인피니티 풀, 루프탑 바(Hedonist), 하노이 최대 롯데몰 직결 편의성이 압도적입니다.",
      joiner: "신축 5성급(엄격) — 2인 예약 및 프런트 여권 등록 필수"
    },
    {
      id: "hotel-panpacific",
      name: "팬 퍼시픽 하노이",
      enName: "Pan Pacific Hanoi",
      agodaDirect: "https://www.agoda.com/ko-kr/pan-pacific-hanoi/hotel/hanoi-vn.html",
      hotelscomDirect: "https://kr.hotels.com/ho114496/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Pan_Pacific_Hanoi.htm",
      prices: { agoda: 175000, hotelscom: 195000, hotelscombined: 182000 },
      area: "서호 · 바딘 경계",
      tier: "5성급 클래식",
      price: "17만 ~ 23만 원",
      lat: 21.0499, lng: 105.8397,
      address: "1 Thanh Niên, Ba Đình, Hà Nội",
      image: IMG.westlake,
      tags: ["20층 서밋 바", "사계절 실내수영장", "호수 파노라마"],
      desc: "서호와 쭉박 호수를 동시에 조망하는 정통 5성급 호텔. 20층 더 서밋 바 선셋과 개폐식 유리 지붕 사계절 수영장이 유명합니다.",
      joiner: "정식 5성급(엄격) — 2인 예약 및 신분증 등록 필수"
    },
    {
      id: "hotel-melia",
      name: "멜리아 하노이",
      enName: "Meliá Hanoi",
      agodaDirect: "https://www.agoda.com/ko-kr/melia-hanoi-hotel/hotel/hanoi-vn.html",
      hotelscomDirect: "https://kr.hotels.com/ho201227/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Melia_Hanoi.htm",
      prices: { agoda: 178000, hotelscom: 205000, hotelscombined: 184000 },
      area: "호안끼엠 (프렌치쿼터)",
      tier: "5성급 비즈니스·관광",
      price: "17만 ~ 24만 원",
      lat: 21.0245, lng: 105.8484,
      address: "44B Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
      image: IMG.metropole,
      tags: ["호안끼엠 도보", "야외 수영장", "카지노 보유"],
      desc: "호아로 수용소·호안끼엠·성요셉 성당 도보권의 대형 5성급 호텔. 넓은 객실, 야외 풀, 카지노, The Level 라운지를 갖췄습니다.",
      joiner: "정식 5성급(엄격) — 2인 예약 + 게스트 등록 필수"
    },
    {
      id: "hotel-apricot",
      name: "애프리콧 호텔",
      enName: "Apricot Hotel",
      agodaDirect: "https://www.agoda.com/ko-kr/apricot-hotel/hotel/hanoi-vn.html",
      hotelscomDirect: "https://kr.hotels.com/ho9579363/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Apricot_Hotel.htm",
      prices: { agoda: 138000, hotelscom: 158000, hotelscombined: 145000 },
      area: "호안끼엠 호수 정면",
      tier: "5성급 아트 부티크",
      price: "13만 ~ 17만 원",
      lat: 21.0282, lng: 105.8509,
      address: "136 Hàng Trống, Hoàn Kiếm, Hà Nội",
      image: IMG.hoankiem,
      tags: ["호수 정면 뷰", "10층 루프탑 풀", "네오클래식 아트"],
      desc: "호안끼엠 호수를 정면으로 마주하는 5성급 아트 부티크 호텔. 10층 루프탑 수영장·바(One36)와 가성비 높은 5성급 요금이 강점.",
      joiner: "부티크 5성급 — 2인 예약 및 여권 등록 권장"
    },
    {
      id: "hotel-daewoo",
      name: "하노이 대우 호텔",
      enName: "Hanoi Daewoo Hotel",
      agodaDirect: "https://www.agoda.com/ko-kr/hanoi-daewoo-hotel/hotel/hanoi-vn.html",
      hotelscomDirect: "https://kr.hotels.com/ho69101/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Hanoi_Daewoo_Hotel.htm",
      prices: { agoda: 108000, hotelscom: 138000, hotelscombined: 114000 },
      area: "바딘 (롯데센터 옆)",
      tier: "5성급 가성비 랜드마크",
      price: "10만 ~ 15만 원",
      lat: 21.0309, lng: 105.8120,
      address: "360 Kim Mã, Ba Đình, Hà Nội",
      image: IMG.lotte,
      tags: ["하노이 최대 야외수영장", "가성비 5성급", "롯데마트 인접"],
      desc: "하노이 시내 최대급 라군 정원 수영장(약 80m)과 합리적인 5성급 요금으로 가족·출장·호캉스 가성비가 뛰어납니다.",
      joiner: "정식 5성급 — 2인 예약 및 프런트 등록 필수"
    },
    {
      id: "hotel-somerset",
      name: "서머셋 그랜드 하노이",
      enName: "Somerset Grand Hanoi",
      agodaDirect: "https://www.agoda.com/ko-kr/somerset-grand-hanoi-serviced-residences/hotel/hanoi-vn.html",
      hotelscomDirect: "https://kr.hotels.com/ho1559027/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Somerset_Grand_Hanoi.htm",
      prices: { agoda: 155000, hotelscom: 185000, hotelscombined: 164000 },
      area: "호안끼엠 중심",
      tier: "5성급 서비스드 레지던스",
      price: "15만 ~ 22만 원",
      lat: 21.0257, lng: 105.8457,
      address: "49 Hai Bà Trưng, Hoàn Kiếm, Hà Nội",
      image: IMG.rooftop,
      tags: ["주방·세탁기 완비", "넓은 1~3베드룸", "호안끼엠 도보"],
      desc: "글로벌 체인(Ascott) 운영 정식 서비스드 레지던스. 넓은 거실·주방·야외 풀을 갖추어 가족·장기 도심 체류에 최적입니다.",
      joiner: "레지던스 보안 엄격 — 투숙 인원 기준 사전 예약 필수"
    }
  );

  // 2. 추가 레스토랑 & 감성 카페 16곳 (총 30곳, 모두 ★ 인기 메뉴 Top 5 포함)
  HANOI_DATA.restaurants.push(
    {
      id: "rest-xoiyen",
      name: "쏘이옌 (Xôi Yến)",
      enName: "Xoi Yen",
      category: "야식 · 로컬",
      badge: "자정 영업 야식 1위",
      area: "호안끼엠 구시가지",
      priceRange: "35,000 ~ 70,000 VND",
      lat: 21.0334, lng: 105.8533,
      address: "35B Nguyễn Hữu Huân, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.banhcuon, viewImage: IMG.hoankiem,
      desc: "강황 찰밥 위에 녹두 앙금·돼지고기 조림·닭고기 등을 골라 얹어 먹는 하노이 대표 심야·아침 찰밥 명소.",
      topMenus: [
        { name: "쏘이쎄오 (기본 찰밥)", vn: "Xôi xéo", price: "25,000 VND", note: "강황 기름 찰밥 + 고운 녹두 앙금 + 바삭한 샬롯 튀김" },
        { name: "스페셜 모둠 토핑", vn: "Thập cẩm đặc biệt", price: "45,000 VND", note: "돼지고기 조림·닭고기·차슈·소시지 풀세트" },
        { name: "돼지고기 장조림 토핑", vn: "Thịt kho tàu", price: "25,000 VND", note: "달짝지근하고 부드럽게 졸인 삼겹살 스테디셀러" },
        { name: "닭다리살 토핑", vn: "Gà đùi", price: "35,000 VND", note: "쫄깃하고 담백한 닭다리살로 든든한 한 끼" },
        { name: "중국식 소시지 & 계란", vn: "Lạp xưởng / Trứng kho", price: "11,000~15,000 VND", note: "달콤짭짤 랍쓰엉 소시지와 조림 계란" }
      ]
    },
    {
      id: "rest-phoganh",
      name: "퍼간 (새벽 해장 쌀국수)",
      enName: "Pho Ganh Hang Chieu",
      category: "쌀국수",
      badge: "새벽 03:30 오픈 전설",
      area: "호안끼엠 구시가지",
      priceRange: "40,000 ~ 60,000 VND",
      lat: 21.0367, lng: 105.8532,
      address: "7 Chợ Gạo, Hàng Buồm, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.pho, viewImage: IMG.dongxuan,
      desc: "새벽 3시 30분~오전 10시만 운영하는 하노이 전설의 해장 쌀국수(실내 매장 이전). 음주 후·새벽 도착 필수 코스.",
      topMenus: [
        { name: "소트방 소고기 쌀국수", vn: "Phở sốt vang", price: "40,000~60,000 VND", note: "레드와인·향신료로 푹 끓인 진한 소고기 스튜 시그니처" },
        { name: "레어 소고기 쌀국수", vn: "Phở tái", price: "40,000~50,000 VND", note: "뜨거운 육수에 살짝 데친 야들야들한 생소고기" },
        { name: "웰던 양지 쌀국수", vn: "Phở chín", price: "40,000~50,000 VND", note: "잡내 없이 부드럽게 삶아낸 클래식 양지" },
        { name: "반숙·완숙 모둠 쌀국수", vn: "Phở tái chín", price: "40,000~60,000 VND", note: "생고기와 양지를 함께 즐기는 인기 조합" },
        { name: "꽈이 (튀김 도우)", vn: "Quẩy", price: "10,000 VND", note: "진한 새벽 국물에 푹 적셔 먹는 필수 사이드" }
      ]
    },
    {
      id: "rest-phoganguyet",
      name: "퍼가 응우옛 (닭고기 쌀국수)",
      enName: "Pho Ga Nguyet",
      category: "쌀국수",
      badge: "미슐랭 빕 구르망",
      area: "호안끼엠 구시가지",
      priceRange: "40,000 ~ 80,000 VND",
      lat: 21.0301, lng: 105.8476,
      address: "5B Phủ Doãn, Hoàn Kiếm, Hà Nội (06:00~24:00)",
      foodImage: IMG.pho, viewImage: IMG.hoankiem,
      desc: "자정까지 운영하는 미슐랭 빕 구르망 닭고기 쌀국수 명가. 비빔 닭쌀국수(퍼가쫀)와 닭다리살 부위가 압도적 인기.",
      topMenus: [
        { name: "비빔 닭고기 쌀국수", vn: "Phở gà trộn", price: "45,000~50,000 VND", note: "새콤달콤 특제 소스에 땅콩·허브 비빔 + 맑은 육수 제공" },
        { name: "국물 닭고기 쌀국수", vn: "Phở gà nước", price: "40,000~45,000 VND", note: "닭뼈를 우려낸 맑고 깊은 정통 하노이식" },
        { name: "닭다리살 쌀국수", vn: "Phở gà đùi", price: "50,000~65,000 VND", note: "쫄깃한 껍질과 촉촉한 다리살 최다 주문 부위" },
        { name: "가슴살·날개 쌀국수", vn: "Phở gà lườn / cánh", price: "40,000~80,000 VND", note: "담백한 가슴살 또는 쫄깃한 날개 맞춤 선택" },
        { name: "닭내장·알집 & 꽈이", vn: "Lòng gà / Trứng non", price: "10,000~30,000 VND", note: "진한 고소함의 내장·미성숙 알 토핑" }
      ]
    },
    {
      id: "rest-mienluon",
      name: "미엔르언 동틴 (장어당면)",
      enName: "Mien Luon Dong Thinh",
      category: "향토요리",
      badge: "미슐랭 빕 구르망 · 40년",
      area: "호안끼엠 구시가지",
      priceRange: "35,000 ~ 70,000 VND",
      lat: 21.0322, lng: 105.8461,
      address: "87 Hàng Điếu, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.buncha, viewImage: IMG.dongxuan,
      desc: "40년 전통의 미슐랭 빕 구르망 장어 당면 전문점. 비린내 없이 과자처럼 바삭하게 튀긴 장어와 쫄깃한 당면의 조화.",
      topMenus: [
        { name: "비빔 장어 당면", vn: "Miến trộn", price: "60,000 VND", note: "바삭한 튀김 장어·땅콩·허브 특제 소스 비빔 1위" },
        { name: "국물 장어 당면", vn: "Miến nước", price: "50,000 VND", note: "장어 뼈 육수와 표고버섯·튀김 장어의 깔끔한 조화" },
        { name: "볶음 장어 당면", vn: "Miến xào", price: "70,000 VND", note: "불향 가득 볶아낸 든든한 장어 당면" },
        { name: "장어 죽", vn: "Cháo lươn", price: "50,000 VND", note: "속 편한 아침·해장으로 인기인 부드러운 장어죽" },
        { name: "장어 수프 & 추가 장어", vn: "Súp lươn / Chả lươn", price: "30,000~35,000 VND", note: "걸쭉한 장어 수프와 바삭한 장어 추가" }
      ]
    },
    {
      id: "rest-mrbay",
      name: "미스터 바이 미엔따이 (반쎄오)",
      enName: "Mr Bay Mien Tay",
      category: "향토요리",
      badge: "미슐랭 빕 구르망",
      area: "호안끼엠 구시가지",
      priceRange: "30,000 ~ 165,000 VND",
      lat: 21.0322, lng: 105.8461,
      address: "79 Hàng Điếu, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.banhxeo, viewImage: IMG.dongxuan,
      desc: "하노이에서 남부 메콩델타식 바삭한 대형 반쎄오를 가장 맛있게 내는 미슐랭 빕 구르망 맛집.",
      topMenus: [
        { name: "남부식 전통 반쎄오", vn: "Bánh xèo Nam Bộ", price: "95,000~135,000 VND", note: "새우·돼지고기·숙주 가득 바삭한 대형 반쎄오" },
        { name: "해산물 반쎄오", vn: "Bánh xèo hải sản", price: "165,000 VND", note: "각종 해산물을 듬뿍 넣은 프리미엄 반쎄오" },
        { name: "레몬그라스 돼지고기 꼬치", vn: "Nem lụi", price: "25,000 VND/개", note: "향긋한 레몬그라스 꼬치를 라이스페이퍼에 싸 먹는 필수 사이드" },
        { name: "미니 코코넛 팬케이크", vn: "Bánh khọt", price: "65,000~95,000 VND", note: "한입 크기 바삭한 코코넛 미니 부침개" },
        { name: "반건조 오징어 칠리구이", vn: "Mực một nắng nướng", price: "165,000 VND", note: "쫄깃하고 매콤짭짤한 맥주 안주 별미" }
      ]
    },
    {
      id: "rest-luklak",
      name: "룩락 (Luk Lak)",
      enName: "Luk Lak Vietnamese Restaurant",
      category: "베트남 종합",
      badge: "미슐랭 빕 구르망",
      area: "프렌치쿼터 (오페라하우스 인근)",
      priceRange: "200,000 ~ 500,000 VND",
      lat: 21.0235, lng: 105.8560,
      address: "4A Lê Thánh Tông, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.chaca, viewImage: IMG.opera,
      desc: "소피텔 메트로폴 출신 셰프가 베트남 전역의 전통 요리를 고급스럽게 선보이는 미슐랭 빕 구르망 레스토랑.",
      topMenus: [
        { name: "사파식 흑돼지 숯불구이", vn: "Lợn nướng Sapa", price: "330,000~345,000 VND", note: "막맛 잎에 감싸 구운 흑돼지 + 흑미 찰밥 시그니처" },
        { name: "대나무 꼬치 분짜", vn: "Bún chả que tre", price: "205,000 VND", note: "시나몬 향을 입힌 고급 숯불 분짜" },
        { name: "베텔잎 호주산 안심 구이", vn: "Thăn bò Úc cuốn lá lốt", price: "610,000 VND", note: "안심을 라롯잎에 말아 구운 대표 파인 메뉴" },
        { name: "자두나무 훈제 밤 오리구이", vn: "Vịt hun khói hạt dẻ", price: "475,000 VND", note: "까오방 밤을 채워 훈연한 오리 요리" },
        { name: "하노이 전통 넴란", vn: "Nem rán Hà Nội", price: "160,000 VND", note: "셰프 비법 레시피로 속이 꽉 찬 정통 스프링롤" }
      ]
    },
    {
      id: "rest-doncook",
      name: "돈쿡 (쭝화 한식 · 해장)",
      enName: "Doncook BBQ Trung Hoa",
      category: "한식 · 해장",
      badge: "양평해장국·그릴링 인기",
      area: "쭝화 (미딩 인접)",
      priceRange: "150,000 ~ 350,000 VND",
      lat: 21.0105, lng: 105.7955,
      address: "130 Phố Trung Hòa, Cầu Giấy, Hà Nội",
      foodImage: IMG.gukbap, viewImage: IMG.grandplaza,
      desc: "직원이 옆에서 구워주는 쾌적한 고기 구이와 얼큰한 양평해장국·뼈해장국으로 교민·출장객 평점이 최상위인 한식당.",
      topMenus: [
        { name: "양평해장국", vn: "Canh dạ dày tiết bò", price: "190,000 VND", note: "진하고 얼큰한 국물로 음주 후 해장 최다 추천" },
        { name: "숙성 삼겹살 구이", vn: "Thịt ba chỉ heo", price: "220,000 VND", note: "직원이 직접 구워다 주어 냄새 없이 깔끔한 구이" },
        { name: "뼈해장국 (감자탕)", vn: "Canh xương sườn heo", price: "200,000 VND", note: "푸짐한 등뼈와 구수한 국물" },
        { name: "양념 돼지갈비", vn: "Sườn heo ướp sốt", price: "230,000 VND", note: "달콤짭짤한 양념의 부드러운 갈비" },
        { name: "투뿔 꽃살 / 수원왕갈비", vn: "Sườn bò cao cấp", price: "650,000 VND", note: "접대·단체 외식 프리미엄 소고기" }
      ]
    },
    {
      id: "rest-yukshiri",
      name: "미딩 육시리",
      enName: "Yooksiri BBQ My Dinh",
      category: "한식 · BBQ",
      badge: "통삼겹 + 청국장 + 솥밥",
      area: "미딩 송다 한인타운",
      priceRange: "250,000 ~ 350,000 VND",
      lat: 21.0158, lng: 105.7769,
      address: "119-TT3 KĐT Sông Đà, Mỹ Đình 1, Hà Nội",
      foodImage: IMG.koreanbbq, viewImage: IMG.landmark72,
      desc: "초밀도 통삼겹살, 기본 제공되는 대야 소고기 청국장전골, 테이블 즉석 압력 솥밥 조합으로 미딩 필수 고깃집.",
      topMenus: [
        { name: "초밀도 통삼겹살", vn: "Ba chỉ heo", price: "260,000~320,000 VND", note: "직원이 구워주는 겉바속촉 육즙 통삼겹" },
        { name: "친환경 꽃통목살", vn: "Nạc vai heo", price: "260,000~300,000 VND", note: "스테이크처럼 두툼하고 부드러운 목살" },
        { name: "통항정살 / 통가브리살", vn: "Thịt nọng / diềm thăn", price: "280,000~310,000 VND", note: "묵은지·생와사비와 찰떡궁합 특수부위" },
        { name: "소고기 청국장전골", vn: "Lẩu tương đậu", price: "고기 주문 시 제공", note: "구수하고 진하게 끓여내는 육시리 핵심 별미" },
        { name: "즉석 압력 솥밥", vn: "Cơm niêu", price: "60,000~120,000 VND", note: "테이블 압력밥솥에서 갓 지은 시래기·콩나물 솥밥" }
      ]
    },
    {
      id: "rest-cafedinh",
      name: "카페 딘 (Cafe Dinh)",
      enName: "Cafe Dinh",
      category: "카페",
      badge: "호수 뷰 에그커피 성지",
      area: "호안끼엠 북단",
      priceRange: "25,000 ~ 40,000 VND",
      lat: 21.0328, lng: 105.8525,
      address: "2F, 13 Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.eggcoffee, viewImage: IMG.hoankiem,
      desc: "에그커피 창시자의 따님이 운영하는 2층 빈티지 발코니 카페. 호안끼엠 호수를 내려다보며 마시는 진한 에그커피.",
      topMenus: [
        { name: "핫 에그 커피", vn: "Cà Phê Trứng Nóng", price: "30,000 VND", note: "진한 로부스타 위 묵직한 노른자 폼 시그니처" },
        { name: "아이스 에그 커피", vn: "Cà Phê Trứng Đá", price: "35,000 VND", note: "시원하고 크리미한 깔끔한 조합" },
        { name: "에그 카카오", vn: "Ca Cao Trứng", price: "35,000~40,000 VND", note: "진한 코코아와 에그 폼(논커피 1위)" },
        { name: "에그 말차", vn: "Matcha Trứng", price: "35,000~40,000 VND", note: "쌉싸름한 말차와 달콤한 크림" },
        { name: "전통 블랙/밀크 커피", vn: "Cà Phê Đen / Nâu", price: "25,000~30,000 VND", note: "기본에 충실한 베트남 핀 드립" }
      ]
    },
    {
      id: "rest-loadingt",
      name: "로딩티 카페 (Loading T)",
      enName: "Loading T Cafe",
      category: "카페",
      badge: "1930년대 프랑스 빌라",
      area: "성 요셉 성당 인근",
      priceRange: "35,000 ~ 80,000 VND",
      lat: 21.0285, lng: 105.8495,
      address: "2F, 8 Chân Cầm, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.eggcoffee, viewImage: IMG.metropole,
      desc: "1930년대 프랑스식 고택 2층의 레트로 타일 감성 카페. 은은한 시나몬 향이 감도는 에그커피가 시그니처.",
      topMenus: [
        { name: "시나몬 에그 커피", vn: "Cà Phê Trứng", price: "60,000~80,000 VND", note: "비린내 없이 시나몬 향이 은은한 대표 시그니처" },
        { name: "코코넛 커피", vn: "Cà Phê Cốt Dừa", price: "50,000~65,000 VND", note: "달콤 시원한 코코넛 밀크 크림 블렌딩" },
        { name: "에그 카카오", vn: "Ca Cao Trứng", price: "55,000~70,000 VND", note: "부드러운 에그 크림과 진한 코코아" },
        { name: "베트남 핀/밀크 커피", vn: "Cà Phê Phin / Nâu Đá", price: "35,000~55,000 VND", note: "묵직한 원두와 연유의 클래식 조합" },
        { name: "과일티 & 티라미수", vn: "Trà Trái Cây / Tiramisu", price: "40,000~70,000 VND", note: "상큼한 과일티와 수제 디저트" }
      ]
    },
    {
      id: "rest-blackbird",
      name: "블랙버드 커피",
      enName: "Blackbird Coffee",
      category: "카페",
      badge: "스페셜티 로스터리",
      area: "성 요셉 성당 인근",
      priceRange: "40,000 ~ 75,000 VND",
      lat: 21.0285, lng: 105.8488,
      address: "5 Chân Cầm, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.eggcoffee, viewImage: IMG.hoankiem,
      desc: "오렌지빛 벽면과 직접 로스팅한 베트남 스페셜티 원두로 커피 애호가들에게 극찬받는 하노이 대표 로스터리.",
      topMenus: [
        { name: "에그스프레소", vn: "Eggspresso", price: "65,000~75,000 VND", note: "스페셜티 에스프레소 기반 모던 에그커피" },
        { name: "카페 라떼 / 플랫 화이트", vn: "Flat White", price: "50,000~65,000 VND", note: "로컬 스페셜티 원두의 깔끔한 밀크 밸런스" },
        { name: "콜드 브루 / 슬로우 바", vn: "Cold Brew", price: "50,000~70,000 VND", note: "베트남 산지 원두의 산미와 향미" },
        { name: "아메리카노", vn: "Americano", price: "40,000~45,000 VND", note: "산뜻한 산미와 바디감의 정석" },
        { name: "하우스 페이스트리", vn: "Croissant / Banana Bread", price: "35,000~65,000 VND", note: "매장에서 구운 크루아상·시나몬롤" }
      ]
    },
    {
      id: "rest-highlands",
      name: "하이랜드 커피 호안끼엠",
      enName: "Highlands Coffee Le Thai To",
      category: "카페",
      badge: "호수 서쪽 현행 대표점",
      area: "호안끼엠 호변",
      priceRange: "35,000 ~ 69,000 VND",
      lat: 21.0270, lng: 105.8512,
      address: "38-40 Lê Thái Tổ, Hoàn Kiếm, Hà Nội (구 함까맵 철거)",
      foodImage: IMG.eggcoffee, viewImage: IMG.hoankiem,
      desc: "베트남 국민 커피 체인. 구 함까맵 지점 철거 후 호안끼엠 호수 서쪽 레타이또점이 최고의 뷰 거점입니다.",
      topMenus: [
        { name: "핀 쓰어 다", vn: "Phin Sữa Đá", price: "35,000~55,000 VND", note: "진한 핀 드립 + 연유 + 얼음 국민 커피" },
        { name: "골든 로터스 티", vn: "Trà Sen Vàng", price: "50,000~65,000 VND", note: "연꽃 우롱차 + 치즈폼 + 연자 토핑 베스트셀러" },
        { name: "그린티 프리즈", vn: "Freeze Trà Xanh", price: "55,000~69,000 VND", note: "말차 슬러시 + 젤리 + 휘핑크림" },
        { name: "핀디 아몬드·크림밀크", vn: "PhinDi Hạnh Nhân", price: "45,000~55,000 VND", note: "부드러운 핀 커피 + 아몬드·펄" },
        { name: "복숭아 티 & 스틱 반미", vn: "Trà Đào / Bánh Mì Que", price: "19,000~65,000 VND", note: "상큼한 과일티와 바삭한 파테 스틱 반미" }
      ]
    },
    {
      id: "rest-trangtien",
      name: "짱띠엔 아이스크림",
      enName: "Kem Trang Tien",
      category: "카페",
      badge: "1958년 하노이 명물",
      area: "짱띠엔 거리 (44번지)",
      priceRange: "12,000 ~ 25,000 VND",
      lat: 21.0253, lng: 105.8546,
      address: "44 Phố Tràng Tiền, Hoàn Kiếm, Hà Nội (구 35번지 종료)",
      foodImage: IMG.eggcoffee, viewImage: IMG.opera,
      desc: "하노이 시민들의 추억이 담긴 국민 아이스크림. 구 35번지 본점 영업 종료 후 인근 44번지 매장에서 정상 영업 중.",
      topMenus: [
        { name: "꼼(풋쌀) 아이스크림 바", vn: "Kem Que Cốm", price: "12,000~15,000 VND", note: "하노이 특산 어린 풋쌀의 은은하고 구수한 향 1위" },
        { name: "녹두 아이스크림 바", vn: "Kem Que Đậu Xanh", price: "12,000~15,000 VND", note: "부드럽고 고소한 전통 베스트셀러" },
        { name: "코코넛 밀크 아이스크림", vn: "Kem Que Sữa Dừa", price: "12,000~15,000 VND", note: "진하고 크리미한 코코넛 밀크" },
        { name: "타로 아이스크림", vn: "Kem Que Khoai Môn", price: "12,000~15,000 VND", note: "과하지 않은 단맛의 고소한 토란 맛" },
        { name: "와플 콘 (바닐라/카카오)", vn: "Kem Ốc Quế", price: "15,000~25,000 VND", note: "바삭한 콘에 담아주는 클래식 소프트콘" }
      ]
    },
    {
      id: "rest-caramen",
      name: "케엠 카라멜 항탄 (즈엉호아)",
      enName: "Kem Caramen Duong Hoa",
      category: "카페",
      badge: "8,000동 로컬 디저트",
      area: "바딘 항탄 거리",
      priceRange: "8,000 ~ 35,000 VND",
      lat: 21.0417, lng: 105.8474,
      address: "29 Phố Hàng Than, Ba Đình, Hà Nội",
      foodImage: IMG.eggcoffee, viewImage: IMG.longbien,
      desc: "1990년대 중반부터 사랑받아온 하노이 카라멜 푸딩·흑미 요거트 골목의 원조 격 로컬 디저트 맛집.",
      topMenus: [
        { name: "전통 카라멜 푸딩", vn: "Caramen Truyền Thống", price: "8,000 VND", note: "부드러운 커스터드 푸딩 + 시럽 + 간 얼음 시그니처" },
        { name: "토핑 믹스 카라멜", vn: "Caramen Thập Cẩm", price: "25,000~35,000 VND", note: "타피오카 펄·코코넛밀크·과일이 풍성한 믹스" },
        { name: "흑미 요거트", vn: "Sữa Chua Nếp Cẩm", price: "20,000~30,000 VND", note: "수제 요거트 + 발효 흑찰밥 쫀득·새콤달콤 별미" },
        { name: "통코코넛 아이스크림", vn: "Kem Trái Dừa", price: "30,000~50,000 VND", note: "실제 코코넛 껍질에 담은 비주얼 디저트" },
        { name: "코코넛 젤리 & 화채", vn: "Thạch Dừa / Hoa Quả Dầm", price: "20,000~35,000 VND", note: "생과일·연유·얼음을 비벼 먹는 로컬 간식" }
      ]
    },
    {
      id: "rest-notecoffee",
      name: "더 노트 커피",
      enName: "The Note Coffee",
      category: "카페",
      badge: "포스트잇 호수뷰 명소",
      area: "호안끼엠 북단 광장",
      priceRange: "30,000 ~ 60,000 VND",
      lat: 21.0315, lng: 105.8525,
      address: "64 Lương Văn Can, Hoàn Kiếm, Hà Nội",
      foodImage: IMG.eggcoffee, viewImage: IMG.hoankiem,
      desc: "전 세계 여행자의 포스트잇이 벽면을 가득 채운 하노이 대표 포토 감성 카페. 3~4층 창가 호수 뷰가 일품.",
      topMenus: [
        { name: "에그 커피", vn: "Cà Phê Trứng", price: "45,000~60,000 VND", note: "호수 뷰와 함께 즐기는 진한 커스터드 에그커피" },
        { name: "코코넛 커피 프라페", vn: "Cà Phê Cốt Dừa", price: "45,000~60,000 VND", note: "시원하고 달콤한 코코넛 슬러시 커피" },
        { name: "전통 드립 커피", vn: "Cà Phê Đen / Sữa Đá", price: "30,000~45,000 VND", note: "깔끔한 베트남 정통 블랙·연유 커피" },
        { name: "레드벨벳 케이크", vn: "Red Velvet Cake", price: "35,000~60,000 VND", note: "커피와 곁들이기 좋은 부드러운 케이크" },
        { name: "채식 반미", vn: "Bánh Mì Chay", price: "28,000 VND", note: "가볍게 요기하기 좋은 가성비 스낵" }
      ]
    },
    {
      id: "rest-traincafe",
      name: "레일웨이 뚜언 카페 (기찻길)",
      enName: "Railway Tuan Cafe",
      category: "카페",
      badge: "기찻길 원조 직관 카페",
      area: "기찻길 거리 (쩐푸)",
      priceRange: "35,000 ~ 70,000 VND",
      lat: 21.0304, lng: 105.8443,
      address: "No. 5 Trần Phú (바리케이드 112 인근), Hoàn Kiếm, Hà Nội",
      foodImage: IMG.eggcoffee, viewImage: IMG.trainstreet,
      desc: "기찻길 마을 출입 통제 구역 내에서 주인 안내를 받아 안전하게 기차 통과를 바로 코앞에서 직관하는 인기 카페.",
      topMenus: [
        { name: "에그 커피", vn: "Cà Phê Trứng", price: "35,000~60,000 VND", note: "기차를 기다리며 즐기는 부드러운 에그폼 커피" },
        { name: "소금 커피", vn: "Cà Phê Muối", price: "35,000~60,000 VND", note: "단짠 크림이 매력적인 인기 메뉴" },
        { name: "코코넛 커피", vn: "Cà Phê Cốt Dừa", price: "35,000~60,000 VND", note: "고소한 코코넛 슬러시와 진한 커피" },
        { name: "아이스 밀크 커피", vn: "Cà Phê Sữa Đá", price: "25,000~40,000 VND", note: "시원한 베트남 기본 연유 커피" },
        { name: "패션프루트 주스 / 맥주", vn: "Nước Chanh Leo / Bia", price: "30,000~50,000 VND", note: "야간 기차 직관과 찰떡궁합 음료" }
      ]
    }
  );

  // 3. 신규 카테고리: 관광 명소 10곳
  HANOI_DATA.landmarks = [
    {
      id: "lm-hcm", name: "호치민 묘소", enName: "Ho Chi Minh Mausoleum", area: "바딘 구",
      hours: "화·수·목·토·일 오전 (07:30~11:00, 월·금 휴관)", fee: "무료 (박물관 구역 별도)",
      lat: 21.0367, lng: 105.8347, address: "2 Hùng Vương, Ba Đình, Hà Nội", image: IMG.metropole,
      desc: "호치민 주석이 안치된 국가 기념물. 바딘 광장 국기 게양(06:00)·하강식(21:00) 관람 가능. 반바지·민소매 입장 엄격 금지, 07:30 이전 도착 권장."
    },
    {
      id: "lm-vanmieu", name: "문묘 (국자감)", enName: "Temple of Literature", area: "동다 구",
      hours: "매일 08:00~17:00 (야간 3D 매핑 일부 18:30~22:30)", fee: "주간 70,000 VND / 야간 199,000 VND",
      lat: 21.0286, lng: 105.8356, address: "58 Quốc Tử Giám, Đống Đa, Hà Nội", image: IMG.hoankiem,
      desc: "1070년 건립된 베트남 최초 국립대학이자 공자 사당. 유네스코 기록유산 82개 거북 비석과 규문각, 5개 전통 정원이 핵심."
    },
    {
      id: "lm-stjoseph", name: "성 요셉 성당", enName: "St. Joseph's Cathedral", area: "호안끼엠 구시가지",
      hours: "광장 24시간 / 내부 08:00~11:00, 14:00~17:00", fee: "무료",
      lat: 21.0287, lng: 105.8489, address: "40 Nhà Chung, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      desc: "1886년 파리 노트르담 대성당을 본뜬 네오고딕 성당. 주변 콩카페·퍼10 리꾸옥수·로딩티와 함께 도보 코스로 필수."
    },
    {
      id: "lm-hoalo", name: "호아로 수용소 박물관", enName: "Hoa Lo Prison", area: "호안끼엠",
      hours: "매일 08:00~17:00 (연중무휴)", fee: "성인 50,000 VND",
      lat: 21.0254, lng: 105.8464, address: "1 Hỏa Lò, Hoàn Kiếm, Hà Nội", image: IMG.metropole,
      desc: "프랑스 식민기 정치범 수용소이자 베트남전 미군 포로 수용소('하노이 힐튼'). 오디오 가이드 대여 시 몰입도가 매우 높습니다."
    },
    {
      id: "lm-thanglong", name: "탕롱 황성", enName: "Imperial Citadel of Thang Long", area: "바딘 구",
      hours: "화~일 08:00~17:00 (월요일 휴관)", fee: "성인 100,000 VND",
      lat: 21.0357, lng: 105.8403, address: "19C Hoàng Diệu, Ba Đình, Hà Nội", image: IMG.metropole,
      desc: "1010년부터 13세기 동안 왕조 중심지였던 유네스코 세계문화유산. 도안몬 성문, 하노이 깃대 탑, 지하 작전 벙커(D67) 필수 관람."
    },
    {
      id: "lm-tranquoc", name: "쩐꾸옥 사원", enName: "Tran Quoc Pagoda", area: "서호 (Tay Ho)",
      hours: "매일 07:30~11:30, 13:30~18:30 (점심 휴게)", fee: "무료",
      lat: 21.0478, lng: 105.8370, address: "46 Thanh Niên, Tây Hồ, Hà Nội", image: IMG.westlake,
      desc: "6세기 건립된 하노이 최고(最古) 불교 사원. 서호 반도 위 15m 붉은 육각 연꽃탑과 일몰 풍경이 장관입니다."
    },
    {
      id: "lm-opera", name: "하노이 오페라하우스", enName: "Hanoi Opera House", area: "프렌치쿼터",
      hours: "외관 상시 (2026~2028 대규모 복원 공사로 내부 휴관)", fee: "외관 무료",
      lat: 21.0242, lng: 105.8578, address: "01 Tràng Tiền, Hoàn Kiếm, Hà Nội", image: IMG.opera,
      desc: "1911년 완공된 프랑스 보자르 양식 랜드마크. 2026년 현재 내부 복원 중이므로 8월 혁명 광장 외관 포토 스팟으로 추천."
    },
    {
      id: "lm-lottesky", name: "롯데센터 65층 전망대", enName: "LOTTE Hanoi Sky", area: "바딘 구",
      hours: "매일 09:30~22:30 (마감 22:00)", fee: "성인 약 230,000 VND",
      lat: 21.0318, lng: 105.8121, address: "65F, 54 Liễu Giai, Ba Đình, Hà Nội", image: IMG.lotte,
      desc: "지상 272m 투명 유리 스카이워크에서 하노이 360도 전경 감상. 매표소는 지하 1층(B1), 일몰 1시간 전 입장 추천."
    },
    {
      id: "lm-longbienbridge", name: "롱비엔 다리", enName: "Long Bien Bridge", area: "호안끼엠 · 롱비엔",
      hours: "24시간 개방 (차량 금지, 도보·오토바이만)", fee: "무료",
      lat: 21.0433, lng: 105.8589, address: "Near Trần Nhật Duật St, Hoàn Kiếm, Hà Nội", image: IMG.longbien,
      desc: "홍강을 가로지르는 2km 역사 철교. 일출·일몰 골든아워 레트로 포토 성지(실제 기차 운행하므로 보행자 통로 주의)."
    },
    {
      id: "lm-ngocson", name: "호안끼엠 응옥썬 사당", enName: "Ngoc Son Temple", area: "호안끼엠 호수",
      hours: "월~금 07:00~18:00 / 토·일 07:00~21:00", fee: "성인 50,000 VND",
      lat: 21.0305, lng: 105.8525, address: "Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      desc: "붉은 목조 테훅 다리를 건너 입장하는 호수 위 사당. 붓탑과 거대 자라 박제 전시, 아침 8시·일몰 촬영 추천."
    }
  ];

  // 4. 신규 카테고리: 근교 투어 6곳
  HANOI_DATA.daytrips = [
    {
      id: "dt-halong", name: "하롱베이 크루즈", enName: "Ha Long Bay Cruise", duration: "편도 2.5~3시간 (1박 2일 추천)",
      price: "당일 $35~90 / 1박2일 $130~250+", lat: 20.9000, lng: 107.2000, address: "Hạ Long Bay, Quảng Ninh",
      image: IMG.westlake, desc: "2,000여 개 석회암 카르스트 섬, 승솟 동굴, 티톱 전망대, 카약·선상 일몰. 한적함을 원하면 란하베이 노선 추천."
    },
    {
      id: "dt-ninhbinh", name: "닌빈 짱안 · 땀꼭", enName: "Ninh Binh Trang An & Tam Coc", duration: "편도 2~2.5시간 (당일치기 최적)",
      price: "그룹 $25~45 / 프라이빗 $85~160+", lat: 20.2167, lng: 105.9373, address: "Tràng An / Tam Cốc, Ninh Bình",
      image: IMG.golf, desc: "'육지의 하롱베이' 나룻배 투어 + 항무아 500계단 전망대 + 호아루 고대 수도. 예약 시 짱안/땀꼭 중 1곳과 항무아 포함 확인."
    },
    {
      id: "dt-sapa", name: "사파 (판시판 · 계단식 논)", enName: "Sapa Highland", duration: "편도 5~6시간 리무진 (2박 3일 권장)",
      price: "1박2일 $80~130 / 2박3일 $150~250+", lat: 21.3402, lng: 103.8442, address: "Sa Pa, Lào Cai",
      image: IMG.golf, desc: "므엉호아 계단식 논 트레킹, 깟깟 소수민족 마을, 인도차이나 최고봉 판시판 케이블카($34 별도). 야간열차보다 고속도로 리무진 밴 추천."
    },
    {
      id: "dt-battrang", name: "밧짱 도자기 마을", enName: "Bat Trang Ceramic Village", duration: "편도 30~45분 (반나절 자유여행)",
      price: "입장 무료 / 물레 체험 $1~3 / 투어 $15~40", lat: 20.9833, lng: 105.9333, address: "Bát Tràng, Gia Lâm, Hà Nội",
      image: IMG.dongxuan, desc: "수백 년 전통 도자기 시장, 물레 성형 체험, 밧짱 도자기 박물관. 그랩 편도 $6~10으로 가볍게 다녀오기 좋습니다."
    },
    {
      id: "dt-perfume", name: "흐엉 사원 (향수사원)", enName: "Perfume Pagoda", duration: "차량 1.5~2시간 + 나룻배 1시간 (당일)",
      price: "그룹 $40~60 (케이블카 $10~15 별도)", lat: 20.6258, lng: 105.7431, address: "Hương Sơn, Mỹ Đức, Hà Nội",
      image: IMG.westlake, desc: "옌 강 나룻배 풍경과 석회암 동굴 안 흐엉띡 본전. 교통·보트 수속이 복잡해 소규모 그룹 데이 투어 이용이 안전합니다."
    },
    {
      id: "dt-bavi", name: "바비 국립공원", enName: "Ba Vi National Park", duration: "편도 1.5~2시간 (당일치기)",
      price: "입장료 60,000 VND / 투어 $40~85", lat: 21.0780, lng: 105.3583, address: "Ba Vì, Hà Nội",
      image: IMG.golf, desc: "이끼 낀 프랑스 폐성당, 1,300계단 정상 사원, 선인장 온실, 11월 야생 해바라기 언덕. 정상은 서늘해 겉옷 필수."
    }
  ];

  // 5. 신규 카테고리: 쇼핑 & 환전 8곳
  HANOI_DATA.shopping = [
    {
      id: "sp-lottemall", name: "롯데몰 웨스트레이크 하노이", enName: "Lotte Mall West Lake", area: "서호 (Tây Hồ)",
      hours: "매일 09:30~22:00", items: "유니클로·자라·무인양품 + B1 롯데마트(G7·콘삭·마카다미아 4~25만 동)",
      lat: 21.0760, lng: 105.8127, address: "272 Võ Chí Công, Tây Hồ, Hà Nội", image: IMG.westlake,
      tip: "하노이 최대 최신 복합몰 + 아쿠아리움. 귀국 날 쇼핑·식사·카페를 한 번에 해결하기 최적."
    },
    {
      id: "sp-lottemart", name: "롯데마트 바딘점 (롯데센터 B1)", enName: "Lotte Mart Ba Dinh", area: "바딘 구",
      hours: "매일 08:00~22:00", items: "마카다미아·캐슈넛(7~25만 동), 건망고(4~9만), 달리치약(6~12만), G7·아치카페(4~9만)",
      lat: 21.0324, lng: 105.8126, address: "54 Liễu Giai, Ba Đình, Hà Nội", image: IMG.lotte,
      tip: "한국어 안내·인기 기념품 코너 완벽 정리. 출국 전날 저녁은 계산 줄이 길어 낮 방문 추천."
    },
    {
      id: "sp-hanggai", name: "항가이 실크거리", enName: "Hang Gai Silk Street", area: "호안끼엠 구시가지",
      hours: "매일 08:30~21:00", items: "실크 스카프(15~40만 동), 맞춤 셔츠(50~120만), 맞춤 아오자이·정장(250만+)",
      lat: 21.0315, lng: 105.8505, address: "Phố Hàng Gai, Hoàn Kiếm, Hà Nội", image: IMG.dongxuan,
      tip: "맞춤옷은 가봉·수선 위해 최소 48시간 여유 두고 초반 주문. 100% 천연 뽕나무 실크 여부 확인."
    },
    {
      id: "sp-trangtienplaza", name: "짱띠엔 플라자", enName: "Trang Tien Plaza", area: "프렌치쿼터",
      hours: "매일 09:30~21:30", items: "루이비통·디올·까르띠에·롤렉스·버버리 등 정품 명품 백화점",
      lat: 21.0215, lng: 105.8520, address: "24 Hai Bà Trưng, Hoàn Kiếm, Hà Nội", image: IMG.opera,
      tip: "프랑스 식민지 양식 랜드마크 백화점. 수입 관세로 한국보다 비쌀 수 있으나 Tax Free 환급·더위 피하기 좋음."
    },
    {
      id: "sp-royalcity", name: "빈컴 메가몰 로열시티", enName: "Vincom Mega Mall Royal City", area: "탄쑤언 구",
      hours: "평일 10:00~22:00 / 주말 09:30~22:00", items: "SPA·데카트론·WinMart(B2) + 베트남 최대 실내 아이스링크",
      lat: 21.0003, lng: 105.8146, address: "72A Nguyễn Trãi, Thanh Xuân, Hà Nội", image: IMG.rooftop,
      tip: "거대한 지하 연결 몰이라 기둥 번호 촬영 필수. 우기·폭염 시 반나절 실내 코스로 적합."
    },
    {
      id: "sp-aeon", name: "에이온몰 롱비엔", enName: "AEON Mall Long Bien", area: "롱비엔 구",
      hours: "평일 10:00~22:00 / 주말 09:00~22:00", items: "일본식 AEON 슈퍼마켓 델리(초밥·도시락), 로컬 패션, 생활잡화",
      lat: 21.0276, lng: 105.8991, address: "27 Cổ Linh, Long Biên, Hà Nội", image: IMG.longbien,
      tip: "일본식 위생 관리로 델리·초밥 퀄리티가 뛰어남. 호안끼엠에서 그랩으로 약 15~20분."
    },
    {
      id: "sp-hangbac", name: "항박 금은방 환전거리", enName: "Hang Bac Gold & Exchange", area: "호안끼엠 구시가지",
      hours: "매일 08:00~21:30", items: "수수료 없는 사설 환전(Quang Huy 130 / Kim Linh 67 Hàng Bạc)",
      lat: 21.0333, lng: 105.8525, address: "130 Phố Hàng Bạc, Hoàn Kiếm, Hà Nội", image: IMG.dongxuan,
      tip: "USD $100 무결점 신권 최고 우대. 받은 VND는 카운터에서 즉시 장수 검수 필수."
    },
    {
      id: "sp-hatrung", name: "하쭝 금은방 (꾸옥찐 환전소)", enName: "Quoc Trinh Ha Trung Exchange", area: "호안끼엠 북서쪽",
      hours: "월~토 09:00~17:00 (일요일 휴무)", items: "한국인 원화 5만 원권 직환전 최고 우대 명소",
      lat: 21.0304, lng: 105.8460, address: "27-29 Phố Hà Trung, Hoàn Kiếm, Hà Nội", image: IMG.dongxuan,
      tip: "구김 없는 5만 원권 신권 직환전 효율 최상! 계산기 금액 확인 후 현장에서 즉시 검수하세요."
    }
  ];

  // 6. 신규 카테고리: 검증된 건전 스파 & 이발소 8곳
  HANOI_DATA.spas = [
    {
      id: "spa-mido", name: "미도스파 (Mido Spa)", enName: "Mido Spa", area: "호안끼엠 구시가지",
      hours: "매일 09:00~23:30", price90: "90분 62~73만 동 (팁 포함 플랫폼 상품 다수)",
      lat: 21.0319, lng: 105.8484, address: "11 P. Hàng Mành, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      tip: "한국인 평점 최상위. 카카오톡 채널 사전 예약 및 10~15분 전 도착 필수."
    },
    {
      id: "spa-sen", name: "센스파 (Sen Spa 항한 본점)", enName: "Sen Spa Hanoi", area: "호안끼엠 구시가지",
      hours: "매일 10:00~22:00", price90: "90분 55~65만 동 (팁 자율 5~10만 동)",
      lat: 21.0313, lng: 105.8503, address: "38 Hàng Hành, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      tip: "오전 해피아워(10~13시) 10% 할인 프로모션 자주 운영. 유사 상호와 주소 구분 주의."
    },
    {
      id: "spa-lessence", name: "레상스 드 라 비 스파", enName: "L'essence De La Vie Spa", area: "호안끼엠 구시가지",
      hours: "매일 09:00~22:00", price90: "플랫폼 할인가 90분 60~100만 동 (정가 139만+)",
      lat: 21.0320, lng: 105.8500, address: "99 Hàng Gai, Hoàn Kiếm, Hà Nội", image: IMG.metropole,
      tip: "Klook·KKday 사전 할인 예약 필수. 120분 패키지 이용 시 무료 식사 제공 혜택 유명."
    },
    {
      id: "spa-mf", name: "MF 부티크 스파", enName: "MF Spa Hanoi", area: "호안끼엠 (보칸 골목)",
      hours: "매일 09:30~00:30/01:00", price90: "90분 75~89만 동 (팁 자율 5~10만 동)",
      lat: 21.0285, lng: 105.8502, address: "11 Ngõ Báo Khánh, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      tip: "자정 넘어까지 영업해 야간 일정·야시장 후 피로 풀기에 최적. 카드 수수료 3% 있어 현금 권장."
    },
    {
      id: "spa-orient", name: "오리엔트 스파", enName: "Orient Spa", area: "성 요셉 성당 인근",
      hours: "매일 10:00~22:00", price90: "90분 50~80만 동 (플랫폼 예약 기준)",
      lat: 21.0286, lng: 105.8489, address: "26 Ấu Triệu, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      tip: "성 요셉 성당·콩카페 바로 옆 도보 동선. 최소 하루 전 카카오톡/WhatsApp 예약 권장."
    },
    {
      id: "spa-labelle", name: "라벨 비 스파 (La Belle Vie)", enName: "La Belle Vie Spa", area: "호안끼엠 구시가지",
      hours: "매일 09:00~22:00", price90: "90분 119~149만 동 (플랫폼 할인 추천)",
      lat: 21.0315, lng: 105.8521, address: "48 Lương Văn Can, Hoàn Kiếm, Hà Nội", image: IMG.metropole,
      tip: "고급 부티크 힐링 스파. 120분 패키지 무료 식사 프로모션 및 플랫폼 사전 할인 확인."
    },
    {
      id: "spa-threetabom", name: "쓰리따봉 스파 (미딩 건전)", enName: "Three Tabom Spa", area: "미딩 더가든몰",
      hours: "매일 10:00~24:00", price90: "90분 70만 동 (팁·부가세 포함 정찰제)",
      lat: 21.0154, lng: 105.7779, address: "The Garden Mall G+1F, Mễ Trì, Mỹ Đình, Hà Nội", image: IMG.grandplaza,
      tip: "100% 프라이빗 룸 + 한국어 소통 + 무료 짐 보관. 골프 라운딩 후 또는 출국 전 동선 최상."
    },
    {
      id: "spa-gohyang", name: "고향이발관 (미딩 황제 케어)", enName: "Gohyang Barbershop My Dinh", area: "미딩 한인타운",
      hours: "매일 09:00~22:00", price90: "80~90분 풀케어 약 40만 동 (팁 5~10만 동)",
      lat: 21.0170, lng: 105.7765, address: "Số 24 TT4 Trần Văn Lai, Mỹ Đình, Hà Nội", image: IMG.grandplaza,
      desc: "족욕·면도·귀청소·오이팩·전신 마사지·샴푸 풀케어 100% 건전 이발소(남녀·가족 가능). 구시가지엔 명동이발관(50만 동) 추천.",
      tip: "족욕·면도·귀청소·오이팩·전신 마사지·샴푸 풀케어(남녀·가족 가능). 구시가지엔 명동이발관 추천."
    }
  ];

  // 7. 실전 생존 툴킷 데이터 (베트남어 회화 12선 · 월별 날씨 · 공항/비상연락처)
  HANOI_DATA.phrases = [
    { ko: "안녕하세요", vn: "Xin chào", pron: "신 짜오", tag: "기본" },
    { ko: "감사합니다", vn: "Cảm ơn", pron: "깜 언", tag: "기본" },
    { ko: "여기요! (직원 호출)", vn: "Em ơi!", pron: "엠 어이!", tag: "식당" },
    { ko: "이거 하나 주세요", vn: "Cho tôi một cái này", pron: "쪼 또이 못 까이 나이", tag: "식당" },
    { ko: "고수 빼주세요", vn: "Không cho rau mùi", pron: "콤 쪼 라우 무이", tag: "식당" },
    { ko: "얼음 빼주세요", vn: "Không đá", pron: "콤 다", tag: "식당" },
    { ko: "물티슈 안 써요", vn: "Không dùng khăn lạnh", pron: "콤 중 칸 란", tag: "식당" },
    { ko: "계산서 주세요", vn: "Tính tiền giúp tôi", pron: "띤 띠엔 줍 또이", tag: "식당" },
    { ko: "얼마예요?", vn: "Bao nhiêu tiền?", pron: "바오 니에우 띠엔?", tag: "쇼핑" },
    { ko: "깎아주세요", vn: "Giảm giá đi", pron: "쟘 쟈 디", tag: "쇼핑" },
    { ko: "여기서 세워주세요", vn: "Dừng ở đây nhé", pron: "중 어 다이 녜", tag: "택시" },
    { ko: "마사지 세게 / 약하게", vn: "Làm mạnh / Làm nhẹ", pron: "람 만 / 람 녜", tag: "스파" }
  ];

  HANOI_DATA.weather = [
    { m: "1월", low: "14.6°", high: "20.0°", rain: "28mm", season: "건기", note: "연중 가장 쌀쌀, 경량패딩·맨투맨" },
    { m: "2월", low: "16.2°", high: "21.3°", rain: "19mm", season: "건기", note: "선선·안개, 가디건·바람막이" },
    { m: "3월", low: "18.7°", high: "23.5°", rain: "55mm", season: "건기", note: "온화한 봄, 긴팔·얇은 겉옷" },
    { m: "4월", low: "21.9°", high: "27.7°", rain: "79mm", season: "건기", note: "따뜻·쾌적, 반팔+얇은 셔츠" },
    { m: "5월", low: "24.5°", high: "31.7°", rain: "188mm", season: "우기", note: "더위·스콜 시작, 우산 필수" },
    { m: "6월", low: "26.3°", high: "33.8°", rain: "231mm", season: "우기", note: "최고 기온, 린넨·선크림" },
    { m: "7월", low: "26.5°", high: "33.3°", rain: "300mm", season: "우기", note: "소나기 빈번, 방수 샌들" },
    { m: "8월", low: "25.8°", high: "32.5°", rain: "335mm", season: "우기", note: "강수량 최대·태풍 주의" },
    { m: "9월", low: "24.7°", high: "31.6°", rain: "195mm", season: "우기", note: "늦더위, 후반부 강수 감소" },
    { m: "10월", low: "22.4°", high: "29.6°", rain: "126mm", season: "건기", note: "여행 최적기 시작, 쾌적" },
    { m: "11월", low: "19.2°", high: "26.3°", rain: "48mm", season: "건기", note: "최고의 여행 시즌, 맑고 선선" },
    { m: "12월", low: "15.4°", high: "22.1°", rain: "24mm", season: "건기", note: "비 적고 쌀쌀, 겉옷 필수" }
  ];
})();
