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
const gallery = byId('gallery');
const frame = byId('frame');
const image = byId('gallery-image');
const toggleZoom = byId('zoom');
const catalog = typeof placePhotos === 'undefined' ? {} : placePhotos;
const slidesFor = stop => [...new Set([stop.name, ...(stop.options ?? [])])].flatMap(name =>
  (catalog[name] ?? []).map(photo => ({ ...photo, name }))
);

function mapButtons(name, info, context) {
  const row = element('div', 'map-buttons');
  const address = info?.address?.split(',')[0].replace(/ (?:해인빌딩|타워콘도|강릉 일번가) .+$/, '').replace(/ 일대$/, '');
  const kakaoQuery = encodeURIComponent(address ?? info?.query ?? '강릉 ' + name);
  const naverQuery = encodeURIComponent(info?.query ?? [info?.title ?? name, address ?? '강릉'].join(' '));
  for (const [label, url] of [
    ['카카오맵', info?.kakao ?? 'https://map.kakao.com/link/search/' + kakaoQuery],
    ['네이버 지도', info?.naver ?? 'https://map.naver.com/p/search/' + naverQuery]
  ]) {
    const anchor = link(label, url);
    anchor.setAttribute('aria-label', context + ' · ' + name + ' ' + label + ' (새 탭)');
    row.append(anchor);
  }
  return row;
}

const placeInfo = tripPlaces.places;
const lotInfo = tripPlaces.lots;
const placeNames = stop => stop.options ?? [stop.name];
const pendingParking = '자체 주차 여부·이용 조건 확인 필요';
function sources(urls = []) {
  const row = element('div', 'sources');
  if (urls.length) {
    row.append(element('span', '', '확인 ' + tripPlaces.checked));
    urls.forEach((url, index) => row.append(link('출처 ' + (index + 1), url)));
  }
  return row;
}
function parkingDetails(stop) {
  const names = placeNames(stop);
  const details = element('details', 'parking');
  const single = names.length === 1 ? placeInfo[names[0]] : null;
  const summary = element('summary', '', single?.summary ?? (names.length === 1 ? '주차 확인 필요' : '장소별 주차 정보'));
  if (single?.status === 'free') summary.classList.add('free');
  details.append(summary);
  for (const name of names) {
    const info = placeInfo[name];
    const block = element('div', 'parking-place');
    if (names.length > 1) block.append(element('h4', '', name));
    block.append(element('p', '', info?.parking ?? pendingParking));
    for (const [id, walk] of info?.lots ?? []) {
      const lot = lotInfo[id];
      const item = element('div', 'parking-lot');
      item.append(element('strong', '', lot.name), element('p', '', lot.address),
        element('p', lot.free ? 'free' : '', lot.fee), element('p', '', lot.hours));
      if (walk) item.append(element('p', '', walk));
      item.append(mapButtons(lot.name, lot, '주차장 지도'), sources(lot.sources));
      block.append(item);
    }
    block.append(sources(info?.sources));
    details.append(block);
  }
  return details;
}

function destinationLinks(stop, expanded = false) {
  const names = placeNames(stop);
  const wrap = element('div', 'destination-maps');
  for (const name of names) {
    const info = placeInfo[name];
    const group = element('div', 'destination');
    if (names.length > 1) group.append(element('strong', '', name));
    if (expanded) {
      group.append(element('p', 'venue-address', info?.address ?? '정확한 주소 확인 필요 · 지도에서 상호 확인'));
      if (info?.hours) group.append(element('p', '', info.hours));
      if (info?.phone) {
        const phone = element('a', 'map-link', '매장에 전화 ' + info.phone);
        phone.href = 'tel:' + info.phone.replace(/[^0-9+]/g, '');
        group.append(phone);
      }
    }
    group.append(mapButtons(name, info, '장소 지도'));
    wrap.append(group);
  }
  return wrap;
}

const heroPhoto = catalog['안목해변']?.[0];
if (heroPhoto) {
  const banner = byId('hero-photo');
  banner.addEventListener('error', () => { banner.hidden = true; }, { once: true });
  banner.hidden = false;
  banner.src = heroPhoto.src;
}

let slides = [];
let slideIndex = 0;
let gesture;
function setZoom(zoom) {
  frame.classList.toggle('zoomed', zoom);
  toggleZoom.setAttribute('aria-pressed', zoom);
  toggleZoom.textContent = zoom ? '화면에 맞추기' : '사진 확대';
  frame.scrollTo(0, 0);
}

