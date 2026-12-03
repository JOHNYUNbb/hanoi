// HANOI DOSSIER — Pro Engine (131 Spots + 8 Interactive Convenience Features)

const CAT_META = {
  nightlife:   { label: "밤문화 · KTV", color: "#a63426", code: "K" },
  hotels:      { label: "호텔 · 숙소", color: "#1d4e89", code: "H" },
  restaurants: { label: "음식점 · 레스토랑", color: "#9a6b24", code: "R" },
  cafes:       { label: "카페 · 디저트", color: "#6f4e37", code: "C" },
  markets:     { label: "야시장 · 명소", color: "#6b3fa0", code: "M" },
  landmarks:   { label: "관광 명소", color: "#0f766e", code: "L" },
  spas:        { label: "스파 · 이발소", color: "#be185d", code: "S" },
  shopping:    { label: "쇼핑 · 환전", color: "#b45309", code: "B" },
  golf:        { label: "골프장", color: "#1f4536", code: "G" },
  daytrips:    { label: "근교 투어", color: "#334155", code: "D" }
};

// Safe localStorage wrapper for file:// environments
const safeStore = (() => {
  const mem = {};
  return {
    get(k, fallback) {
      try {
        const v = localStorage.getItem(k);
        return v ? JSON.parse(v) : fallback;
      } catch { return mem[k] !== undefined ? mem[k] : fallback; }
    },
    set(k, val) {
      mem[k] = val;
      try { localStorage.setItem(k, JSON.stringify(val)); } catch {}
    }
  };
})();

const STATE = {
  trip: safeStore.get("hanoi_pro_trip", {}),          // { id: { day: 1..4 } }
  compare: { cat: null, ids: [] },                    // up to 3 hotels or golf
  checklist: safeStore.get("hanoi_pro_check", {}),    // { id: true }
  fxRate: safeStore.get("hanoi_pro_fx", 540),         // 10,000 VND = KRW
  vnDark: false,
  splitEnabled: true
};

const DEFAULT_CHECKLIST = [
  { id: "c1", group: "입국 · 결제 · 앱", label: "여권 잔여 유효기간 6개월 이상 확인 (45일 무비자)" },
  { id: "c2", group: "입국 · 결제 · 앱", label: "eSIM 사전 등록 또는 공항 유심 준비" },
  { id: "c3", group: "입국 · 결제 · 앱", label: "Grab 앱 설치 및 결제 카드 사전 등록" },
  { id: "c4", group: "입국 · 결제 · 앱", label: "원화 5만 원권 신권 / USD $100 무결점 신권 (하쭝·항박 환전용)" },
  { id: "c5", group: "현지 생존 · 상비약", label: "휴대용 물티슈 (로컬 식당 유료 물티슈 대체)" },
  { id: "c6", group: "현지 생존 · 상비약", label: "지사제 · 숙취해소제 · 모기 기피제 · 보조배터리" },
  { id: "c7", group: "일정 · 예약 · 복장", label: "미슐랭 1스타(땀비 등) 1~2주 전 사전 예약 완료" },
  { id: "c8", group: "일정 · 예약 · 복장", label: "KTV 초저녁(18~19:30) 예약 및 총액(주대+TC+팁) 확인" },
  { id: "c9", group: "일정 · 예약 · 복장", label: "골프 복장(카라티·골프바지·소프트스파이크) & 캐디팁 현금(40~50만동)" },
  { id: "c10", group: "일정 · 예약 · 복장", label: "호치민 묘소·사원용 긴바지 / 샤크클럽 스마트 캐주얼 복장" }
];

