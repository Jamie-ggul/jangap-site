// 잔값 도구 목록: 새 페이지가 생기면 여기 한 줄 추가 (홈 대표 도구는 FEATURED)
export const TOOLS = {
  "/coffee-beans-1kg/": {"svg": "<ellipse cx=\"12\" cy=\"12\" rx=\"6.5\" ry=\"9\" transform=\"rotate(30 12 12)\"/><path d=\"M9 5.5c3 3 3 9 6 13\"/>", "title": "원두 1kg 몇 잔?", "desc": "며칠 가는지, 250g·500g·1kg 중 뭐가 맞는지", "verb": "계산하기"},
  "/coffee-bean-ranking/": {"svg": "<path d=\"M4 20h16M7 20v-6M12 20V8M17 20v-9\"/>", "title": "커피 원두 추천 랭킹", "desc": "인기 원두를 1잔 값으로 줄 세우기", "verb": "비교하기"},
  "/coffee-bean-types/": {"svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 3.5v17M3.5 12h17\"/>", "title": "원두 종류별 맛 차이", "desc": "취향으로 고르는 산지·로스팅", "verb": "골라보기"},
  "/green-coffee-beans/": {"svg": "<ellipse cx=\"12\" cy=\"13\" rx=\"5.5\" ry=\"7.5\" transform=\"rotate(30 12 13)\"/><path d=\"M10 8c2.5 2.5 2.5 7.5 4.5 10.5M16 3.5c1 1 1 2.5 0 3.5M19 2.5c1.3 1.5 1.3 3.5 0 5\"/>", "title": "생두·갓 볶은 원두", "desc": "로스팅 날짜로 맛 좋은 때, 생두 볶으면 몇 g", "verb": "확인하기"},
  "/ground-coffee/": {"svg": "<path d=\"M6 9h12l-1.5 11a1.5 1.5 0 0 1-1.5 1.3H9a1.5 1.5 0 0 1-1.5-1.3z\"/><path d=\"M8 9V6.5A1.5 1.5 0 0 1 9.5 5h5A1.5 1.5 0 0 1 16 6.5V9\"/><path d=\"M10 13h.01M14 13h.01M12 15.5h.01M10 18h.01M14 18h.01\"/>", "title": "원두가루 고르기", "desc": "추출 도구별 분쇄도, 2주 안에 다 마실 봉지 크기", "verb": "계산하기"},
  "/coffee-grinder/": {"svg": "<path d=\"M7 10h10l-1.5 10h-7z\"/><path d=\"M8 10V7h8v3M12 7V4h6\"/><circle cx=\"18\" cy=\"4\" r=\"1.2\"/>", "title": "커피 그라인더 고르기", "desc": "추출 방식별 분쇄도, 전동 vs 수동", "verb": "골라보기"},
  "/office-coffee-cost/": {"svg": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"1.5\"/><path d=\"M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3\"/>", "title": "사무실 커피 비용", "desc": "인원수로 원두·캡슐·카페 월 비용 비교", "verb": "계산하기"},
  "/coffee-vending-machine/": {"svg": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1.5\"/><path d=\"M8 6h8v5H8zM15 14h1M15 16.5h1M8 17h4\"/>", "title": "커피자판기 렌탈 비용", "desc": "렌탈·무상임대·직접 구매 월 비용 비교", "verb": "계산하기"},
  "/mix-coffee-machine/": {"svg": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1.5\"/><path d=\"M8 6h3v4H8zM13 6h3v4h-3zM10 14h4v3a2 2 0 0 1-4 0z\"/>", "title": "믹스커피 자판기 비교", "desc": "동구전자 모델 차이, 스틱 대비 1잔 값", "verb": "계산하기"},
  "/home-coffee-machine/": {"svg": "<path d=\"M5 3h14v5H5zM7 8v9M17 8v13H5v-4\"/><path d=\"M9.5 13h4v3a2 2 0 0 1-2 2 2 2 0 0 1-2-2z\"/>", "title": "가정용 커피머신 고르기", "desc": "캡슐·전자동·반자동 3년 총비용 비교", "verb": "계산하기"},
  "/auto-coffee-machine/": {"svg": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M10 14h4v3a2 2 0 0 1-4 0z\"/><circle cx=\"12\" cy=\"10\" r=\".8\"/>", "title": "전자동 커피머신 비교", "desc": "필립스·드롱기 우유 방식, 관리법, 1잔 값", "verb": "비교하기"},
  "/philips-coffee-machine/": {"svg": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 7h3M13 7h3M10 14h4v3a2 2 0 0 1-4 0z\"/>", "title": "필립스 커피머신 비교", "desc": "2200·3300·5500 라떼고 모델 차이", "verb": "비교하기"},
  "/espresso-machine/": {"svg": "<path d=\"M4 6h12M6 6v4a4 4 0 0 0 8 0V6M16 8h3M9 16h2v2H9zM7 21h6\"/>", "title": "에스프레소 머신 입문", "desc": "반자동 입문 세트 비용, 추출 레시피", "verb": "계산하기"},
  "/coffee-maker/": {"svg": "<path d=\"M6 3h12v4H6zM8 7l2 4h4l2-4M7 13h10v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z\"/>", "title": "커피메이커 고르기", "desc": "잔수로 물·원두 양과 맞는 용량 계산", "verb": "계산하기"},
  "/nespresso-capsule/": {"svg": "<path d=\"M4 8h16M6 8l2 11h8l2-11M9 8V5h6v3\"/>", "title": "네스프레소 캡슐 고르기", "desc": "정품 vs 호환 한 달 비용, 취향별 캡슐", "verb": "계산하기"},
  "/nespresso-machine/": {"svg": "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"2\"/><path d=\"M9 7h6M10 14h4v3a2 2 0 0 1-4 0z\"/>", "title": "네스프레소 머신 비교", "desc": "오리지널 vs 버츄오, 3년 총비용", "verb": "비교하기"},
  "/illy-coffee-machine/": {"svg": "<path d=\"M7 3h10v6H7zM9 9l1 3h4l1-3M8 15h8v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z\"/>", "title": "일리 커피머신 비교", "desc": "전용 캡슐 vs 호환 캡슐 1잔 값", "verb": "비교하기"},
  "/coffee-caffeine/": {"svg": "<path d=\"M13 3L5 14h6l-1 7 8-11h-6z\"/>", "title": "카페인 함량표", "desc": "프랜차이즈 메뉴별 카페인, 하루 권고량 대비", "verb": "계산하기"},
  "/coffee-types/": {"svg": "<path d=\"M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2\"/>", "title": "커피 종류 한눈에", "desc": "라떼·카푸치노·플랫화이트 우유 비율 비교", "verb": "골라보기"},
  "/jura-coffee-machine/": {"svg": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 6.5h8M10 14h4v3a2 2 0 0 1-4 0z\"/><circle cx=\"9\" cy=\"10\" r=\".8\"/><circle cx=\"15\" cy=\"10\" r=\".8\"/>", "title": "유라 vs 드롱기·밀리타", "desc": "전자동 브랜드 비교, 머신값 포함 1잔 값", "verb": "비교하기"},
  "/portable-coffee-machine/": {"svg": "<path d=\"M9 3h6v4H9zM8 7h8l-1 14H9z\"/><path d=\"M10 12h4\"/>", "title": "휴대용 커피머신 고르기", "desc": "캠핑·여행·원룸, 전기와 물 조건으로 고르기", "verb": "골라보기"},
};

