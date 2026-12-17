const photos = {
  anmok: {
    image: 'images/anmok.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Anmok_Beach_20220430_001.jpg',
    author: 'Mobius6'
  }
};

const days = [
  { date: '12/23', weekday: '수', stops: [
    { type: '점심', name: '강릉김밥', duration: '40분', price: [5000, 10000] },
    { type: '디저트', name: '강릉길감자', duration: '20~40분', price: [3800, 4900] },
    { type: '관광', name: '안목해변', transfer: '15분', duration: '40분', price: [0], photo: 'anmok' },
    { type: '카페', name: '산토리니 커피 또는 커피씨엘', options: ['산토리니 커피', '커피씨엘'], duration: '1시간', price: [6000, 10000] },
    { type: '장보기', name: '이마트 강릉점' },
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

const packing = [
  ['money', '여행 경비 · 약 15만 원 + 주유비'],
  ['gloves', '눈썰매 장갑'],
  ['battery', '보조배터리'],
  ['warmers', '핫팩 (선택)'],
  ['glasses', '선글라스'],
  ['tripod', '삼각대'],
  ['food', '간식, 라면, 즉석식품 등']
];

const category = {
  '점심': 'meal', '저녁': 'meal', '야식': 'meal', '디저트': 'cafe', '카페': 'cafe', '간식': 'cafe',
  '관광': 'sight', '야간 관광': 'sight', '액티비티': 'activity', '숙소': 'stay'
};

const byId = id => document.getElementById(id);
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const won = number => number.toLocaleString('ko-KR');
function cost(price) {
  if (!price) return '미정';
  const [min, max = min] = price;
  if (min === 0 && max === 0) return '무료';
  return (min === max ? won(min) : won(min) + '~' + won(max)) + '원';
}

function link(label, url) {
  const anchor = element('a', 'map-link', label);
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

const place = byId('place');
function showPlace(stop) {
  const names = stop.options ?? [stop.name];
  const photo = photos[stop.photo];
  byId('place-name').textContent = stop.name;
  byId('place-note').textContent = stop.note ?? '';
  byId('place-cost').textContent = cost(stop.price);
  byId('place-duration').textContent = stop.duration ?? '미정';
  const media = byId('place-media');
  media.replaceChildren();
  const maps = element('div', 'maps');
  for (const name of names) {
    const query = name.includes('강릉') || /대관령|발왕산|용평/.test(name) ? name : '강릉 ' + name;
    maps.append(link((names.length > 1 ? name + ' · ' : '') + (photo ? '네이버 지도' : '네이버 지도에서 사진 보기') + ' ↗',
      'https://map.naver.com/p/search/' + encodeURIComponent(query)));
  }
  if (photo) {
    const figure = element('figure');
    const image = element('img');
    image.alt = stop.name;
    image.width = 960;
    image.height = 600;
    image.decoding = 'async';
    const caption = element('figcaption', '', '사진 ' + photo.author + ' · ');
    caption.append(link('원본', photo.source), document.createTextNode(' · '),
      link('CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'));
    image.addEventListener('error', () => {
      figure.remove();
      maps.firstChild.textContent = '네이버 지도에서 사진 보기 ↗';
    }, { once: true });
    image.src = photo.image;
    figure.append(image, caption);
    media.append(figure);
  }
  media.append(maps);
  place.showModal();
}

const tabs = byId('tabs');
const panels = byId('panels');
for (const [index, day] of days.entries()) {
  const tab = element('button', 'tab');
  tab.type = 'button';
  tab.id = 'tab-' + index;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'day-' + index);
  tab.append(element('strong', '', day.date), element('span', '', day.weekday + '요일'));
  tab.addEventListener('click', () => selectDay(index));
  tabs.append(tab);

  const panel = element('section', 'day');
  panel.id = 'day-' + index;
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  const list = element('ol', 'stops');
  for (const stop of day.stops) {
    const entry = element('li', 'stop');
    if (stop.transfer) entry.append(element('p', 'transfer', '↓ 이동 ' + stop.transfer));

    const isPlace = stop.options?.length !== 0;
    const row = element(isPlace ? 'button' : 'div', 'row');
    if (isPlace) {
      row.type = 'button';
      row.addEventListener('click', () => showPlace(stop));
    }
    row.append(element('span', 'tag ' + (category[stop.type] ?? 'other'), stop.type));
    const body = element('span', 'row-body');
    body.append(element('strong', 'name', stop.name));
    if (stop.note) body.append(element('span', stop.warning ? 'note warning' : 'note', stop.note));
    row.append(body);
    const details = element('span', 'details');
    details.append(element('span', '', stop.duration ?? '체류 미정'), element('strong', '', cost(stop.price)));
    row.append(details);
    if (isPlace) {
      const arrow = element('span', 'arrow', '›');
      arrow.setAttribute('aria-hidden', 'true');
      row.append(arrow);
    }
    entry.append(row);
    list.append(entry);
  }
  panel.append(list);
  panels.append(panel);
}

function selectDay(index) {
  [...tabs.children].forEach((tab, position) => {
    const selected = index === position;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
    panels.children[position].hidden = !selected;
  });
}
tabs.addEventListener('keydown', event => {
  const index = [...tabs.children].indexOf(event.target);
  const last = days.length - 1;
  const next = { ArrowRight: (index + 1) % days.length, ArrowLeft: (index + last) % days.length, Home: 0, End: last }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  selectDay(next);
  tabs.children[next].focus();
});
selectDay(0);

const knownPrices = days.flatMap(day => day.stops).flatMap(stop => stop.price ? [stop.price] : []);
const totals = knownPrices.reduce(([low, high], [min, max = min]) => [low + min, high + max], [0, 0]);
byId('total').textContent = cost(totals);

const storageKey = 'gangneung-trip-2026-packing';
let saved = [];
try {
  const parsed = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(parsed)) saved = parsed;
} catch {}
const checked = new Set(packing.map(([key]) => key).filter(key => saved.includes(key)));
function updateCount() {
  byId('count').textContent = checked.size + ' / ' + packing.length;
}
for (const [key, title] of packing) {
  const item = element('li');
  const label = element('label');
  const input = element('input');
  input.type = 'checkbox';
  input.checked = checked.has(key);
  input.addEventListener('change', () => {
    if (input.checked) checked.add(key);
    else checked.delete(key);
    updateCount();
    try {
      localStorage.setItem(storageKey, JSON.stringify([...checked]));
    } catch {
      notify('이 브라우저에서 체크 상태를 저장할 수 없습니다.');
    }
  });
  label.append(input, element('span', '', title));
  item.append(label);
  byId('checklist').append(item);
}
updateCount();

const shareDialog = byId('share-dialog');
for (const [dialog, closeId] of [[place, 'close'], [shareDialog, 'share-close']]) {
  byId(closeId).addEventListener('click', () => dialog.close());
  let startedOutside = false;
  dialog.addEventListener('pointerdown', event => { startedOutside = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (startedOutside && event.target === dialog) dialog.close();
    startedOutside = false;
  });
}
place.addEventListener('close', () => {
  if (!place.open) byId('place-media').replaceChildren();
});

let noticeTimer;
function notify(message) {
  const notice = byId('notice');
  notice.hidden = false;
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 3000);
}
byId('share').addEventListener('click', async () => {
  if (location.protocol === 'file:') {
    notify('공개 주소에서 링크를 공유할 수 있습니다.');
    return;
  }
  const url = location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    notify('링크를 복사했습니다.');
  } catch {
    const input = byId('share-url');
    input.value = url;
    shareDialog.showModal();
    input.focus();
    input.select();
  }
});