// URL & Price Helpers
function agodaUrl(h) { return h?.agodaDirect || `https://www.google.com/travel/hotels?q=${encodeURIComponent((h?.enName || "") + " Hanoi")}`; }
function hotelscomUrl(h) { return h?.hotelscomDirect || `https://kr.hotels.com/Hotel-Search?destination=${encodeURIComponent((h?.enName || "") + ", Hanoi")}`; }
function hcUrl(h) { return h?.hcDirect || `https://www.hotelscombined.co.kr/hotels/Hanoi,Vietnam-c14065?q=${encodeURIComponent(h?.enName || "")}`; }
function gmapUrl(lat, lng, q) { return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q || `${lat},${lng}`)}`; }
function gmapEmbedUrl(lat, lng, q) { return `https://maps.google.com/maps?q=${encodeURIComponent(q || `${lat},${lng}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`; }
function gImgUrl(q) { return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}`; }

function calcAvgNightPrice(h) {
  if (!h?.prices) return null;
  const { agoda, hotelscom, hotelscombined } = h.prices;
  return Math.round((agoda + hotelscom + hotelscombined) / 3 / 1000) * 1000;
}
function fmtKRW(n) { return "₩" + Number(n).toLocaleString("ko-KR"); }

function fallbackSvg(title) {
  const safe = (title || "Hanoi").replace(/[<>&"']/g, "");
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const bg = isDark ? "#26221e" : "#efe8da";
  const stroke = isDark ? "#524a40" : "#d4cbb8";
  const fg = isDark ? "#c5bdb0" : "#4b4740";
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450">
      <rect width="100%" height="100%" fill="${bg}"/>
      <rect x="20" y="20" width="760" height="410" fill="none" stroke="${stroke}" stroke-width="1"/>
      <text x="50%" y="50%" fill="${fg}" font-family="Georgia,serif" font-size="22" text-anchor="middle" dominant-baseline="middle">${safe}</text>
    </svg>`
  )}`;
}

function isCafeSpot(x) { return (x?.category || "").includes("카페"); }

// Build unified spot registry
function buildAllPoints() {
  const pts = [];
  const hasCafeSplit = !!document.getElementById("cafes-page-grid");
  (HANOI_DATA.nightlife || []).forEach(x => pts.push({ ...x, _cat: "nightlife", _sub: x.type, _price: x.price }));
  (HANOI_DATA.hotels || []).forEach(x => {
    const avg = calcAvgNightPrice(x);
    pts.push({ ...x, _cat: "hotels", _sub: `${x.tier} · ${x.area}`, _price: avg ? `3사 1박 평균 ${fmtKRW(avg)}` : x.price });
  });
  (HANOI_DATA.restaurants || []).forEach(x => {
    const cat = (hasCafeSplit && isCafeSpot(x)) ? "cafes" : "restaurants";
    pts.push({ ...x, _cat: cat, _sub: `${x.category} · ${x.badge}`, _price: x.priceRange, image: x.foodImage });
  });
  (HANOI_DATA.markets || []).forEach(x => pts.push({ ...x, _cat: "markets", _sub: x.area, _price: x.hours }));
  (HANOI_DATA.landmarks || []).forEach(x => pts.push({ ...x, _cat: "landmarks", _sub: x.area, _price: x.fee }));
  (HANOI_DATA.spas || []).forEach(x => pts.push({ ...x, _cat: "spas", _sub: x.area, _price: x.price90 }));
  (HANOI_DATA.shopping || []).forEach(x => pts.push({ ...x, _cat: "shopping", _sub: x.area, _price: x.hours }));
  (HANOI_DATA.golf || []).forEach(x => pts.push({ ...x, _cat: "golf", _sub: `${x.holes} · 미딩 ${x.fromMyDinh}`, _price: `주중 ${x.weekdayPrice}` }));
  (HANOI_DATA.daytrips || []).forEach(x => pts.push({ ...x, _cat: "daytrips", _sub: x.duration, _price: x.price }));
  return pts;
}

let ALL_POINTS = [];
let SEARCH_INDEX = [];

function bookmarkBtnHtml(id) {
  const saved = !!STATE.trip[id];
  return `<button class="card-bookmark-btn ${saved ? "saved" : ""}" data-bm="${id}" onclick="toggleBookmark('${id}')">${saved ? "★ 일정 담김" : "+ 일정 담기"}</button>`;
}

// ===== Card Renderers =====
function renderHotelCard(h) {
  const fb = fallbackSvg(h.name);
  const directLabel = h.bookingLabel || "아고다";
  const avg = calcAvgNightPrice(h);
  const minVal = h.prices ? Math.min(h.prices.agoda, h.prices.hotelscom, h.prices.hotelscombined) : 0;
  const inCmp = STATE.compare.cat === "hotels" && STATE.compare.ids.includes(h.id);

  const priceBox = h.prices ? `
    <div>
      <div class="price-strip">
        <div class="price-cell ${h.prices.agoda === minVal ? "lowest" : ""}">
          <span class="price-cell-label">${h.bookingLabel ? "에어비앤비" : "아고다"}${h.prices.agoda === minVal ? '<span class="lowest-mark">최저</span>' : ""}</span>
          <span class="price-cell-val">${fmtKRW(h.prices.agoda)}</span>
        </div>
        <div class="price-cell ${h.prices.hotelscom === minVal ? "lowest" : ""}">
          <span class="price-cell-label">호텔스닷컴${h.prices.hotelscom === minVal ? '<span class="lowest-mark">최저</span>' : ""}</span>
          <span class="price-cell-val">${fmtKRW(h.prices.hotelscom)}</span>
        </div>
        <div class="price-cell ${h.prices.hotelscombined === minVal ? "lowest" : ""}">
          <span class="price-cell-label">호텔즈컴바인${h.prices.hotelscombined === minVal ? '<span class="lowest-mark">최저</span>' : ""}</span>
          <span class="price-cell-val">${fmtKRW(h.prices.hotelscombined)}</span>
        </div>
      </div>
      <div class="price-avg-bar">
        <span>3사 1박 평균 예상가</span>
        <strong>${fmtKRW(avg)} / 1박</strong>
      </div>
    </div>` : "";

  return `
    <article class="card" data-spot-id="${h.id}" data-area="${h.area}" data-avg="${avg || 0}">
      <div class="card-img-wrap">
        <img src="${h.image}" alt="${h.name}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
        <span class="img-tag">${h.tier}</span>
        ${bookmarkBtnHtml(h.id)}
        <span class="img-price">1박 평균 ${fmtKRW(avg)}</span>
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">${h.area}</div>
          <div class="card-title">${h.name}</div>
          <div class="card-en">${h.enName} · ${h.address}</div>
        </div>
        ${priceBox}
        <p class="card-desc">${h.desc}</p>
        <div class="tag-row">${(h.tags || []).map(t => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="meta-line"><strong>출입 · 조이너:</strong> ${h.joiner}</div>
        <div class="btn-row">
          <a class="btn btn-primary" href="${agodaUrl(h)}" target="_blank" rel="noopener">${directLabel} ↗</a>
          <a class="btn" href="${hotelscomUrl(h)}" target="_blank" rel="noopener">호텔스닷컴 ↗</a>
          <a class="btn" href="${hcUrl(h)}" target="_blank" rel="noopener">호텔즈컴바인 ↗</a>
          <a class="btn btn-forest" href="${gmapUrl(h.lat, h.lng, h.enName + ' Hanoi')}" target="_blank" rel="noopener">구글지도</a>
          <button class="btn ${inCmp ? "active-toggle" : ""}" data-cmp="hotels:${h.id}" onclick="toggleCompare('hotels','${h.id}')">${inCmp ? "비교중" : "비교 담기"}</button>
          <button class="btn" onclick="openVnCard('taxi','${h.id}')">기사 카드</button>
          <button class="btn" onclick="openPreviewModal('hotels','${h.id}')">전경·지도</button>
          <button class="btn" onclick="focusOnMap('${h.id}')">지도</button>
        </div>
      </div>
    </article>`;
}

function renderRestaurantCard(r) {
  const fbFood = fallbackSvg(r.name + " 대표음식");
  const fbView = fallbackSvg(r.name + " 전경");
  const menusHtml = (r.topMenus || []).map((m, i) => `
    <li class="menu-item">
      <div class="menu-top">
        <span><span class="star">★</span>${i + 1}. ${m.name} <span style="color:var(--ink-muted);font-weight:400;">(${m.vn})</span></span>
        <span class="menu-price">${m.price}</span>
      </div>
      <div class="menu-note">${m.note}</div>
    </li>`).join("");

  const fineTag = /1스타|셀렉티드|파인/.test((r.badge || "") + " " + (r.category || "")) ? " 파인다이닝" : "";
  let cafeTag = "";
  if (isCafeSpot(r)) {
    const blob = `${r.name} ${r.badge || ""} ${r.desc || ""}`;
    if (/에그/.test(blob)) cafeTag += " 에그커피";
    if (/아이스크림|카라멘|디저트/.test(blob)) cafeTag += " 디저트";
    if (/스페셜티|로스터|코코넛|프랜차이즈|기찻길/.test(blob)) cafeTag += " 스페셜티";
  }
  return `
    <article class="card" data-spot-id="${r.id}" data-cat="${r.category} ${r.badge || ""}${fineTag}${cafeTag}">
      <div class="photo-strip">
        <div class="photo-cell">
          <img src="${r.foodImage}" alt="${r.name}" loading="lazy" onerror="this.onerror=null;this.src='${fbFood}'" />
          <span class="img-tag">${r.badge}</span>
          <span class="photo-cap">대표 음식</span>
        </div>
        <div class="photo-cell">
          <img src="${r.viewImage}" alt="${r.name} 전경" loading="lazy" onerror="this.onerror=null;this.src='${fbView}'" />
          ${bookmarkBtnHtml(r.id)}
          <span class="photo-cap">매장 · 주변 전경</span>
        </div>
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">${r.category} · ${r.area}</div>
          <div class="card-title">${r.name}</div>
          <div class="card-en">${r.enName} · ${r.priceRange}</div>
        </div>
        <p class="card-desc">${r.desc}</p>
        <div class="menu-board">
          <div class="menu-board-title">
            <span>★ 추천 인기 메뉴 TOP 5</span>
            <a href="${gImgUrl(r.enName + ' Hanoi menu')}" target="_blank" rel="noopener">메뉴판 사진 ↗</a>
          </div>
          <ul class="menu-list">${menusHtml}</ul>
        </div>
        <div class="btn-row">
          <a class="btn btn-forest" href="${gmapUrl(r.lat, r.lng, r.enName + ' Hanoi')}" target="_blank" rel="noopener">구글지도</a>
          <a class="btn" href="${gImgUrl(r.enName + ' Hanoi food interior')}" target="_blank" rel="noopener">전경·음식 사진 ↗</a>
          <button class="btn btn-primary" onclick="openVnCard('order','${r.id}')">베트남어 주문 카드</button>
          <button class="btn" onclick="openPreviewModal('restaurants','${r.id}')">지도 미리보기</button>
          <button class="btn" onclick="focusOnMap('${r.id}')">지도</button>
        </div>
      </div>
    </article>`;
}

function renderSimpleCard(item, cat, tagText, metaHtml, extraBody = "") {
  const fb = fallbackSvg(item.name);
  const inCmp = cat === "golf" && STATE.compare.cat === "golf" && STATE.compare.ids.includes(item.id);
  const cmpBtn = cat === "golf"
    ? `<button class="btn ${inCmp ? "active-toggle" : ""}" data-cmp="golf:${item.id}" onclick="toggleCompare('golf','${item.id}')">${inCmp ? "비교중" : "비교 담기"}</button>`
    : "";
  return `
    <article class="card" data-spot-id="${item.id}" data-type="${item.type || item.area || ""}">
      <div class="card-img-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
        <span class="img-tag">${tagText}</span>
        ${bookmarkBtnHtml(item.id)}
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">${item.area || item.duration || ""}</div>
          <div class="card-title">${item.name}</div>
          <div class="card-en">${item.enName || ""} · ${item.address}</div>
        </div>
        <div class="meta-line">${metaHtml}</div>
        ${extraBody}
        <div class="btn-row">
          <a class="btn btn-forest" href="${gmapUrl(item.lat, item.lng, (item.enName || item.name) + ' Hanoi')}" target="_blank" rel="noopener">구글지도</a>
          ${cmpBtn}
          <button class="btn" onclick="openVnCard('taxi','${item.id}')">기사 카드</button>
          <button class="btn" onclick="openPreviewModal('${cat}','${item.id}')">전경·지도</button>
          <button class="btn" onclick="focusOnMap('${item.id}')">지도</button>
        </div>
      </div>
    </article>`;
}

// ===== Leaflet Interactive Maps =====
const MAPS = {};
const MARKER_REGISTRY = {};

function initMap(containerId) {
  if (MAPS[containerId] || typeof L === "undefined") return;
  const map = L.map(containerId, { scrollWheelZoom: true }).setView([21.0285, 105.835], 12);

  const googleRoad = L.tileLayer("https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=ko", {
    subdomains: ["0", "1", "2", "3"], attribution: "&copy; Google Maps", maxZoom: 20
  });
  const googleHybrid = L.tileLayer("https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=ko", {
    subdomains: ["0", "1", "2", "3"], attribution: "&copy; Google Satellite", maxZoom: 20
  });
  const cartoVoyager = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    subdomains: "abcd", attribution: "&copy; OpenStreetMap &copy; CARTO", maxZoom: 19
  });

  googleRoad.addTo(map);
  L.control.layers({
    "구글 지도 (한국어)": googleRoad,
    "구글 위성 지도": googleHybrid,
    "에디토리얼 지도 (CARTO)": cartoVoyager
  }, null, { position: "topright" }).addTo(map);

  const layers = {};
  Object.keys(CAT_META).forEach(c => { layers[c] = L.layerGroup().addTo(map); });

  ALL_POINTS.forEach(p => {
    const meta = CAT_META[p._cat] || { label: p._cat, color: "#181816", code: "•" };
    const icon = L.divIcon({
      className: "custom-pin",
      html: `<div style="background:${meta.color};width:24px;height:24px;border-radius:50%;border:2px solid #f6f3ec;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:700;color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35);">${meta.code}</div>`,
      iconSize: [24, 24], iconAnchor: [12, 12], popupAnchor: [0, -14]
    });

    const hotelBtns = p._cat === "hotels"
      ? `<a href="${agodaUrl(p)}" target="_blank" style="display:inline-block;background:#181816;color:#f6f3ec;padding:3px 7px;font-size:11px;font-weight:600;margin:0 3px 4px 0;">${p.bookingLabel ? "에어비앤비" : "아고다"}</a><a href="${hotelscomUrl(p)}" target="_blank" style="display:inline-block;background:#a63426;color:#fff;padding:3px 7px;font-size:11px;font-weight:600;margin:0 3px 4px 0;">호텔스닷컴</a><a href="${hcUrl(p)}" target="_blank" style="display:inline-block;background:#4a4843;color:#fff;padding:3px 7px;font-size:11px;font-weight:600;margin:0 3px 4px 0;">호텔즈컴바인</a>`
      : "";

    const popupHtml = `
      <div style="min-width:225px;max-width:270px;font-family:'Noto Sans KR',sans-serif;color:#181816;">
        <div style="font-size:10px;font-weight:700;color:${meta.color};">${meta.label} · ${p._sub || ""}</div>
        <div style="font-family:'Noto Serif KR',serif;font-size:14px;font-weight:700;margin:3px 0;">${p.name}</div>
        <div style="font-size:11.5px;color:#4a4843;margin-bottom:4px;">${p._price || ""}</div>
        <div style="font-size:11px;color:#78746b;margin-bottom:8px;">${p.address || p.area || ""}</div>
        <div>${hotelBtns}<a href="${gmapUrl(p.lat, p.lng, (p.enName || p.name) + ' Hanoi')}" target="_blank" style="display:inline-block;background:#1f4536;color:#fff;padding:3px 7px;font-size:11px;font-weight:600;">구글지도</a></div>
      </div>`;

    const marker = L.marker([p.lat, p.lng], { icon }).bindPopup(popupHtml);
    marker.on("click", () => {
      if (containerId === "full-map") highlightSplitItem(p.id);
    });
    marker.addTo(layers[p._cat]);

    if (!MARKER_REGISTRY[containerId]) MARKER_REGISTRY[containerId] = {};
    MARKER_REGISTRY[containerId][p.id] = marker;
  });

  MAPS[containerId] = { map, layers, activeCat: "all" };
}

function filterMap(containerId, cat, btnEl) {
  const entry = MAPS[containerId];
  if (!entry) return;
  entry.activeCat = cat;
  if (btnEl) {
    btnEl.closest(".map-toolbar").querySelectorAll(".map-filter-btn").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  Object.keys(entry.layers).forEach(k => {
    if (cat === "all" || cat === k) {
      if (!entry.map.hasLayer(entry.layers[k])) entry.layers[k].addTo(entry.map);
    } else {
      if (entry.map.hasLayer(entry.layers[k])) entry.map.removeLayer(entry.layers[k]);
    }
  });
  if (cat === "golf") entry.map.setView([21.10, 105.68], 10);
  else if (cat === "daytrips") entry.map.setView([20.95, 105.75], 8);
  else entry.map.setView([21.0285, 105.835], 12);

  if (containerId === "full-map") renderSplitList(cat);
}

function renderSplitList(cat = "all") {
  const el = document.getElementById("split-list");
  if (!el) return;
  const list = cat === "all" ? ALL_POINTS : ALL_POINTS.filter(p => p._cat === cat);
  el.innerHTML = list.map(p => {
    const meta = CAT_META[p._cat];
    return `
      <div class="split-item" data-split-id="${p.id}" onclick="selectSplitSpot('${p.id}')">
        <div style="font-size:0.68rem;font-weight:700;color:${meta.color};font-family:var(--font-mono);">${meta.label}</div>
        <div class="split-item-title">${p.name}</div>
        <div class="split-item-meta">${p._price || p.area || ""}</div>
      </div>`;
  }).join("");
}

function selectSplitSpot(id) {
  const pt = ALL_POINTS.find(x => x.id === id);
  const entry = MAPS["full-map"];
  if (!pt || !entry) return;
  entry.map.flyTo([pt.lat, pt.lng], 15, { duration: 0.6 });
  MARKER_REGISTRY["full-map"]?.[id]?.openPopup();
  highlightSplitItem(id);
}

function highlightSplitItem(id) {
  document.querySelectorAll(".split-item").forEach(el => {
    const active = el.dataset.splitId === id;
    el.classList.toggle("is-active", active);
    if (active) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function toggleMapSplit(btn) {
  STATE.splitEnabled = !STATE.splitEnabled;
  const body = document.getElementById("map-split-body");
  if (body) body.classList.toggle("no-split", !STATE.splitEnabled);
  if (btn) btn.textContent = STATE.splitEnabled ? "전체 지도만 보기" : "리스트+지도 Split";
  setTimeout(() => MAPS["full-map"]?.map.invalidateSize(), 120);
}

function focusOnMap(id) {
  const pt = ALL_POINTS.find(x => x.id === id);
  if (!pt) return;
  const currentHash = (location.hash || "#overview").replace("#", "");
  const targetMapId = currentHash === "overview" ? "overview-map" : "full-map";
  if (targetMapId === "full-map") switchPage("map");
  else document.getElementById("overview-map-wrap")?.scrollIntoView({ behavior: "smooth", block: "center" });

  setTimeout(() => {
    initMap(targetMapId);
    const entry = MAPS[targetMapId];
    if (!entry) return;
    if (entry.layers[pt._cat] && !entry.map.hasLayer(entry.layers[pt._cat])) {
      entry.layers[pt._cat].addTo(entry.map);
    }
    entry.map.invalidateSize();
    entry.map.setView([pt.lat, pt.lng], 15, { animate: true });
    MARKER_REGISTRY[targetMapId]?.[id]?.openPopup();
    if (targetMapId === "full-map") highlightSplitItem(id);
  }, 260);
}

// ===== 1. Global Search (/ or Ctrl+K) =====
function openSearchModal() {
  document.getElementById("search-modal").classList.add("open");
  const inp = document.getElementById("global-search-input");
  inp.value = "";
  runGlobalSearch("");
  setTimeout(() => inp.focus(), 40);
}
function closeSearchModal() { document.getElementById("search-modal").classList.remove("open"); }

function runGlobalSearch(q) {
  const query = (q || "").trim().toLowerCase();
  const matches = query
    ? SEARCH_INDEX.filter(x => x.text.includes(query)).slice(0, 25)
    : SEARCH_INDEX.slice(0, 15);
  const box = document.getElementById("search-results");
  if (!matches.length) {
    box.innerHTML = `<div style="padding:20px;color:var(--ink-muted);text-align:center;">검색 결과가 없습니다.</div>`;
    return;
  }
  box.innerHTML = matches.map(({ item }) => {
    const meta = CAT_META[item._cat];
    return `
      <div class="search-result-item" onclick="jumpToSpot('${item._cat}','${item.id}')">
        <div>
          <div style="font-size:0.7rem;color:${meta.color};font-family:var(--font-mono);font-weight:700;">${meta.label} · ${item.area || ""}</div>
          <div style="font-family:var(--font-serif);font-weight:700;">${item.name}</div>
        </div>
        <span style="font-size:0.75rem;color:var(--ink-muted);">${item._price || ""}</span>
      </div>`;
  }).join("");
}

function jumpToSpot(cat, id) {
  closeSearchModal();
  switchPage(cat);
  setTimeout(() => {
    const firstChip = document.querySelector(`#page-${cat} .filter-bar .filter-chip`);
    if (firstChip && !firstChip.classList.contains("active")) firstChip.click();
    const el = document.querySelector(`#page-${cat} [data-spot-id="${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("spot-highlight");
      setTimeout(() => el.classList.remove("spot-highlight"), 2200);
    }
  }, 120);
}

// ===== 2. Bookmark & Day 1~4 Trip Planner =====
function toggleBookmark(id) {
  if (STATE.trip[id]) delete STATE.trip[id];
  else STATE.trip[id] = { day: 0 };
  safeStore.set("hanoi_pro_trip", STATE.trip);
  updateBookmarkUI();
}

function updateBookmarkUI() {
  const count = Object.keys(STATE.trip).length;
  const dock = document.getElementById("dock-trip-count");
  if (dock) dock.textContent = count;
  document.querySelectorAll("[data-bm]").forEach(btn => {
    const saved = !!STATE.trip[btn.dataset.bm];
    btn.classList.toggle("saved", saved);
    btn.textContent = saved ? "★ 일정 담김" : "+ 일정 담기";
  });
  renderTripDrawer();
}

function openTripDrawer() { renderTripDrawer(); document.getElementById("trip-drawer").classList.add("open"); }
function closeTripDrawer() { document.getElementById("trip-drawer").classList.remove("open"); }

function autoAssignDays() {
  Object.keys(STATE.trip).forEach(id => {
    const pt = ALL_POINTS.find(x => x.id === id);
    if (!pt) return;
    const area = (pt.area || "") + (pt.address || "");
    if (pt._cat === "daytrips") STATE.trip[id].day = 4;
    else if (pt._cat === "golf" || area.includes("미딩") || area.includes("쭝화") || area.includes("남쭝옌")) STATE.trip[id].day = 2;
    else if (area.includes("서호") || area.includes("바딘")) STATE.trip[id].day = 3;
    else STATE.trip[id].day = 1;
  });
  safeStore.set("hanoi_pro_trip", STATE.trip);
  renderTripDrawer();
}

function setSpotDay(id, dayVal) {
  if (STATE.trip[id]) {
    STATE.trip[id].day = Number(dayVal);
    safeStore.set("hanoi_pro_trip", STATE.trip);
    renderTripDrawer();
  }
}

function renderTripDrawer() {
  const box = document.getElementById("trip-list-body");
  if (!box) return;
  const ids = Object.keys(STATE.trip);
  if (!ids.length) {
    box.innerHTML = `<p style="color:var(--ink-muted);font-size:0.86rem;">아직 담은 장소가 없습니다. 각 카드 우측 상단의 <strong>+ 일정 담기</strong>를 눌러 나만의 하노이 일정을 만들어보세요.</p>`;
    return;
  }
  const days = [1, 2, 3, 4, 0];
  box.innerHTML = days.map(d => {
    const group = ids.filter(id => (STATE.trip[id].day || 0) === d);
    if (!group.length) return "";
    const title = d === 0 ? "미배정 스팟" : `DAY ${d}`;
    return `
      <div style="margin-bottom:14px;">
        <div style="font-family:var(--font-mono);font-size:0.75rem;font-weight:700;color:var(--accent);border-bottom:1px solid var(--ink);padding-bottom:4px;margin-bottom:8px;">${title} (${group.length})</div>
        ${group.map(id => {
          const p = ALL_POINTS.find(x => x.id === id);
          if (!p) return "";
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--rule);font-size:0.82rem;">
              <div>
                <strong>${p.name}</strong>
                <div style="font-size:0.72rem;color:var(--ink-muted);">${CAT_META[p._cat].label} · ${p.area || ""}</div>
              </div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
                <button class="btn" style="padding:3px 6px;font-size:0.7rem;" onclick="openVnCard('taxi','${id}')">기사카드</button>
                <a class="btn btn-forest" style="padding:3px 6px;font-size:0.7rem;" href="${gmapUrl(p.lat, p.lng, (p.enName || p.name) + ' Hanoi')}" target="_blank">지도</a>
                <select class="sort-select" style="padding:3px 5px;font-size:0.72rem;" onchange="setSpotDay('${id}',this.value)">
                  ${[0,1,2,3,4].map(n => `<option value="${n}" ${STATE.trip[id].day === n ? "selected" : ""}>${n===0?"미배정":"Day "+n}</option>`).join("")}
                </select>
                <button class="btn" style="padding:3px 7px;" onclick="toggleBookmark('${id}')">삭제</button>
              </div>
            </div>`;
        }).join("")}
      </div>`;
  }).join("");
}

function copyTripText() {
  const ids = Object.keys(STATE.trip);
  if (!ids.length) return alert("먼저 일정을 담아주세요.");
  const lines = ["[HANOI DOSSIER — 내 하노이 여행 일정]"];
  [1, 2, 3, 4, 0].forEach(d => {
    const group = ids.filter(id => (STATE.trip[id].day || 0) === d);
    if (!group.length) return;
    lines.push(`\n■ ${d === 0 ? "미배정" : "DAY " + d}`);
    group.forEach((id, i) => {
      const p = ALL_POINTS.find(x => x.id === id);
      if (p) lines.push(`  ${i + 1}. ${p.name} (${p.address || p.area || ""})`);
    });
  });
  const text = lines.join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => alert("카카오톡 공유용 일정 텍스트가 복사되었습니다."))
      .catch(() => prompt("아래 텍스트를 복사하세요 (Ctrl+C):", text));
  } else {
    prompt("아래 텍스트를 복사하세요 (Ctrl+C):", text);
  }
}