export const CATS = [
  { id: "beans", name: "원두 고르기", desc: "얼마나, 어떤 원두를 살지", tools: ["/coffee-beans-1kg/", "/coffee-bean-ranking/", "/coffee-bean-types/", "/green-coffee-beans/", "/ground-coffee/", "/coffee-grinder/"] },
  { id: "machine", name: "커피머신 고르기", desc: "종류별로 비교하고 3년 비용 보기", tools: ["/home-coffee-machine/", "/auto-coffee-machine/", "/espresso-machine/", "/coffee-maker/", "/portable-coffee-machine/"] },
  { id: "brand", name: "브랜드·캡슐 비교", desc: "모델 차이와 캡슐 1잔 값", tools: ["/philips-coffee-machine/", "/jura-coffee-machine/", "/nespresso-machine/", "/illy-coffee-machine/", "/nespresso-capsule/"] },
  { id: "office", name: "사무실·자판기", desc: "인원수와 잔수로 월 비용 비교", tools: ["/office-coffee-cost/", "/coffee-vending-machine/", "/mix-coffee-machine/"] },
  { id: "info", name: "커피 상식", desc: "카페인, 메뉴별 우유 비율", tools: ["/coffee-caffeine/", "/coffee-types/"] },
];

// 서치콘솔 노출·클릭 상위 (2026-12-24 기준, 3개월)
export const FEATURED = ["/coffee-caffeine/", "/philips-coffee-machine/", "/coffee-types/", "/coffee-bean-types/", "/coffee-grinder/", "/nespresso-capsule/"];
