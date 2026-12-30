// RSS feed for Naver/Google discovery. Add new pages to the top of `items`.
const site = 'https://jangap.com';
const items = [
  { path: '/ground-coffee/', title: '원두가루 추천: 분쇄 원두 고르는 법과 추출별 분쇄도·보관', desc: '그라인더가 없을 때 사는 원두가루(분쇄 원두). 핸드드립·커피메이커·모카포트·에스프레소·프렌치프레스·콜드브루별 분쇄도와, 하루 잔수로 2주 안에 다 마실 봉지 크기 계산, 분쇄 원두 보관법.', date: '2026-12-31T12:00:00+09:00' },
  { path: '/green-coffee-beans/', title: '커피 생두와 갓 볶은 원두: 로스팅 날짜로 고르는 법', desc: '커피 생두와 로스팅 원두의 차이, 생두를 볶으면 줄어드는 무게 계산, 갓 볶은 원두·당일 로스팅 원두를 핸드드립·에스프레소별로 며칠 쉬게 둬야 하는지 로스팅 날짜로 확인.', date: '2026-12-28T12:00:00+09:00' },
  { path: '/portable-coffee-machine/', title: '휴대용 커피머신 추천: 미니·소형·캠핑 커피머신 고르는 법', desc: '캠핑·여행·원룸·사무실에서 전기와 끓인 물 조건으로 고르는 휴대용 커피머신. 수동·충전식 휴대용 에스프레소머신, 미니 캡슐·소형 커피머신, 캠핑 핸드드립과 휴대용 커피그라인더 비교.', date: '2026-12-24T12:00:00+09:00' },
  { path: '/jura-coffee-machine/', title: '유라 커피머신 vs 드롱기·밀리타: 전자동 브랜드 비교와 고르는 법', desc: '유라·드롱기·밀리타 전자동 커피머신을 가격, 추출부 관리, 우유 기능, 크기로 비교하고 예산·라떼 취향별 모델과 머신값 포함 1잔 값을 계산.', date: '2026-12-21T12:00:00+09:00' },
  { path: '/mix-coffee-machine/', title: '믹스커피 자판기 추천: 동구전자 모델 비교와 1잔 값', desc: '동구전자 VEN-501·VEN-502·VEN-602S·DG-808 믹스커피 자판기의 차이와 가격, 스틱 믹스·렌탈과의 한 달 비용 비교.', date: '2026-12-17T12:00:00+09:00' },
  { path: '/illy-coffee-machine/', title: '일리 커피머신 비교: Y3.3·X7.1·Y5 고르는 법과 캡슐 1잔 값', desc: '일리 커피머신 Y3.3·X7.1·Y5의 물통·우유 기능 차이와, 일리 전용 캡슐 vs 네스프레소용 일리 호환 캡슐의 1잔 값·머신값 포함 3년 비용 비교.', date: '2026-12-14T12:00:00+09:00' },
  { path: '/nespresso-machine/', title: '네스프레소 커피머신 비교: 오리지널 vs 버츄오, 모델별 가격과 고르는 법', desc: '네스프레소 머신을 오리지널·버츄오 라인과 컵 크기·우유 여부로 고르고, 모델별 공식 정가와 머신값+캡슐값 3년 비용을 비교.', date: '2026-12-10T12:00:00+09:00' },
  { path: '/coffee-vending-machine/', title: '커피자판기 렌탈 비용: 무상임대·커피머신 렌탈 월 비용 비교', desc: '커피자판기 렌탈과 원두 커피머신 렌탈, 무상임대의 월 비용·1잔 값을 인원수로 계산하고 업소용 커피머신·커피 케이터링과의 차이, 계약 전 확인할 점을 정리.', date: '2026-12-07T12:00:00+09:00' },
  { path: '/espresso-machine/', title: '에스프레소 머신 추천: 반자동 커피머신 입문 가이드와 추출 레시피', desc: '가정용 에스프레소머신(반자동) 고르는 법, 그라인더·저울까지 입문 세트 비용, 원두 g으로 추출량·시간을 계산하는 레시피 계산기.', date: '2026-12-03T12:00:00+09:00' },
  { path: '/coffee-maker/', title: '커피메이커 추천: 드립 커피머신 고르는 법과 물·원두 비율', desc: '커피메이커(드립 커피머신)를 용량·보온 방식·필터로 고르는 법과, 잔수별 물·원두 양과 1잔 원두값 계산.', date: '2026-11-30T12:00:00+09:00' },
  { path: '/philips-coffee-machine/', title: '필립스 커피머신 비교: 1200·2200·3300 라떼고 모델 차이와 고르는 법', desc: '필립스 커피머신을 시리즈 숫자와 우유 방식(스팀 노즐 vs 라떼고)으로 비교하고, 모델명 읽는 법과 라떼고 관리법을 정리.', date: '2026-11-26T12:00:00+09:00' },
  { path: '/auto-coffee-machine/', title: '전자동 커피머신 비교: 필립스·드롱기 우유 방식·관리법·1잔 값', desc: '전자동 커피머신을 라떼 빈도와 우유 거품 방식으로 고르고, 필립스·드롱기·제니퍼룸 사양과 관리법, 1잔 원두값을 정리.', date: '2026-11-23T12:00:00+09:00' },
  { path: '/coffee-types/', title: '커피 종류: 메뉴별 에스프레소·우유 비율 한눈에 (라떼·카푸치노·플랫화이트)', desc: '아메리카노, 카페라떼, 카푸치노, 플랫화이트, 마키아또 등 커피 종류 12가지의 에스프레소·우유·거품 비율 비교와 취향별 메뉴 추천.', date: '2026-11-18T12:00:00+09:00' },
  { path: '/coffee-grinder/', title: '커피 그라인더 추천: 전동 vs 수동, 추출별 원두 분쇄도', desc: '전동 커피 그라인더와 수동 핸드그라인더 차이, 에스프레소·핸드드립·콜드브루별 원두 분쇄도 정리.', date: '2026-11-15T12:00:00+09:00' },
  { path: '/coffee-bean-types/', title: '원두 종류: 커피 원두 종류별 맛 차이 (산지·로스팅·가공)', desc: '산지, 로스팅, 가공 방식으로 보는 커피 원두 종류별 맛 차이와 취향별 원두 추천.', date: '2026-11-14T15:30:00+09:00' },
  { path: '/coffee-bean-ranking/', title: '커피 원두 추천: 맛별 1잔 단가 랭킹', desc: '쿠팡 인기 원두를 1잔(15g) 단가 순으로 비교한 커피 원두 추천 랭킹.', date: '2026-11-14T15:00:00+09:00' },
  { path: '/coffee-caffeine/', title: '커피 카페인 함량표: 스타벅스·메가커피·이디야 한 잔 몇 mg', desc: '카페 메뉴별 카페인 함량과 하루 권장량 대비 몇 잔까지 괜찮은지 계산.', date: '2026-11-14T12:00:00+09:00' },
  { path: '/nespresso-capsule/', title: '네스프레소 캡슐 추천: 정품 vs 호환 1잔 값 비교', desc: '오리지널·버츄오 라인과 취향별 네스프레소 캡슐 종류, 한 달 캡슐 비용 비교.', date: '2026-11-14T11:00:00+09:00' },
  { path: '/home-coffee-machine/', title: '가정용 커피머신 추천: 캡슐·전자동·반자동 비용 비교', desc: '캡슐·전자동·반자동·드립 커피머신을 하루 잔수와 예산으로 3년 총비용 비교.', date: '2026-11-14T10:00:00+09:00' },
  { path: '/coffee-beans-1kg/', title: '원두 1kg 몇 잔? 며칠 가는지 계산기', desc: '하루 잔수와 1잔 원두 양으로 원두 1kg이 며칠 가는지, 용량별 1잔 단가 비교.', date: '2026-11-13T12:00:00+09:00' },
  { path: '/office-coffee-cost/', title: '사무실 커피머신 렌탈 비용 계산기', desc: '사무실 인원과 잔수로 커피머신 렌탈, 캡슐, 원두, 카페 비용을 월 단위로 비교.', date: '2026-11-13T11:00:00+09:00' },
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>잔값</title><link>${site}/</link><description>커피 한 잔 값을 숫자로 비교하는 홈카페 도구</description><language>ko</language>
<lastBuildDate>${new Date(items[0].date).toUTCString()}</lastBuildDate>
${items.map(i => `<item><title>${esc(i.title)}</title><link>${site}${i.path}</link><guid>${site}${i.path}</guid><description>${esc(i.desc)}</description><pubDate>${new Date(i.date).toUTCString()}</pubDate></item>`).join('\n')}
</channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