function printTripDrawer() {
  document.body.classList.add("printing-drawer");
  const cleanup = () => document.body.classList.remove("printing-drawer");
  window.addEventListener("afterprint", cleanup, { once: true });
  window.print();
  setTimeout(cleanup, 4000);
}

// ===== 3. Floating Toolkit (FX / Haggle / Tip Split) =====
function toggleToolkit() { document.getElementById("toolkit-panel").classList.toggle("open"); }
function switchToolkitTab(tabId, btn) {
  btn.closest(".toolkit-tabs").querySelectorAll(".toolkit-tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".toolkit-pane").forEach(p => p.classList.toggle("active", p.id === tabId));
}

function syncFx(dir) {
  const rate = Number(document.getElementById("fx-rate").value) || 540;
  STATE.fxRate = rate;
  safeStore.set("hanoi_pro_fx", rate);
  const vndEl = document.getElementById("fx-vnd");
  const krwEl = document.getElementById("fx-krw");
  if (dir === "vnd") {
    const v = Number(vndEl.value) || 0;
    krwEl.value = Math.round((v / 10000) * rate);
  } else {
    const k = Number(krwEl.value) || 0;
    vndEl.value = Math.round((k / rate) * 10000);
  }
  if (typeof window.renderBudgetSummary === "function") window.renderBudgetSummary();
}

function quickVnd(amt) {
  document.getElementById("fx-vnd").value = amt;
  syncFx("vnd");
}

function calcHaggle() {
  const ask = Number(document.getElementById("haggle-ask").value) || 0;
  const r = STATE.fxRate || 540;
  const rows = [
    { label: "50% (초기 제시가)", v: Math.round(ask * 0.5 / 1000) * 1000 },
    { label: "60% (목표 타협가)", v: Math.round(ask * 0.6 / 1000) * 1000 },
    { label: "70% (마지노선)", v: Math.round(ask * 0.7 / 1000) * 1000 }
  ];
  document.getElementById("haggle-out").innerHTML = rows.map(x => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--rule);">
      <span>${x.label}</span>
      <div>
        <strong style="font-family:var(--font-mono);">${x.v.toLocaleString()} VND</strong>
        <span style="color:var(--ink-muted);font-size:0.74rem;"> (₩${Math.round(x.v / 10000 * r).toLocaleString()})</span>
        <button class="btn" style="padding:2px 6px;margin-left:4px;" onclick="openVnCard('haggle',null,${x.v})">카드</button>
      </div>
    </div>`).join("");
}

function calcTipSplit() {
  const total = Number(document.getElementById("tip-total").value) || 0;
  const ppl = Math.max(1, Number(document.getElementById("tip-ppl").value) || 1);
  const per = Math.round(total / ppl);
  const krw = Math.round(per / 10000 * (STATE.fxRate || 540));
  document.getElementById("tip-out").innerHTML = `1인당 <strong style="font-family:var(--font-mono);color:var(--accent);">${per.toLocaleString()} VND</strong> (약 ₩${krw.toLocaleString()})`;
}

function addTipPreset(v) {
  const el = document.getElementById("tip-total");
  el.value = (Number(el.value) || 0) + v;
  calcTipSplit();
}

// ===== 4. Vietnamese Big-Font Card Modal =====
function openVnCard(mode, spotId, customVnd) {
  const modal = document.getElementById("vn-modal");
  const body = document.getElementById("vn-modal-body");
  const pt = spotId ? ALL_POINTS.find(x => x.id === spotId) : null;
  let content = "";

  if (mode === "taxi" && pt) {
    content = `
      <div class="vn-sub">그랩/택시 기사님께 화면을 보여주세요</div>
      <div class="vn-giant">Xin hãy đưa tôi đến địa chỉ này</div>
      <div style="font-size:1.15rem;font-weight:700;margin:8px 0;">${pt.enName || pt.name}</div>
      <div class="vn-accent">${pt.address}</div>
      <div class="vn-sub">(이 주소로 데려다 주세요)</div>`;
  } else if (mode === "order" && pt) {
    const menuLines = (pt.topMenus || []).map((m, i) => `
      <div style="text-align:left;padding:8px 10px;border-bottom:1px solid currentColor;opacity:0.9;display:flex;justify-content:space-between;gap:10px;">
        <span><strong>${i + 1}. ${m.vn}</strong> <span style="font-size:0.8rem;opacity:0.78;">(${m.name})</span></span>
        <span style="font-family:monospace;">${m.price}</span>
      </div>`).join("");
    content = `
      <div class="vn-sub">식당 직원에게 원하는 메뉴를 손가락으로 가리켜 주세요</div>
      <div class="vn-giant" style="font-size:1.4rem;">Cho tôi gọi món này (이 메뉴 주세요)</div>
      <div style="margin:12px 0;">${menuLines}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px;font-size:0.85rem;">
        <span style="border:1px solid currentColor;padding:4px 8px;">Không cho rau mùi (고수 빼주세요)</span>
        <span style="border:1px solid currentColor;padding:4px 8px;">Không đá (얼음 빼주세요)</span>
        <span style="border:1px solid currentColor;padding:4px 8px;">Tính tiền (계산서 주세요)</span>
      </div>`;
  } else if (mode === "haggle") {
    content = `
      <div class="vn-sub">야시장 상인에게 보여주세요 (흥정 카드)</div>
      <div class="vn-giant">Đắt quá! Giảm cho tôi ${(customVnd || 100000).toLocaleString()} đồng được không?</div>
      <div style="font-size:1rem;margin-top:8px;">(너무 비싸요! ${(customVnd || 100000).toLocaleString()} 동으로 깎아주실 수 있나요?)</div>`;
  } else if (mode === "phrase") {
    const ph = HANOI_DATA.phrases[spotId];
    content = `
      <div class="vn-sub">${ph.ko}</div>
      <div class="vn-giant">${ph.vn}</div>
      <div class="vn-accent" style="font-size:1.1rem;">발음: ${ph.pron}</div>`;
  }

  body.innerHTML = `<div id="vn-card-surface" class="vn-card-display ${STATE.vnDark ? "dark-contrast" : ""}">${content}</div>`;
  modal.classList.add("open");
}

function toggleVnContrast() {
  STATE.vnDark = !STATE.vnDark;
  document.getElementById("vn-card-surface")?.classList.toggle("dark-contrast", STATE.vnDark);
}
function closeVnModal() { document.getElementById("vn-modal").classList.remove("open"); }

// ===== 5. Hotel Sort & Hotel/Golf Compare Drawer =====
function sortHotels(mode) {
  const list = [...HANOI_DATA.hotels];
  if (mode === "avg-asc") list.sort((a, b) => (calcAvgNightPrice(a) || 9e9) - (calcAvgNightPrice(b) || 9e9));
  else if (mode === "avg-desc") list.sort((a, b) => (calcAvgNightPrice(b) || 0) - (calcAvgNightPrice(a) || 0));
  else if (mode === "agoda-asc") list.sort((a, b) => (a.prices?.agoda || 9e9) - (b.prices?.agoda || 9e9));
  else if (mode === "joiner") list.sort((a, b) => (b.joiner.includes("자유") ? 1 : 0) - (a.joiner.includes("자유") ? 1 : 0));
  document.getElementById("hotels-page-grid").innerHTML = list.map(renderHotelCard).join("");
  const activeChip = document.querySelector("#page-hotels .filter-bar .filter-chip.active");
  if (activeChip && activeChip.dataset.filterKey && activeChip.dataset.filterKey !== "all") {
    filterGrid("hotels-page-grid", "data-area", activeChip.dataset.filterKey, activeChip);
  }
}

function toggleCompare(cat, id) {
  if (STATE.compare.cat && STATE.compare.cat !== cat) {
    STATE.compare = { cat, ids: [id] };
  } else {
    STATE.compare.cat = cat;
    const idx = STATE.compare.ids.indexOf(id);
    if (idx >= 0) STATE.compare.ids.splice(idx, 1);
    else {
      if (STATE.compare.ids.length >= 3) return alert("최대 3개까지 나란히 비교할 수 있습니다.");
      STATE.compare.ids.push(id);
    }
  }
  updateCompareBar();
}

function clearCompare() { STATE.compare = { cat: null, ids: [] }; updateCompareBar(); }

function updateCompareBar() {
  document.querySelectorAll("[data-cmp]").forEach(b => {
    const [c, i] = b.dataset.cmp.split(":");
    const active = STATE.compare.cat === c && STATE.compare.ids.includes(i);
    b.classList.toggle("active-toggle", active);
    b.textContent = active ? "비교중" : "비교 담기";
  });
  const bar = document.getElementById("compare-bar");
  const txt = document.getElementById("compare-bar-text");
  if (!bar) return;
  if (STATE.compare.ids.length > 0) {
    bar.classList.add("open");
    txt.textContent = `${STATE.compare.cat === "hotels" ? "호텔" : "골프장"} 비교함 (${STATE.compare.ids.length}/3)`;
  } else {
    bar.classList.remove("open");
  }
}

function openCompareModal() {
  const { cat, ids } = STATE.compare;
  if (!ids.length) return;
  const items = ids.map(id => HANOI_DATA[cat].find(x => x.id === id)).filter(Boolean);
  let rows = "";
  if (cat === "hotels") {
    rows = `
      <tr><th>항목</th>${items.map(h => `<th>${h.name}</th>`).join("")}</tr>
      <tr><td><strong>지역 / 등급</strong></td>${items.map(h => `<td>${h.area}<br/>${h.tier}</td>`).join("")}</tr>
      <tr><td><strong>3사 1박 평균가</strong></td>${items.map(h => `<td><strong style="color:var(--accent);font-family:var(--font-mono);">${fmtKRW(calcAvgNightPrice(h))}</strong></td>`).join("")}</tr>
      <tr><td><strong>아고다 / 호텔스닷컴 / 컴바인</strong></td>${items.map(h => `<td style="font-family:var(--font-mono);font-size:0.78rem;">${fmtKRW(h.prices.agoda)}<br/>${fmtKRW(h.prices.hotelscom)}<br/>${fmtKRW(h.prices.hotelscombined)}</td>`).join("")}</tr>
      <tr><td><strong>조이너 · 출입</strong></td>${items.map(h => `<td>${h.joiner}</td>`).join("")}</tr>
      <tr><td><strong>바로가기</strong></td>${items.map(h => `<td><a class="btn btn-primary" href="${agodaUrl(h)}" target="_blank">아고다 ↗</a></td>`).join("")}</tr>`;
  } else {
    rows = `
      <tr><th>항목</th>${items.map(g => `<th>${g.name}</th>`).join("")}</tr>
      <tr><td><strong>규모 (홀 수)</strong></td>${items.map(g => `<td>${g.holes}</td>`).join("")}</tr>
      <tr><td><strong>미딩 / 호안끼엠</strong></td>${items.map(g => `<td>미딩 ${g.fromMyDinh}<br/>호안끼엠 ${g.fromHoanKiem}</td>`).join("")}</tr>
      <tr><td><strong>주중 / 주말 시세</strong></td>${items.map(g => `<td>주중 ${g.weekdayPrice}<br/>주말 ${g.weekendPrice}</td>`).join("")}</tr>
      <tr><td><strong>야간 골프</strong></td>${items.map(g => `<td>${g.nightGolf}</td>`).join("")}</tr>
      <tr><td><strong>한식 / 한국어</strong></td>${items.map(g => `<td>${g.koreanSupport}</td>`).join("")}</tr>`;
  }
  document.getElementById("compare-modal-body").innerHTML = `<div class="table-wrap"><table><tbody>${rows}</tbody></table></div>`;
  document.getElementById("compare-modal").classList.add("open");
}
function closeCompareModal() { document.getElementById("compare-modal").classList.remove("open"); }

// ===== 8. Pre-Trip Checklist =====
function openChecklistModal() { renderChecklist(); document.getElementById("checklist-modal").classList.add("open"); }
function closeChecklistModal() { document.getElementById("checklist-modal").classList.remove("open"); }
function toggleCheck(id) {
  STATE.checklist[id] = !STATE.checklist[id];
  safeStore.set("hanoi_pro_check", STATE.checklist);
  renderChecklist();
}
function renderChecklist() {
  const done = DEFAULT_CHECKLIST.filter(c => STATE.checklist[c.id]).length;
  const pct = Math.round((done / DEFAULT_CHECKLIST.length) * 100);
  document.getElementById("checklist-progress").innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:6px;">
      <strong>출발 전 준비 현황</strong>
      <span style="font-family:var(--font-mono);">${done} / ${DEFAULT_CHECKLIST.length} (${pct}%)</span>
    </div>
    <div style="height:6px;background:var(--surface-alt);border:1px solid var(--rule);"><div style="height:100%;width:${pct}%;background:var(--accent-2);transition:width 0.2s;"></div></div>`;
  document.getElementById("checklist-items").innerHTML = DEFAULT_CHECKLIST.map(c => `
    <label style="display:flex;align-items:flex-start;gap:10px;padding:9px 0;border-bottom:1px solid var(--rule);cursor:pointer;font-size:0.86rem;">
      <input type="checkbox" ${STATE.checklist[c.id] ? "checked" : ""} onchange="toggleCheck('${c.id}')" style="margin-top:4px;" />
      <span style="${STATE.checklist[c.id] ? "text-decoration:line-through;color:var(--ink-muted);" : ""}">
        <span style="font-size:0.7rem;color:var(--accent);font-family:var(--font-mono);margin-right:6px;">[${c.group}]</span>${c.label}
      </span>
    </label>`).join("");
}

// ===== Preview Modal =====
function openPreviewModal(category, id) {
  const srcList = category === "cafes" ? (HANOI_DATA.restaurants || []) : (HANOI_DATA[category] || []);
  const item = srcList.find(x => x.id === id);
  if (!item) return;
  const imgUrl = item.image || item.foodImage;
  const fb = fallbackSvg(item.name);
  const avg = category === "hotels" ? calcAvgNightPrice(item) : null;
  const hotelBtns = category === "hotels"
    ? `<a class="btn btn-primary" href="${agodaUrl(item)}" target="_blank">${item.bookingLabel || "아고다"} ↗</a><a class="btn" href="${hotelscomUrl(item)}" target="_blank">호텔스닷컴 ↗</a><a class="btn" href="${hcUrl(item)}" target="_blank">호텔즈컴바인 ↗</a>`
    : "";
  const avgBanner = avg ? `<div class="price-avg-bar" style="border-top:1px solid var(--rule);margin-bottom:12px;"><span>3사 1박 평균 예상가</span><strong>${fmtKRW(avg)} / 1박</strong></div>` : "";

  document.getElementById("modal-body").innerHTML = `
    <div class="card-kicker">${item.area || ""}</div>
    <h2 style="font-family:var(--font-serif);font-size:1.4rem;margin:4px 0;">${item.name}</h2>
    <p style="color:var(--ink-muted);font-size:0.82rem;margin-bottom:10px;">${item.enName || ""} · ${item.address}</p>
    ${avgBanner}
    <div class="modal-grid">
      <img src="${imgUrl}" alt="${item.name}" onerror="this.onerror=null;this.src='${fb}'" />
      <iframe src="${gmapEmbedUrl(item.lat, item.lng, (item.enName || item.name) + ' Hanoi')}" loading="lazy" allowfullscreen></iframe>
    </div>
    <p style="color:var(--ink-2);font-size:0.88rem;margin-bottom:12px;">${item.desc || item.tip || ""}</p>
    <div class="btn-row">
      ${hotelBtns}
      <a class="btn btn-forest" href="${gmapUrl(item.lat, item.lng, (item.enName || item.name) + ' Hanoi')}" target="_blank">구글지도 크게 열기 ↗</a>
      <a class="btn" href="${gImgUrl((item.enName || item.name) + ' Hanoi')}" target="_blank">전경 사진 더보기 ↗</a>
    </div>`;
  document.getElementById("preview-modal").classList.add("open");
}
function closePreviewModal() { document.getElementById("preview-modal").classList.remove("open"); }

// ===== Filters & Routing =====
function filterGrid(gridId, attr, key, btn) {
  btn.closest(".filter-bar").querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(`#${gridId} .card`).forEach(card => {
    const val = card.getAttribute(attr) || "";
    card.style.display = (key === "all" || val.includes(key)) ? "" : "none";
  });
}

function switchPage(pageId) {
  const valid = ["overview", "nightlife", "hotels", "restaurants", "cafes", "markets", "landmarks", "spas", "shopping", "golf", "daytrips", "toolkit", "map"];
  const target = valid.includes(pageId) ? pageId : "overview";
  document.querySelectorAll(".page-section").forEach(s => s.classList.remove("active"));
  document.getElementById(`page-${target}`)?.classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.page === target));
  const toc = document.getElementById("overview-toc");
  if (toc) toc.style.display = target === "overview" ? "" : "none";
  if (location.hash !== `#${target}`) history.replaceState(null, "", `#${target}`);
  window.scrollTo({ top: 0, behavior: "instant" });

  if (target === "overview") setTimeout(() => { initMap("overview-map"); MAPS["overview-map"]?.map.invalidateSize(); }, 80);
  else if (target === "map") setTimeout(() => { initMap("full-map"); renderSplitList(MAPS["full-map"]?.activeCat || "all"); MAPS["full-map"]?.map.invalidateSize(); }, 80);
}