function selectPhoto(index) {
  slideIndex = (index + slides.length) % slides.length;
  const slide = slides[slideIndex];
  setZoom(false);
  image.hidden = false;
  frame.hidden = false;
  toggleZoom.hidden = false;
  byId('photo-error').hidden = true;
  image.alt = slide.name + ' 사진';
  image.src = slide.src;
  byId('photo-caption').textContent = slide.name + ' · ' + (slideIndex + 1) + ' / ' + slides.length;
}
byId('prev-photo').addEventListener('click', () => selectPhoto(slideIndex - 1));
byId('next-photo').addEventListener('click', () => selectPhoto(slideIndex + 1));
function zoomPhoto() {
  setZoom(!frame.classList.contains('zoomed'));
}
toggleZoom.addEventListener('click', zoomPhoto);
image.addEventListener('click', () => {
  if (!gesture?.swiped) zoomPhoto();
});
image.addEventListener('error', () => {
  if (!place.open || !image.hasAttribute('src')) return;
  image.hidden = true;
  frame.hidden = true;
  toggleZoom.hidden = true;
  byId('photo-error').hidden = false;
});
frame.addEventListener('pointerdown', event => {
  gesture = { x: event.clientX, y: event.clientY, swiped: false };
});
frame.addEventListener('pointerup', event => {
  if (!gesture || slides.length < 2 || frame.classList.contains('zoomed')) return;
  const distance = event.clientX - gesture.x;
  if (Math.abs(distance) > 45 && Math.abs(distance) > Math.abs(event.clientY - gesture.y)) {
    gesture.swiped = true;
    selectPhoto(slideIndex + (distance < 0 ? 1 : -1));
  }
});
frame.addEventListener('pointercancel', () => { gesture = undefined; });
place.addEventListener('keydown', event => {
  if (slides.length < 2 || frame.classList.contains('zoomed')) return;
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!step) return;
  event.preventDefault();
  selectPhoto(slideIndex + step);
});

function showPlace(stop, photos) {
  byId('place-name').textContent = stop.name;
  byId('place-note').textContent = stop.note ?? '';
  byId('place-cost').textContent = cost(stop.price);
  byId('place-duration').textContent = stop.duration ?? '미정';
  const maps = byId('place-maps');
  maps.replaceChildren(destinationLinks(stop, true), parkingDetails(stop));
  if (!photos.length) maps.prepend(element('p', 'muted', '현장 사진은 지도에서 확인할 수 있습니다.'));
  slides = photos;
  gesture = undefined;
  gallery.hidden = !slides.length;
  byId('prev-photo').hidden = slides.length < 2;
  byId('next-photo').hidden = slides.length < 2;
  place.showModal();
  if (slides.length) selectPhoto(0);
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
    const photos = slidesFor(stop);
    const row = element(isPlace ? 'button' : 'div', 'row');
    if (photos.length) {
      const thumb = element('img', 'thumb');
      thumb.alt = '';
      thumb.width = 84;
      thumb.height = 64;
      thumb.loading = 'lazy';
      thumb.decoding = 'async';
      thumb.addEventListener('error', () => {
        thumb.remove();
        row.classList.remove('has-photo');
      }, { once: true });
      thumb.src = photos[0].thumb;
      row.append(thumb);
      row.classList.add('has-photo');
    }
    if (isPlace) {
      row.type = 'button';
      row.addEventListener('click', () => showPlace(stop, photos));
    }
    row.append(element('span', 'tag ' + (category[stop.type] ?? 'other'), stop.subtype ? stop.type + ' / ' + stop.subtype : stop.type));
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
    if (isPlace) {
      const tools = element('div', 'stop-tools');
      tools.append(destinationLinks(stop), parkingDetails(stop));
      entry.append(tools);
    }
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
  if (!place.open) {
    slides = [];
    image.removeAttribute('src');
  }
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


// Cast cards share the same locally generated crops across the poster and guide.
const castDialog = byId('cast-dialog');
let castReactions = new Set();
function reaction(person) {
  const portrait = castPhotos[person.id];
  const frame = byId('reaction-photo');
  if (portrait) frame.src = portrait;
  else frame.removeAttribute('src');
  frame.hidden = !portrait;
  frame.alt = person.name;
  byId('reaction-name').textContent = person.name;
  byId('reaction-quote').textContent = '“' + person.intro + '”';
  byId('reaction-line').textContent = person.reaction;
  castReactions.add(person.id);
  byId('secret-cut').hidden = castReactions.size < cast.length;
  castDialog.showModal();
}
function castCard(person, poster = false) {
  const button = element('button', 'cast-card cast-' + person.id + (poster ? ' cast-poster-card' : ' cast-mini'));
  button.type = 'button';
  const portrait = castPhotos[person.id];
  if (portrait) {
    const art = element('img', 'cast-face');
    art.src = portrait;
    art.alt = '';
    art.width = 480;
    art.height = 576;
    art.decoding = 'async';
    if (!poster) art.loading = 'lazy';
    button.append(art);
  }
  if (poster) {
    button.append(element('span', 'cast-intro', person.intro), element('strong', 'cast-name', person.name),
      element('span', 'cast-role', person.role));
  } else {
    const caption = element('span');
    caption.append(element('strong', '', person.name), element('span', '', person.role));
    button.append(caption);
  }
  button.addEventListener('click', () => reaction(person));
  return button;
}
for (const person of cast) byId('cast-poster').append(castCard(person, true));
for (const [zone, id] of [
  ['cast-eats', 'kwang'], ['cast-packing', 'min'], ['cast-schedule', 'eun'], ['cast-budget', 'jin'], ['cast-footer', 'eun']
]) {
  const person = cast.find(entry => entry.id === id);
  if (person) byId(zone).append(castCard(person));
}
byId('cast-close').addEventListener('click', () => castDialog.close());
let castOutside = false;
castDialog.addEventListener('pointerdown', event => { castOutside = event.target === castDialog; });
castDialog.addEventListener('click', event => {
  if (castOutside && event.target === castDialog) castDialog.close();
});
