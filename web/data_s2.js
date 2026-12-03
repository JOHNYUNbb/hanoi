// Season 2 확장 데이터 (+41개 검증 스팟 → 총 172개 스팟 + 테마별 완성 코스 4종)

(function () {
  if (typeof HANOI_DATA === "undefined") return;

  // 1. 추가 수제맥주 브루어리 & 힙한 칵테일 바 6곳 (밤문화 총 38곳)
  HANOI_DATA.nightlife.push(
    {
      id: "nl-pasteur", name: "파스퇴르 스트리트 크래프트 비어", type: "수제맥주 · 펍", area: "성 요셉 성당 뒤",
      price: "크래프트 탭 9.5~14.5만 동 / 6종 샘플러 25~28.5만 동", hours: "매일 11:00 ~ 23:00",
      lat: 21.0287, lng: 105.8505, address: "1 Ấu Triệu, Hoàn Kiếm, Hà Nội", image: IMG.tahien,
      desc: "베트남 1세대 수제맥주 브루어리 탭룸. 자스민 IPA, 패션프루트 위트 등 현지 식재료 시그니처 맥주로 유명."
    },
    {
      id: "nl-standingbar", name: "스탠딩 바 (Standing Bar)", type: "수제맥주 · 펍", area: "쭉박 호수 (바딘)",
      price: "수제맥주 8~14만 동 / 타파스·꼬치 2.5~7.5만 동", hours: "평일 15~24시 / 주말 12~24시",
      lat: 21.0470, lng: 105.8402, address: "170 Phố Trấn Vũ, Trúc Bạch, Ba Đình, Hà Nội", image: IMG.westlake,
      desc: "베트남 로컬 수제맥주·사이다 20종 로테이션 탭 보유. 2층 발코니에서 쭉박 호수 선셋을 감상하는 힙한 펍."
    },
    {
      id: "nl-7bridges", name: "7 브릿지스 하노이 탭룸", type: "수제맥주 · 펍", area: "서호 쑤언지우",
      price: "드래프트 9~16만 동 (월~목 15~18시 30% 해피아워) / 50cm 피자 44.5만+", hours: "매일 12:00 ~ 23:00",
      lat: 21.0611, lng: 105.8278, address: "104 Xuân Diệu, Tây Hồ, Hà Nội", image: IMG.westlake,
      desc: "다낭 기반 7 Bridges 서호 플래그십 탭룸. 다양한 IPA 온탭과 50cm 초대형 뉴욕 스타일 피자로 외국인·로컬 인기."
    },
    {
      id: "nl-biasanhdieu", name: "비아 사인 디에우 (Bia Sành Điệu)", type: "수제맥주 · 펍", area: "꺼우저이 (쭝화 인근)",
      price: "수제맥주 8~18만 동 / 식사 포함 1인 15~30만 동", hours: "매일 10:00 ~ 23:30",
      lat: 21.0155, lng: 105.8003, address: "30 Lưu Quang Vũ, Yên Hòa, Cầu Giấy, Hà Nội", image: IMG.rooftop,
      desc: "Pasteur Street·7 Bridges·Heart of Darkness 등 베트남 인기 수제맥주를 한자리에서 온탭으로 즐기는 대형 펍."
    },
    {
      id: "nl-beeznees", name: "비즈니스 1920s (Bee'Znees)", type: "스피이크이지 · 재즈 바", area: "호안끼엠 풍흥",
      price: "시그니처 칵테일 18~35만 동", hours: "매일 19:00 ~ 01:00",
      lat: 21.0331, lng: 105.8455, address: "163 Phùng Hưng, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      desc: "비밀 책장 뒤에 입구가 숨겨진 1920년대 금주법 시대 컨셉 스피이크이지 바. 빈티지 무드와 재즈 선율이 매력."
    },
    {
      id: "nl-gallerybespoke", name: "갤러리 비스포크 칵테일 바", type: "스피이크이지 · 재즈 바", area: "호안끼엠 풍흥",
      price: "비스포크 맞춤 칵테일 15~30만 동+", hours: "매일 18:30 ~ 02:00",
      lat: 21.0357, lng: 105.8461, address: "95 Phùng Hưng, Hoàn Kiếm, Hà Nội", image: IMG.rooftop,
      desc: "바텐더가 취향·기분에 맞춰 즉석으로 커스텀 칵테일을 제조해 주는 아트 갤러리 감성의 하이엔드 바."
    }
  );

  // 2. 추가 5성급/부티크 호텔 6곳 (호텔 총 27곳, 3사 가격 & 직행 URL 완비)
  HANOI_DATA.hotels.push(
    {
      id: "hotel-dolce", name: "돌체 바이 윈덤 하노이 골든 레이크", enName: "Dolce by Wyndham Hanoi Golden Lake",
      agodaDirect: "https://www.agoda.com/ko-kr/dolce-by-wyndham-hanoi-golden-lake",
      hotelscomDirect: "https://www.hotels.com/h59346681.hotel-info",
      hcDirect: "https://www.hotelscombined.co.kr/hotels/Hanoi,Vietnam-c14065?q=Dolce+by+Wyndham+Hanoi+Golden+Lake",
      prices: { agoda: 132000, hotelscom: 158000, hotelscombined: 142000 },
      area: "동다 · 장보 호수 (바딘 경계)", tier: "5성급 24K 골드 랜드마크", price: "13만 ~ 20만 원",
      lat: 21.0292, lng: 105.8218, address: "B7 Giảng Võ, Ba Đình, Hà Nội", image: IMG.lotte,
      tags: ["24K 금장 인피니티풀", "가성비 5성급", "바딘 중심"],
      desc: "외관·객실·루프탑 인피니티 풀까지 24K 금장 콘셉트로 유명한 윈덤 5성급 호텔. 독특한 호캉스 가성비가 뛰어납니다.",
      joiner: "정식 5성급 — 2인 기준 예약 및 신분증 등록 필수"
    },
    {
      id: "hotel-sheraton", name: "쉐라톤 하노이 호텔", enName: "Sheraton Hanoi Hotel",
      agodaDirect: "https://www.agoda.com/ko-kr/sheraton-hanoi-hotel/hotel/hanoi-vn.html",
      hotelscomDirect: "https://www.hotels.com/ho996505/sheraton-hanoi-hotel-hanoi-vietnam/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Sheraton_Hanoi_Hotel.htm",
      prices: { agoda: 178000, hotelscom: 205000, hotelscombined: 188000 },
      area: "서호 (Tay Ho)", tier: "5성급 메리어트 리조트", price: "17만 ~ 26만 원",
      lat: 21.0614, lng: 105.8314, address: "K5 Nghi Tàm, 11 Xuân Diệu, Tây Hồ, Hà Nội", image: IMG.westlake,
      tags: ["서호 정원·야외풀", "메리어트 계열", "클럽 라운지"],
      desc: "서호 변 한적한 정원과 야외 수영장, Oven D'or 뷔페로 유명한 메리어트 계열 5성급 리조트 호텔.",
      joiner: "메리어트 5성급(엄격) — 2인 예약 및 여권 등록 필수"
    },
    {
      id: "hotel-sheratonwest", name: "쉐라톤 하노이 웨스트", enName: "Sheraton Hanoi West",
      agodaDirect: "https://www.agoda.com/sheraton-hanoi-west/hotel/hanoi-vn.html",
      hotelscomDirect: "https://www.hotels.com/ho3918847/sheraton-hanoi-west-hanoi-vietnam/",
      hcDirect: "https://www.hotelscombined.co.kr/hotels/Hanoi,Vietnam-c14065?q=Sheraton+Hanoi+West",
      prices: { agoda: 152000, hotelscom: 178000, hotelscombined: 162000 },
      area: "미딩 (남뚜리엠)", tier: "5성급 메리어트 비즈니스", price: "15만 ~ 22만 원",
      lat: 21.0273, lng: 105.7675, address: "36 Lê Đức Thọ, Mỹ Đình 2, Nam Từ Liêm, Hà Nội", image: IMG.jwmarriott,
      tags: ["미딩 한인타운 인접", "대형 야외풀", "레지던스형 객실"],
      desc: "미딩 경기장·한인타운과 가까운 메리어트 계열 5성급(구 크라운 플라자). 골프·출장·장기 투숙에 최적.",
      joiner: "메리어트 5성급(엄격) — 2인 예약 및 프런트 등록 필수"
    },
    {
      id: "hotel-pullman", name: "풀만 하노이", enName: "Pullman Hanoi Hotel",
      agodaDirect: "https://www.agoda.com/pullman-hanoi-hotel/hotel/hanoi-vn.html",
      hotelscomDirect: "https://www.hotels.com/ho523534/pullman-hanoi-hotel-hanoi-vietnam/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Pullman_Hanoi_Hotel.htm",
      prices: { agoda: 158000, hotelscom: 182000, hotelscombined: 168000 },
      area: "동다 · 깟린 (바딘 경계)", tier: "5성급 아코르", price: "15만 ~ 21만 원",
      lat: 21.0295, lng: 105.8280, address: "40 Cát Linh (61 Giảng Võ), Đống Đa, Hà Nội", image: IMG.grandplaza,
      tags: ["아코르 5성급", "야외 수영장", "문묘·호안끼엠 인접"],
      desc: "깟린 메트로역 도보권의 아코르 5성급 호텔. 깔끔한 비즈니스·관광 거점과 24시간 피트니스·야외풀 보유.",
      joiner: "아코르 5성급 — 2인 예약 및 신분증 등록 필수"
    },
    {
      id: "hotel-lasiesthangbe", name: "라 시에스타 프리미엄 항베", enName: "La Siesta Premium Hang Be",
      agodaDirect: "https://www.agoda.com/hanoi-la-siesta-premium-hang-be/hotel/hanoi-vn.html",
      hotelscomDirect: "https://www.hotels.com/ho35198708/la-siesta-premium-hang-be-hanoi-vietnam/",
      hcDirect: "https://www.hotelscombined.co.kr/hotels/Hanoi,Vietnam-c14065?q=La+Siesta+Premium+Hang+Be",
      prices: { agoda: 145000, hotelscom: 172000, hotelscombined: 155000 },
      area: "호안끼엠 (구시가지)", tier: "4.5성급 럭셔리 부티크", price: "14만 ~ 21만 원",
      lat: 21.0338, lng: 105.8508, address: "27 Hàng Bè, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      tags: ["라이트하우스 스카이바", "호수·수상인형극 도보", "인도차이나 인테리어"],
      desc: "라이트하우스 스카이 바를 보유한 라 시에스타 프리미엄 라인. 호안끼엠·구시가지 최상급 입지와 극찬받는 서비스.",
      joiner: "부티크 호텔 — 2인 예약 및 프런트 신분증 등록 권장"
    },
    {
      id: "hotel-movenpick", name: "모벤픽 호텔 하노이 센터", enName: "Movenpick Hotel Hanoi Centre",
      agodaDirect: "https://www.agoda.com/movenpick-hotel-hanoi-centre/hotel/hanoi-vn.html",
      hotelscomDirect: "https://www.hotels.com/ho481549/movenpick-hotel-hanoi-centre-hanoi-vietnam/",
      hcDirect: "https://www.hotelscombined.co.kr/Hotel/Movenpick_Hotel_Hanoi.htm",
      prices: { agoda: 162000, hotelscom: 188000, hotelscombined: 174000 },
      area: "호안끼엠 (프렌치쿼터)", tier: "5성급 아코르 리노베이션", price: "16만 ~ 23만 원",
      lat: 21.0251, lng: 105.8439, address: "83A Lý Thường Kiệt, Hoàn Kiếm, Hà Nội", image: IMG.metropole,
      tags: ["전면 리노베이션", "스위스 다이닝", "프렌치쿼터 중심"],
      desc: "전면 리노베이션을 마친 프렌치풍 아코르 5성급 호텔. 호아로 수용소·호안끼엠 도보권과 세련된 객실 컨디션이 강점.",
      joiner: "아코르 5성급(엄격) — 2인 사전 예약 및 여권 등록 필수"
    }
  );

  // 3. 추가 미슐랭 1스타/셀렉티드 파인 다이닝 7곳 + 로컬 빕구르망/노포 8곳 (맛집 총 45곳!)
  HANOI_DATA.restaurants.push(
    {
      id: "rest-gia", name: "지아 (Gia)", enName: "Gia Hanoi", category: "미슐랭 1스타", badge: "★ 미슐랭 1스타",
      area: "동다 (문묘 앞)", priceRange: "2,500,000 ~ 3,500,000 VND++", lat: 21.0275, lng: 105.8358,
      address: "61 Văn Miếu, Đống Đa, Hà Nội", foodImage: IMG.chaca, viewImage: IMG.metropole,
      desc: "베트남 전통 미식 유산과 제로 웨이스트 철학을 현대 테이스팅 코스로 승화한 미슐랭 1스타 파인 다이닝 (최대 60일 전 예약).",
      topMenus: [
        { name: "디너 시즌 테이스팅 코스", vn: "Dinner Tasting Menu", price: "3,500,000 VND++", note: "10~12코스 베트남 미식 여정 대표 풀코스" },
        { name: "런치 시즌 테이스팅 코스", vn: "Lunch Tasting Menu", price: "2,500,000 VND++", note: "핵심 콘셉트를 7~8코스로 압축한 런치 입문 코스" },
        { name: "포크 & 장어 아뮤즈 부쉬", vn: "Pork & Eel", price: "코스 포함", note: "산간 훈연 돼지고기 풍미 시그니처 스타터" },
        { name: "타이거 새우 & 생선 콘지", vn: "Tiger Prawn / Fish Congee", price: "코스 포함", note: "로컬 허브와 발효 산미가 조화된 해산물 코스" },
        { name: "에그 커피 파인 디저트", vn: "Egg Coffee Dessert", price: "코스 포함", note: "하노이 에그커피를 재해석한 시그니처 피날레" }
      ]
    },
    {
      id: "rest-hibana", name: "히바나 바이 코키 (카펠라)", enName: "Hibana by Koki", category: "미슐랭 1스타", badge: "★ 미슐랭 1스타",
      area: "카펠라 하노이 B1", priceRange: "3,500,000 ~ 8,500,000 VND++", lat: 21.0258, lng: 105.8567,
      address: "B1F Capella Hanoi, 11 Lê Phụng Hiểu, Hoàn Kiếm", foodImage: IMG.koreanbbq, viewImage: IMG.opera,
      desc: "14석 한정 프라이빗 히노키 카운터에서 오키나와 희귀 와규와 일본 직송 해산물을 즐기는 미슐랭 1스타 데판야키.",
      topMenus: [
        { name: "시그니처 데판야키 세트", vn: "Signature Teppanyaki", price: "8,500,000 VND++", note: "일본 직송 최상급 식재료 총망라 풀코스" },
        { name: "야에야마 쿄리 와규 스테이크", vn: "Yaeyama Kyori Beef", price: "코스 포함", note: "오키나와산 희귀 흑모 와규 극대화된 마블링" },
        { name: "홋카이도 털게 & 우니", vn: "Hokkaido Crab & Uni", price: "코스 포함", note: "주 2회 일본 공수 제철 갑각류와 성게알" },
        { name: "활 전복 & 스파이니 랍스터", vn: "Abalone & Lobster", price: "코스 포함", note: "셰프 라이브 철판 조리 핵심 해산물 코스" },
        { name: "은대구 사이쿄 & 트러플 아이스크림", vn: "Black Cod & Ice Cream", price: "코스 포함", note: "정통 일본식 화입과 수제 디저트 피날레" }
      ]
    },
    {
      id: "rest-onvit", name: "온비트 (ONVIT)", enName: "ONVIT Hanoi", category: "미슐랭 1스타", badge: "★ 미슐랭 1스타 (모던 한식)",
      area: "그랜드플라자 3층 (쭝화)", priceRange: "1,700,000 ~ 3,200,000 VND++", lat: 21.0077, lng: 105.7972,
      address: "3F Grand Plaza, 117 Trần Duy Hưng, Cầu Giấy", foodImage: IMG.koreanbbq, viewImage: IMG.grandplaza,
      desc: "전통 한식 발효 장(醬)과 베트남 로컬 식재료를 결합해 미슐랭 1스타를 획득한 모던 한식 파인 다이닝.",
      topMenus: [
        { name: "디너 9코스 테이스팅 메뉴", vn: "Dinner 9-Course", price: "3,200,000 VND++", note: "한식 발효와 베트남 테루아의 조화 풀코스" },
        { name: "ST25 쌀 전복죽", vn: "Abalone Porridge ST25", price: "코스 포함", note: "베트남 최고급 ST25 쌀 + 진한 전복 내장 시그니처" },
        { name: "한우 불고기 & 한우 등심", vn: "Hanwoo Sirloin", price: "코스 포함", note: "숯불 향과 집밥 반찬·안동 쌀밥 메인" },
        { name: "부채새우 & 나박김치", vn: "Slipper Lobster & Kimchi", price: "코스 포함", note: "달큰한 베트남 부채새우와 시원한 물김치" },
        { name: "우설 떡갈비 & 크리스피 골수", vn: "Tteokgalbi & Bone Marrow", price: "코스 포함", note: "전통 떡갈비에 바삭한 식감을 더한 창작 육류" }
      ]
    },
    {
      id: "rest-chapter", name: "챕터 다이닝 (Chapter Dining)", enName: "Chapter Dining", category: "미슐랭 셀렉티드", badge: "미슐랭 셀렉티드",
      area: "성 요셉 성당 인근", priceRange: "2,150,000 VND++~", lat: 21.0290, lng: 105.8490,
      address: "12C Chân Cầm, Hoàn Kiếm, Hà Nội (일요일 휴무)", foodImage: IMG.chaca, viewImage: IMG.hoankiem,
      desc: "북부 산간 식재료와 비장탄 숯불 그릴, 스토리텔링 엽서를 결합한 10~13코스 파인 다이닝 (디너 전용).",
      topMenus: [
        { name: "북부 베트남 시즌 10~13코스", vn: "Seasonal Storytelling", price: "2,150,000 VND++", note: "스토리텔링 엽서와 함께하는 2.5~3시간 코스" },
        { name: "숯불 구이 와규 A5 & 자색미", vn: "Charcoal Wagyu A5", price: "코스 포함", note: "비장탄 직화 와규와 로컬 발효 자색 쌀" },
        { name: "전복 & 숯불 재 소금 누들", vn: "Abalone & Ash Salt", price: "코스 포함", note: "그릴 재 소금으로 감칠맛을 살린 해산물" },
        { name: "갑오징어 & 새우 불향 코스", vn: "Cuttlefish & Prawn", price: "코스 포함", note: "오픈 키친 불향 밸런스가 뛰어난 해산물" },
        { name: "땅콩 & 클레멘타인 디저트", vn: "Peanut & Clementine", price: "코스 포함", note: "상큼한 시트러스와 고소한 견과류 마무리" }
      ]
    },
    {
      id: "rest-tung", name: "퉁 다이닝 (T.U.N.G Dining)", enName: "T.U.N.G Dining", category: "미슐랭 셀렉티드", badge: "미슐랭 셀렉티드",
      area: "호안끼엠 중심", priceRange: "2,500,000 ~ 3,500,000 VND", lat: 21.0269, lng: 105.8500,
      address: "2C Quang Trung, Hoàn Kiếm, Hà Nội", foodImage: IMG.chaca, viewImage: IMG.metropole,
      desc: "노르딕 미니멀리즘과 베트남 식재료를 결합한 18~21 마이크로 테이스팅 코스. 30석 한정(3~4주 전 예약).",
      topMenus: [
        { name: "시즌 18~21 마이크로 코스", vn: "Seasonal 18-21 Courses", price: "2,500,000~3,500,000 VND", note: "전위적 테크닉의 노르딕·베트남 테이스팅" },
        { name: "해체주의 쌀국수", vn: "Deconstructed Phở", price: "코스 포함", note: "쌀국수의 진한 풍미를 한 입에 응축한 대표작" },
        { name: "푸아그라 & 캐비아 창작", vn: "Foie Gras & Caviar", price: "코스 포함", note: "열대과일 리덕션·허브 오일과 고급 식재료 결합" },
        { name: "구아바 숙성 굴", vn: "Guava-Cured Oysters", price: "코스 포함", note: "과일 산미와 바다의 신선함을 살린 스타터" },
        { name: "스노우 크랩 & 카라비네로스", vn: "Snow Crab & Prawns", price: "코스 포함", note: "대담한 식감 대비의 해산물 창작 코스" }
      ]
    },
    {
      id: "rest-labri", name: "라브리 (Labri)", enName: "Labri Oriental Neo Bistro", category: "미슐랭 셀렉티드", badge: "미슐랭 셀렉티드 (한국인 셰프)",
      area: "하이바쯩 구", priceRange: "1,980,000 VND++", lat: 21.0146, lng: 105.8499,
      address: "2F, 113 Bùi Thị Xuân, Hai Bà Trưng, Hà Nội", foodImage: IMG.chaca, viewImage: IMG.rooftop,
      desc: "지준혁 셰프가 프랑스 정통 테크닉에 한·일·베트남 터치를 더한 오리엔탈 네오 비스트로 (월~토 디너).",
      topMenus: [
        { name: "데일리 7코스 테이스팅", vn: "Daily 7-Course", price: "1,980,000 VND++", note: "프렌치와 한·일·베트남 감각의 완성도 높은 7코스" },
        { name: "호주산 와규 / 양갈비 구이", vn: "Wagyu / Lamb Rack", price: "코스 포함", note: "메인 선택지 1위의 정교한 육류 구이" },
        { name: "단새우 콜드 파스타", vn: "Amaebi Cold Pasta", price: "코스 포함", note: "진한 비스크 소스와 달콤한 단새우 시그니처" },
        { name: "머레이 대구 팬시어드", vn: "Murray Cod Beurre Blanc", price: "코스 포함", note: "사케 뵈르 블랑 소스를 곁들인 부드러운 생선" },
        { name: "불고기 컵 & 푸아그라 테린", vn: "Bulgogi Cup & Terrine", price: "코스 포함", note: "아시아·프렌치 퓨전 시그니처 스타터" }
      ]
    },
    {
      id: "rest-codam", name: "꼬담짜이 (Cồ Đàm Chay)", enName: "Co Dam Chay", category: "미슐랭 셀렉티드", badge: "미슐랭 · 비건 파인",
      area: "호안끼엠", priceRange: "680,000 ~ 880,000 VND", lat: 21.0225, lng: 105.8476,
      address: "68A Trần Hưng Đạo, Hoàn Kiếm, Hà Nội", foodImage: IMG.banhcuon, viewImage: IMG.metropole,
      desc: "불교 철학과 참파 문화에서 영감을 받은 합리적 가격대의 고급 비건 파인 다이닝.",
      topMenus: [
        { name: "베트남 나마스테 세트 (9~11코스)", vn: "Vietnam Namaste Set", price: "880,000 VND", note: "베트남 전역 전통 요리를 비건 파인으로 재해석" },
        { name: "참 나마스테 세트", vn: "Cham Namaste Set", price: "880,000 VND", note: "참파 문화와 불교적 미학을 담은 스페셜 코스" },
        { name: "하노이 나마스테 런치 세트", vn: "Hanoi Namaste Set", price: "680,000 VND", note: "평일 런치 전용 합리적 채식 파인 코스" },
        { name: "연꽃 흑빵 흰목이버섯 수프", vn: "Súp Sen Tuyết", price: "세트 포함", note: "연꽃 모양 검은 빵 그릇 속 진한 크림 수프" },
        { name: "버섯 퍼 꾸온", vn: "Phở Cuốn Nhân Nấm", price: "세트 포함", note: "생쌀국수 피에 제철 버섯·허브를 만 에피타이저" }
      ]
    },
    {
      id: "rest-bunchachan", name: "분짜 짠 (Bún Chả Chan)", enName: "Bun Cha Chan", category: "분짜", badge: "미슐랭 빕 구르망",
      area: "하이바쯩 구", priceRange: "40,000 ~ 60,000 VND", lat: 21.0114, lng: 105.8507,
      address: "114 Mai Hắc Đế, Hai Bà Trưng, Hà Nội", foodImage: IMG.buncha, viewImage: IMG.hoankiem,
      desc: "찍어 먹는 느억맘 대신 은은하고 맑은 뼈 육수를 면과 숯불고기에 직접 부어 먹는 미슐랭 빕 구르망 분짜.",
      topMenus: [
        { name: "분짜 짠 (국물 분짜)", vn: "Bún Chả Chan", price: "40,000~60,000 VND", note: "따뜻하고 맑은 뼈 육수를 부어 먹는 독보적 시그니처" },
        { name: "차 미엥 (숯불 삼겹살)", vn: "Chả Miếng", price: "세트 포함", note: "주문 즉시 숯불에 노릇하고 촉촉하게 구운 삼겹" },
        { name: "차 밤 (판형 돼지 완자)", vn: "Chả Băm", price: "세트 포함", note: "큼직한 판형으로 구워 썰어내는 육즙 가득 완자" },
        { name: "차 쓰엉 송 (허브잎 고기말이)", vn: "Chả Xương Sông", price: "세트 포함", note: "향긋한 쓰엉송 잎에 고기를 말아 구운 별미" },
        { name: "넴 란 / 베텔잎 소고기", vn: "Nem Rán / Bò Lá Lốt", price: "40,000~60,000 VND", note: "주문 즉시 튀겨 바삭한 넴과 향긋한 소고기 구이" }
      ]
    },
    {
      id: "rest-phoboautrieu", name: "퍼보 어우찌에우 (Phở Tư Lùn)", enName: "Pho Bo Au Trieu", category: "쌀국수", badge: "미슐랭 빕 구르망",
      area: "성 요셉 성당 옆", priceRange: "40,000 ~ 80,000 VND", lat: 21.0282, lng: 105.8505,
      address: "34 Ấu Triệu, Hoàn Kiếm, Hà Nội", foodImage: IMG.pho, viewImage: IMG.hoankiem,
      desc: "뽀얗고 진한 사골·생강 육수(남딘식)와 두드려 연육한 생소고기로 현지인 줄이 끊이지 않는 미슐랭 빕 구르망.",
      topMenus: [
        { name: "퍼보 따이 (연육 생소고기)", vn: "Phở Bò Tái", price: "55,000~65,000 VND", note: "두드려 부드러운 생소고기 + 뽀얀 진국 육수 1위" },
        { name: "퍼보 찐 / 남 / 가우", vn: "Phở Chín / Nạm / Gầu", price: "55,000~75,000 VND", note: "양지·치마살·차돌 부위 묵직한 정통 조합" },
        { name: "퍼보 솟방 (와인 스튜)", vn: "Phở Bò Sốt Vang", price: "60,000~80,000 VND", note: "와인과 향신료로 뭉근히 끓인 부드러운 스튜" },
        { name: "퍼보 따이 란 (볶음 고기)", vn: "Phở Bò Tái Lăn", price: "60,000~80,000 VND", note: "센 불에 볶아 고소한 육향을 강조한 메뉴" },
        { name: "꿔이 & 반숙 계란", vn: "Quẩy & Trứng Chần", price: "5,000~10,000 VND", note: "진한 사골 국물에 적셔 먹는 필수 사이드" }
      ]
    },
    {
      id: "rest-phokhoihoi", name: "퍼 코이호이 (특수부위 쌀국수)", enName: "Pho Khoi Hoi", category: "쌀국수", badge: "미슐랭 빕 구르망",
      area: "호안끼엠 구시가지", priceRange: "45,000 ~ 90,000 VND", lat: 21.0357, lng: 105.8461,
      address: "50C Hàng Vải, Hoàn Kiếm, Hà Nội", foodImage: IMG.pho, viewImage: IMG.dongxuan,
      desc: "20시간 끓인 맑은 육수에 소 아롱사태(로이 루아) 등 특수부위를 얹어 조기 품절되는 미슐랭 빕 구르망.",
      topMenus: [
        { name: "퍼 로이 루아 (아롱사태)", vn: "Phở Lõi Rùa", price: "65,000~90,000 VND", note: "쫄깃·아삭한 아롱사태 중심 부위 조기 품절 시그니처" },
        { name: "퍼 가우 지온 (아삭 차돌)", vn: "Phở Gầu Giòn", price: "55,000~85,000 VND", note: "느끼하지 않고 아삭하게 씹히는 프리미엄 차돌" },
        { name: "퍼 보 따이 란", vn: "Phở Bò Tái Lăn", price: "55,000~85,000 VND", note: "맑은 육수에 센 불 볶음 소고기의 불향 조화" },
        { name: "퍼 보 찐 / 남", vn: "Phở Bò Chín / Nạm", price: "45,000~75,000 VND", note: "장시간 정교하게 삶은 부드러운 양지·사태" },
        { name: "퍼 보 솟방", vn: "Phở Bò Sốt Vang", price: "55,000~85,000 VND", note: "깊은 풍미의 와인 소고기 스튜 쌀국수" }
      ]
    },
    {
      id: "rest-banhcuon", name: "반꾸온 바쑤언", enName: "Banh Cuon Ba Xuan", category: "향토요리", badge: "미슐랭 셀렉티드",
      area: "바딘 호에냐이", priceRange: "30,000 ~ 55,000 VND", lat: 21.0395, lng: 105.8458,
      address: "16 Dốc Hòe Nhai, Ba Đình, Hà Nội", foodImage: IMG.banhcuon, viewImage: IMG.longbien,
      desc: "맷돌로 간 쌀반죽을 천 위에 얇게 쪄내어 돼지고기·목이버섯을 말고 계피 소시지를 곁들이는 미슐랭 셀렉티드 노포.",
      topMenus: [
        { name: "정통 돼지고기 반꾸온", vn: "Bánh Cuốn Nhân Thịt", price: "35,000~50,000 VND", note: "얇은 쌀피 + 돼지고기·목이버섯 + 샬롯 튀김 정석" },
        { name: "계란 반꾸온", vn: "Bánh Cuốn Trứng", price: "20,000 VND", note: "쌀피 속에 반숙 계란을 통째로 쪄낸 고소한 별미" },
        { name: "계피 소시지 세트 (차 퀘)", vn: "Bánh Cuốn Chả Quế", price: "35,000~50,000 VND", note: "은은한 계피 향 돼지고기 소시지 조합" },
        { name: "전통 햄 세트 (조 루아)", vn: "Bánh Cuốn Giò Lụa", price: "35,000~50,000 VND", note: "탱글한 전통 베트남 햄 곁들임" },
        { name: "풋쌀 완자 추가 (차 꼼)", vn: "Bánh Cuốn Chả Cốm", price: "35,000~50,000 VND", note: "하노이 풋쌀이 들어간 향긋한 쫀득 완자" }
      ]
    },
    {
      id: "rest-phocuon", name: "응우싸 퍼꾸온 훙벤", enName: "Pho Cuon Hung Ben", category: "향토요리", badge: "응우싸 반도 원조 노포",
      area: "쭉박 호수 · 응우싸", priceRange: "55,000 ~ 100,000 VND", lat: 21.0440, lng: 105.8410,
      address: "118 Trấn Vũ (구 33 Ngũ Xã), Ba Đình, Hà Nội", foodImage: IMG.banhcuon, viewImage: IMG.westlake,
      desc: "서호·쭉박 호수 산책 후 필수 코스! 촉촉한 생쌀국수 말아먹는 퍼꾸온과 바삭하게 부풀린 퍼 찌엔 퐁이 명물.",
      topMenus: [
        { name: "전통 퍼꾸온 (10개)", vn: "Phở Cuốn Truyền Thống", price: "95,000~100,000 VND", note: "생쌀국수 피에 볶음 소고기·허브를 말아 느억맘에 콕" },
        { name: "퍼 찌엔 퐁 (바삭 튀김 쌀국수)", vn: "Phở Chiên Phồng", price: "60,000~100,000 VND", note: "부풀려 튀긴 쌀국수 위에 걸쭉한 소고기 그레이비 1위" },
        { name: "퍼 찌엔 쯩 (계란 쌀국수전)", vn: "Phở Chiên Trứng", price: "60,000~80,000 VND", note: "계란물을 입혀 바삭하게 부친 고소한 쌀국수전" },
        { name: "소고기 볶음 쌀국수", vn: "Phở Xào Thịt Bò", price: "60,000~80,000 VND", note: "센 불에 볶아낸 진한 풍미의 볶음 쌀국수" },
        { name: "하노이 넴 란", vn: "Nem Rán Hà Nội", price: "50,000~70,000 VND", note: "퍼꾸온과 나눠 먹기 좋은 바삭한 스프링롤" }
      ]
    },
    {
      id: "rest-banhmimama", name: "반미 마마 (Banh Mi Mama)", enName: "Banh Mi Mama", category: "반미", badge: "성요셉 성당 1위 반미",
      area: "성 요셉 성당 인근", priceRange: "25,000 ~ 45,000 VND", lat: 21.0293, lng: 105.8493,
      address: "54 Lý Quốc Sư, Hoàn Kiếm, Hà Nội (현금 권장)", foodImage: IMG.banhmi, viewImage: IMG.hoankiem,
      desc: "반미 25와 쌍벽을 이루는 구시가지 가성비 반미 성지. 3만 동대 푸짐한 모둠 반미와 바삭한 눌러 굽기가 일품.",
      topMenus: [
        { name: "반미 탑깜 (모둠 시그니처)", vn: "Bánh Mì Thập Cẩm", price: "30,000~35,000 VND", note: "돼지고기·햄·파테·계란후라이·특제 소스 풀토핑" },
        { name: "반미 가 (치킨 반미)", vn: "Bánh Mì Gà", price: "25,000~40,000 VND", note: "바삭한 닭고기와 매콤달콤 마요 소스 조합" },
        { name: "계란 파테 반미", vn: "Bánh Mì Trứng Pate", price: "25,000~30,000 VND", note: "갓 구운 계란과 진한 수제 파테의 가성비 메뉴" },
        { name: "차슈 돼지고기 반미", vn: "Bánh Mì Xá Xíu", price: "30,000~40,000 VND", note: "달콤짭짤 차슈와 아삭한 무·당근 피클" },
        { name: "반미 차오 (철판 반미)", vn: "Bánh Mì Chảo", price: "35,000~45,000 VND", note: "지글지글 철판 소고기·달걀 소스에 바게트 찍먹" }
      ]
    },
    {
      id: "rest-bunrieu", name: "분리에우 꾸아 항박", enName: "Bun Rieu Cua 11 Hang Bac", category: "향토요리", badge: "구시가지 민물게 국수",
      area: "호안끼엠 항박 거리", priceRange: "25,000 ~ 65,000 VND", lat: 21.0331, lng: 105.8523,
      address: "11 Hàng Bạc, Hoàn Kiếm, Hà Nội", foodImage: IMG.pho, viewImage: IMG.dongxuan,
      desc: "순수 민물게 살과 토마토·발효 식초로 끓여낸 새콤하고 개운한 북부식 게살 국수 노포.",
      topMenus: [
        { name: "분리에우 다이두 (풀토핑)", vn: "Bún Riêu Đầy Đủ", price: "45,000~65,000 VND", note: "게살·튀긴 두부·소고기·돼지 귀 햄 풀토핑 1위" },
        { name: "분리에우 꾸아 다우 (기본)", vn: "Bún Riêu Cua Đậu", price: "30,000~45,000 VND", note: "깔끔한 토마토 민물게 육수와 튀긴 두부 정통" },
        { name: "분리에우 보 (소고기 추가)", vn: "Bún Riêu Bò", price: "40,000~55,000 VND", note: "얇은 소고기를 데쳐 깊은 감칠맛을 더한 메뉴" },
        { name: "분리에우 조 (베트남 햄)", vn: "Bún Riêu Giò", price: "40,000~55,000 VND", note: "부드러운 게살과 오독오독 햄의 식감 조화" },
        { name: "분리에우 옥 & 꿔이", vn: "Bún Riêu Ốc / Quẩy", price: "45,000~65,000 VND", note: "우렁이 토핑과 바삭한 튀김빵 현지인 추천 조합" }
      ]
    },
    {
      id: "rest-bunoc", name: "분옥 코후에 (우렁이 국수)", enName: "Bun Oc Co Hue", category: "향토요리", badge: "MSG 없는 전통 노포",
      area: "호안끼엠 구시가지", priceRange: "40,000 ~ 80,000 VND", lat: 21.0364, lng: 105.8511,
      address: "43 Nguyễn Siêu, Hoàn Kiếm, Hà Nội", foodImage: IMG.pho, viewImage: IMG.dongxuan,
      desc: "조미료 없이 우렁이 육수와 토마토·발효 식초로 맑고 상큼하게 끓여내는 하노이 정통 우렁이 국수(냉/온).",
      topMenus: [
        { name: "분옥 농 (따뜻한 우렁이 국수)", vn: "Bún Ốc Nóng", price: "40,000~50,000 VND", note: "맑고 새콤한 우렁이·토마토 육수 대표 메뉴" },
        { name: "분옥 응오이 (차가운 분옥)", vn: "Bún Ốc Nguội", price: "40,000~50,000 VND", note: "항아리 냉육수에 동전 쌀국수를 적셔 먹는 하노이 옛 별미" },
        { name: "분옥 란 (대/소 우렁이 반반)", vn: "Bún Ốc Lẫn", price: "40,000~60,000 VND", note: "쫄깃한 큰 우렁이와 탱글한 작은 우렁이 동시 주문" },
        { name: "분옥 차옥 (우렁이 완자)", vn: "Bún Ốc Chả Ốc", price: "50,000~80,000 VND", note: "라롯잎·딜을 넣어 빚은 수제 우렁이 완자 조합" },
        { name: "차옥 단품 추가", vn: "Chả Ốc", price: "30,000~50,000 VND", note: "쫄깃하게 씹히는 이 집의 명물 수제 어묵·완자" }
      ]
    }
  );

  // 4. 추가 문화·체험·박물관·액티비티 8곳 (명소 총 18곳)
  HANOI_DATA.landmarks.push(
    {
      id: "lm-puppet", name: "탕롱 수상인형극장", enName: "Thang Long Water Puppet Theatre", area: "호안끼엠 호수 옆",
      hours: "매일 15:00 / 16:10 / 17:20 / 18:30 / 20:00 (약 50분)", fee: "10만 / 15만 / VIP 20만 동",
      lat: 21.0316, lng: 105.8537, address: "57B Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội", image: IMG.hoankiem,
      desc: "하노이 대표 전통 수상인형극. 저녁 회차는 당일 매진이 잦아 1~2일 전 온라인 예매 권장(스탠다드 중열 시야 좋음)."
    },
    {
      id: "lm-ethnology", name: "베트남 민족학 박물관", enName: "Vietnam Museum of Ethnology", area: "꺼우저이 구",
      hours: "화~일 08:30~17:30 (월요일 휴관)", fee: "성인 40,000 VND",
      lat: 21.0407, lng: 105.7989, address: "Nguyễn Văn Huyên, Cầu Giấy, Hà Nội", image: IMG.metropole,
      desc: "베트남 54개 소수민족 의상 전시와 실제 전통 롱하우스를 재현한 야외 건축 공원이 압권."
    },
    {
      id: "lm-womenmuseum", name: "베트남 여성 박물관", enName: "Vietnamese Women's Museum", area: "호안끼엠 남쪽",
      hours: "매일 08:00~17:00 (연중무휴)", fee: "성인 40,000 VND (오디오 가이드 4만 동)",
      lat: 21.0234, lng: 105.8527, address: "36 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội", image: IMG.metropole,
      desc: "호안끼엠 도보 5분. 세련된 큐레이션과 다국어 오디오 가이드로 여행자 만족도가 최상위인 박물관."
    },
    {
      id: "lm-military", name: "베트남 군사역사박물관 (신관)", enName: "Vietnam Military History Museum New", area: "남뜨리엠 탕롱대로",
      hours: "화~목·토~일 08:00~11:30, 13:00~16:30 (월·금 휴관)", fee: "성인 40,000 VND",
      lat: 21.0104, lng: 105.7541, address: "Km6+500 Đại lộ Thăng Long, Nam Từ Liêm, Hà Nội", image: IMG.rooftop,
      desc: "도심에서 탕롱대로변 초대형 신축 단지로 이전! 실물 MiG-21 전투기·탱크 전시. 그랩 목적지 반드시 신관 지정."
    },
    {
      id: "lm-hopon", name: "하노이 2층 시티투어버스", enName: "Hanoi Hop-On Hop-Off Bus", area: "호안끼엠 출발",
      hours: "매일 09:00~17:15 (30분 간격, 야간 별도)", fee: "4시간 30만 / 24시간 45만 동",
      lat: 21.0319, lng: 105.8514, address: "평일 7 Đinh Tiên Hoàng / 주말 오페라하우스 출발", image: IMG.hoankiem,
      desc: "한국어 오디오 가이드 지원 오픈탑 2층 버스. 평일과 주말(보행자 거리 통제) 출발지가 다르므로 확인 필수."
    },
    {
      id: "lm-aquarium", name: "롯데월드 아쿠아리움 하노이", enName: "Lotte World Aquarium Hanoi", area: "서호 롯데몰 B1-B2",
      hours: "매일 09:30~22:00 (마감 21:00)", fee: "성인 약 45~50만 동 (온라인 할인 권장)",
      lat: 21.0760, lng: 105.8127, address: "B1-B2 Lotte Mall West Lake, 272 Võ Chí Công", image: IMG.westlake,
      desc: "67m 아크릴 터널과 대형 수조. 비 오는 날·폭염 시 롯데몰 쇼핑과 묶어 즐기기 완벽한 실내 명소."
    },
    {
      id: "lm-cooking", name: "로즈 키친 쿠킹클래스", enName: "Rose Kitchen Hanoi Cooking Class", area: "바딘 응옥하",
      hours: "오전반 09:00~13:30 / 오후반 15:00~19:30", fee: "성인 $45 (약 115만 동, 픽업 포함)",
      lat: 21.0375, lng: 105.8240, address: "Alley 173/75 Hoàng Hoa Thám, Ba Đình, Hà Nội", image: IMG.buncha,
      desc: "현지 재래시장 투어 후 쌀국수·분짜·짜조·에그커피 4종을 정원 빌라에서 직접 조리해 먹는 인기 체험."
    },
    {
      id: "lm-sup", name: "서호 SUP · 카약 선셋 체험", enName: "West Lake SUP & Kayaking", area: "서호 남서쪽 호안",
      hours: "일출 05:00~09:00 / 선셋 15:30~18:30", fee: "세션당 약 15~25만 동 (장비 포함)",
      lat: 21.0421, lng: 105.8265, address: "29 Nguyễn Đình Thi (Paddle Station), Tây Hồ, Hà Nội", image: IMG.westlake,
      desc: "서호 위에서 황금빛 일몰을 감상하며 패들보드·카약을 즐기는 액티비티. 방수팩·여벌 옷 지참."
    }
  );

  // 5. 추가 미딩·쭝화 한인타운 실전 편의 인프라 6곳 (쇼핑·인프라 총 14곳)
  HANOI_DATA.shopping.push(
    {
      id: "sp-kmarket", name: "K-마켓 골든팰리스 본점", enName: "K-Market Golden Palace", area: "미딩 한인타운",
      hours: "매일 06:00~24:00", items: "한국 식료품·신선식품·라면·소주·생필품 완벽 구비",
      lat: 21.0122, lng: 105.7756, address: "B1 Golden Palace, 99 Mễ Trì, Nam Từ Liêm, Hà Nội", image: IMG.grandplaza,
      tip: "미딩 레지던스 체류 시 장보기 1순위. 더매너점·송다 CT4점도 자정까지 동일 영업."
    },
    {
      id: "sp-imedicare", name: "아이메디케어 종합병원 (한국어)", enName: "I-Medicare General Clinic", area: "미딩 더가든몰 1층",
      hours: "평일 08:30~19:30 / 토 ~17:30 / 일 ~15:30", items: "내과·소아과·치과·피부과·이비인후과 한국어 코디네이터 상주",
      lat: 21.0152, lng: 105.7777, address: "1F The Garden Mall, Mễ Trì, Nam Từ Liêm, Hà Nội", image: IMG.grandplaza,
      tip: "여행 중 배탈·감기·응급 진료 시 한국어로 안심 진료. 24시 응급실은 홍응옥 미딩점(8 Châu Văn Liêm) 이용."
    },
    {
      id: "sp-sanho", name: "미딩 산호 포차 (심야 01:00)", enName: "Sanho Pocha My Dinh", area: "미딩 딩톤",
      hours: "매일 11:30~01:00", items: "아나고·꼼장어·한국식 실내 포차 심야 안주",
      lat: 21.0195, lng: 105.7769, address: "C8 Five Stars, Ngõ 176 Đình Thôn, Mỹ Đình, Hà Nội", image: IMG.koreanbbq,
      tip: "미딩에서 밤늦게 소주 한잔 기울이기 좋은 대표 한인 심야 포차."
    },
    {
      id: "sp-rumor", name: "미딩 루머 펍 (심야 02:00)", enName: "Rumor Pub & Beer The Manor", area: "미딩 더매너",
      hours: "매일 10:00~02:00", items: "치킨·피자·생맥주·프라이빗 룸 구비 심야 펍",
      lat: 21.0178, lng: 105.7798, address: "CT1 The Manor, Mỹ Đình, Nam Từ Liêm, Hà Nội", image: IMG.tahien,
      tip: "한국인 사장 운영 심야 펍. 가볍게 2~3차 치맥하기 좋으며 교동치킨(23:30 마감)도 인근."
    },
    {
      id: "sp-circlek", name: "서클K 미딩 송다 24시 편의점", enName: "Circle K My Dinh Song Da", area: "미딩 송다 TT4",
      hours: "24시간 연중무휴", items: "심야 생수·주류·얼음·간편식·유심 충전",
      lat: 21.0158, lng: 105.7778, address: "Lô 41 TT4 Mỹ Đình Sông Đà, Nam Từ Liêm, Hà Nội", image: IMG.grandplaza,
      tip: "미딩 내 24시간 편의점 접근성은 서클K가 가장 우수(TT4·더매너 다수 운영)."
    },
    {
      id: "sp-deliveryk", name: "배달K (하노이 한인 배달 앱)", enName: "Delivery K Hanoi", area: "하노이 전역 앱 서비스",
      hours: "식당·마트 주문 보통 10:00~23:30", items: "한식·치킨·족발·국밥·K-마켓 생필품 숙소 배달",
      lat: 21.0183, lng: 105.7814, address: "26F Tasco Bldg, Phạm Hùng (앱 주문 후 1층 로비 수령)", image: IMG.landmark72,
      tip: "만나서 현금 결제 시 소액권 준비, 호텔·아파트는 1층 로비 수령이 기본."
    }
  );

  // 6. 테마별 완성 일정 코스 4종 (원클릭 "내 일정에 불러오기" 용)
  HANOI_DATA.presetCourses = [
    {
      id: "course-golf-ktv",
      title: "3박 4일 밤문화 · 골프 · 미딩 정복",
      badge: "미딩 거점 · 약 105~165만 원",
      desc: "미딩 레지던스 + 스카이레이크·롱비엔·레전드힐 골프 + 한인 KTV(박카스·더레드) + 서울국밥·육시리·쓰리따봉 스파",
      budget: { nights: 3, hotelId: "hotel-skylake", pax: 2, golfRounds: 2, ktvVisits: 2, dailyFoodVnd: 800000, dailyGrabVnd: 300000 },
      days: {
        1: ["hotel-skylake", "rest-matchandeul", "nl-bacchus", "rest-seoulgukbap"],
        2: ["golf-skylake", "spa-threetabom", "rest-yukshiri", "nl-thered"],
        3: ["rest-doncook", "golf-longbien", "nl-shark", "rest-phoganh"],
        4: ["golf-legendhill", "sp-lottemart"]
      }
    },
    {
      id: "course-gourmet",
      title: "3박 4일 미식 · 미슐랭 · 카페 투어",
      badge: "호안끼엠 · 약 35~60만 원",
      desc: "미슐랭 1스타(땀비·지아) + 빕 구르망(퍼짜쭈엔·분짜닥킴·짜까탕롱·퍼가응우옛) + 에그커피·스페셜티 카페 풀코스",
      budget: { nights: 3, hotelId: "hotel-lasiesta", pax: 2, golfRounds: 0, ktvVisits: 0, dailyFoodVnd: 950000, dailyGrabVnd: 180000 },
      days: {
        1: ["hotel-lasiesta", "sp-hatrung", "rest-banhmi25", "rest-giang", "rest-chaca", "rest-xoiyen"],
        2: ["rest-phogiatruyen", "rest-cafedinh", "rest-dackim", "spa-mido", "rest-tamvi", "nl-haflington"],
        3: ["rest-pho10", "rest-caramen", "rest-bunbonambo", "mkt-dongxuan", "rest-luklak", "rest-phoganguyet"],
        4: ["rest-phoganh", "rest-quananngon", "sp-lottemall"]
      }
    },
    {
      id: "course-allinone",
      title: "3박 4일 하노이 초행자 올인원 정석",
      badge: "구시가지 · 약 33~55만 원",
      desc: "핵심 명소(호치민 묘소·문묘·호아로·성요셉) + Day 2 하롱베이 당일 크루즈(귀환 후 스파) + 주말 야시장·기찻길 마을 + 대표 맛집",
      budget: { nights: 3, hotelId: "hotel-solaria", pax: 2, golfRounds: 0, ktvVisits: 0, dailyFoodVnd: 600000, dailyGrabVnd: 200000 },
      days: {
        1: ["hotel-solaria", "rest-pho10", "lm-stjoseph", "lm-hoalo", "lm-ngocson", "rest-huonglien", "mkt-trainstreet"],
        2: ["dt-halong", "spa-mf"],
        3: ["lm-hcm", "lm-thanglong", "lm-vanmieu", "lm-tranquoc", "mkt-weekend", "nl-1900"],
        4: ["rest-phogiatruyen", "lm-opera", "lm-longbienbridge", "sp-lottemart"]
      }
    },
    {
      id: "course-luxury",
      title: "2박 3일 럭셔리 커플 호캉스 · 루프탑",
      badge: "프렌치쿼터·서호 · 약 65~165만 원",
      desc: "메트로폴·웨스트레이크 5성 호캉스 + 히바나/지아 미슐랭 + 빈민 재즈·서밋 선셋 루프탑 + 커플 스파·실크 쇼핑",
      budget: { nights: 2, hotelId: "hotel-metropole", pax: 2, golfRounds: 0, ktvVisits: 0, dailyFoodVnd: 1500000, dailyGrabVnd: 250000 },
      days: {
        1: ["hotel-metropole", "lm-opera", "spa-lessence", "rest-hibana", "nl-binhminh", "nl-terraco"],
        2: ["hotel-westlake", "rest-loadingt", "lm-tranquoc", "nl-summit", "rest-gia", "nl-kumquat"],
        3: ["mkt-quangba", "sp-hanggai", "sp-lottemall"]
      }
    }
  ];
})();