// Theme Switcher (for v5 Collector's Edition)
function toggleInkTheme() {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  safeStore.set("hanoi_pro_theme", next);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) btn.textContent = next === "dark" ? "LIGHT PAPER" : "DARK INK";
}

// ===== Bootstrap =====
document.addEventListener("DOMContentLoaded", () => {
  ALL_POINTS = buildAllPoints();
  SEARCH_INDEX = ALL_POINTS.map(p => ({
    item: p,
    text: [p.name, p.enName, p.area, p.address, p.desc, p.tip, p.category, p.type, ...(p.tags || []), ...(p.topMenus || []).map(m => m.name + " " + m.vn)].filter(Boolean).join(" ").toLowerCase()
  }));

  const hasCafeSplit = !!document.getElementById("cafes-page-grid");
  const nlHtml = HANOI_DATA.nightlife.map(n => renderSimpleCard(n, "nightlife", n.type, `<strong>가격 · 시스템:</strong> ${n.price}<br/><strong>영업:</strong> ${n.hours}`, `<p class="card-desc">${n.desc}</p>`)).join("");
  const hotelsHtml = HANOI_DATA.hotels.map(renderHotelCard).join("");
  const restsHtml = (hasCafeSplit ? HANOI_DATA.restaurants.filter(r => !isCafeSpot(r)) : HANOI_DATA.restaurants).map(renderRestaurantCard).join("");
  const cafesHtml = hasCafeSplit ? HANOI_DATA.restaurants.filter(isCafeSpot).map(renderRestaurantCard).join("") : "";
  const mktsHtml = HANOI_DATA.markets.map(m => renderSimpleCard(m, "markets", "NIGHT MARKET", `<strong>운영:</strong> ${m.hours}`, `<p class="card-desc"><strong>주요 품목:</strong> ${m.highlights}</p><p class="card-desc" style="color:var(--accent-2);"><strong>팁:</strong> ${m.tip}</p>`)).join("");
  const lmHtml = (HANOI_DATA.landmarks || []).map(l => renderSimpleCard(l, "landmarks", "LANDMARK", `<strong>운영:</strong> ${l.hours}<br/><strong>입장료:</strong> ${l.fee}`, `<p class="card-desc">${l.desc}</p>`)).join("");
  const spaHtml = (HANOI_DATA.spas || []).map(s => renderSimpleCard(s, "spas", "WELLNESS · SPA", `<strong>운영:</strong> ${s.hours}<br/><strong>90분 시세:</strong> ${s.price90}`, `<p class="card-desc">${s.tip}</p>`)).join("");
  const shopHtml = (HANOI_DATA.shopping || []).map(s => renderSimpleCard(s, "shopping", "SHOPPING · FX", `<strong>운영:</strong> ${s.hours}<br/><strong>추천:</strong> ${s.items}`, `<p class="card-desc">${s.tip}</p>`)).join("");
  const golfHtml = HANOI_DATA.golf.map(g => renderSimpleCard(g, "golf", g.holes, `<strong>주중:</strong> ${g.weekdayPrice}<br/><strong>주말:</strong> ${g.weekendPrice}<br/><strong>야간:</strong> ${g.nightGolf} · <strong>한식:</strong> ${g.koreanSupport}`, `<p class="card-desc">${g.desc}</p>`)).join("");
  const dtHtml = (HANOI_DATA.daytrips || []).map(d => renderSimpleCard(d, "daytrips", "DAY TRIP", `<strong>소요:</strong> ${d.duration}<br/><strong>투어 시세:</strong> ${d.price}`, `<p class="card-desc">${d.desc}</p>`)).join("");

  const mount = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  mount("ov-nightlife-grid", nlHtml); mount("nightlife-page-grid", nlHtml);
  mount("ov-hotels-grid", hotelsHtml); mount("hotels-page-grid", hotelsHtml);
  mount("ov-restaurants-grid", restsHtml); mount("restaurants-page-grid", restsHtml);
  mount("ov-cafes-grid", cafesHtml); mount("cafes-page-grid", cafesHtml);
  mount("ov-markets-grid", mktsHtml); mount("markets-page-grid", mktsHtml);
  mount("ov-landmarks-grid", lmHtml); mount("landmarks-page-grid", lmHtml);
  mount("ov-spas-grid", spaHtml); mount("spas-page-grid", spaHtml);
  mount("ov-shopping-grid", shopHtml); mount("shopping-page-grid", shopHtml);
  mount("ov-golf-grid", golfHtml); mount("golf-page-grid", golfHtml);
  mount("ov-daytrips-grid", dtHtml); mount("daytrips-page-grid", dtHtml);

  // Survival Toolkit: Phrases & Weather
  mount("phrases-grid", (HANOI_DATA.phrases || []).map((p, idx) => `
    <div class="phrase-card" onclick="openVnCard('phrase',${idx})">
      <div class="card-kicker">${p.tag} · 클릭해 큰 글씨 보기</div>
      <div style="font-weight:700;font-size:0.95rem;margin:3px 0;">${p.ko}</div>
      <div style="font-family:var(--font-serif);color:var(--accent);font-size:1.05rem;font-weight:700;">${p.vn}</div>
      <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:2px;">발음: ${p.pron}</div>
    </div>`).join(""));

  mount("weather-tbody", (HANOI_DATA.weather || []).map(w => `
    <tr><td><strong>${w.m}</strong></td><td>${w.low} / ${w.high}</td><td>${w.rain}</td><td><strong>${w.season}</strong></td><td>${w.note}</td></tr>`).join(""));

  // Nav & Keyboard shortcuts
  document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => switchPage(b.dataset.page)));
  document.getElementById("brand-home")?.addEventListener("click", () => switchPage("overview"));

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearchModal(); }
    else if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) { e.preventDefault(); openSearchModal(); }
    else if (e.key === "Escape") { closeSearchModal(); closePreviewModal(); closeVnModal(); closeCompareModal(); closeChecklistModal(); closeTripDrawer(); }
  });

  ["preview-modal", "search-modal", "vn-modal", "compare-modal", "checklist-modal"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", e => { if (e.target.id === id) e.target.classList.remove("open"); });
  });
  document.getElementById("trip-drawer")?.addEventListener("click", e => { if (e.target.id === "trip-drawer") closeTripDrawer(); });

  // Initialize FX, saved Ink Theme & bookmark badge
  if (document.getElementById("theme-toggle-btn")) {
    const savedTheme = safeStore.get("hanoi_pro_theme", "light");
    document.documentElement.setAttribute("data-theme", savedTheme);
    document.getElementById("theme-toggle-btn").textContent = savedTheme === "dark" ? "LIGHT PAPER" : "DARK INK";
  }
  const fxRateEl = document.getElementById("fx-rate");
  if (fxRateEl) { fxRateEl.value = STATE.fxRate; syncFx("vnd"); calcHaggle(); calcTipSplit(); }
  updateBookmarkUI();

  // Default route (v3 Concierge starts on Split-View Map if configured)
  const defaultPage = document.body.dataset.defaultPage || "overview";
  const initial = (location.hash || `#${defaultPage}`).replace("#", "");
  switchPage(initial);
});
