// 하노이 여행 종합 가이드 — Editorial Edition

const CAT_META = {
  nightlife:   { label: "밤문화 · KTV", color: "#a63426", code: "K" },
  hotels:      { label: "호텔 · 숙소", color: "#1d4e89", code: "H" },
  restaurants: { label: "레스토랑 · 맛집", color: "#9a6b24", code: "R" },
  markets:     { label: "야시장 · 명소", color: "#6b3fa0", code: "M" },
  golf:        { label: "골프장", color: "#1f4536", code: "G" }
};

function agodaUrl(h) {
  if (typeof h === "object" && h && h.agodaDirect) return h.agodaDirect;
  return `https://www.google.com/travel/hotels?q=${encodeURIComponent((h?.enName || h) + " Hanoi")}`;
}

function hotelscomUrl(h) {
  if (typeof h === "object" && h && h.hotelscomDirect) return h.hotelscomDirect;
  return `https://kr.hotels.com/Hotel-Search?destination=${encodeURIComponent((h?.enName || h) + ", Hanoi")}`;
}

function hcUrl(h) {
  if (typeof h === "object" && h && h.hcDirect) return h.hcDirect;
  return `https://www.hotelscombined.co.kr/hotels/Hanoi,Vietnam-c14065?q=${encodeURIComponent(h?.enName || h)}`;
}

function calcAvgNightPrice(h) {
  if (!h || !h.prices) return null;
  const { agoda, hotelscom, hotelscombined } = h.prices;
  return Math.round((agoda + hotelscom + hotelscombined) / 3 / 1000) * 1000;
}

function fmtKRW(num) {
  return "₩" + Number(num).toLocaleString("ko-KR");
}

function gmapUrl(lat, lng, query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query || `${lat},${lng}`)}`;
}

function gmapEmbedUrl(lat, lng, query) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query || `${lat},${lng}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

function gImgUrl(query) {
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
}

function fallbackSvg(title) {
  const safe = (title || "Hanoi").replace(/[<>&"']/g, "");
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450">
      <rect width="100%" height="100%" fill="#efebe2"/>
      <rect x="24" y="24" width="752" height="402" fill="none" stroke="#dcd6c8" stroke-width="1"/>
      <text x="50%" y="50%" fill="#4a4843" font-family="Georgia, serif" font-size="22" text-anchor="middle" dominant-baseline="middle">${safe}</text>
    </svg>`
  )}`;
}

// ===== 카드 렌더러 (Anti-AI-Slop: 절제된 에디토리얼 레이아웃, 이모지 배제) =====

function renderHotelCard(h) {
  const fb = fallbackSvg(h.name);
  const directLabel = h.bookingLabel || "아고다";
  const avg = calcAvgNightPrice(h);
  const avgLabel = avg ? `1박 평균 ${fmtKRW(avg)}` : h.price;
  const priceBox = h.prices ? `
    <div>
      <div class="price-strip">
        <div class="price-cell"><span class="price-cell-label">${h.bookingLabel ? "에어비앤비" : "아고다"}</span><span class="price-cell-val">${fmtKRW(h.prices.agoda)}</span></div>
        <div class="price-cell"><span class="price-cell-label">호텔스닷컴</span><span class="price-cell-val">${fmtKRW(h.prices.hotelscom)}</span></div>
        <div class="price-cell"><span class="price-cell-label">호텔즈컴바인</span><span class="price-cell-val">${fmtKRW(h.prices.hotelscombined)}</span></div>
      </div>
      <div class="price-avg-bar">
        <span>3사 1박 평균 예상가</span>
        <strong>${fmtKRW(avg)} / 1박</strong>
      </div>
    </div>
  ` : "";

  return `
    <article class="card" data-area="${h.area}" data-tier="${h.tier}">
      <div class="card-img-wrap">
        <img src="${h.image}" alt="${h.name} 전경" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
        <span class="img-tag">${h.tier}</span>
        <span class="img-price">${avgLabel}</span>
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">${h.area}</div>
          <div class="card-title">${h.name}</div>
          <div class="card-en">${h.enName} · ${h.address}</div>
        </div>
        ${priceBox}
        <p class="card-desc">${h.desc}</p>
        <div class="tag-row">${h.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="meta-line"><strong>출입 · 조이너:</strong> ${h.joiner}</div>
        <div class="btn-row">
          <a class="btn btn-primary" href="${agodaUrl(h)}" target="_blank" rel="noopener">${directLabel} ↗</a>
          <a class="btn" href="${hotelscomUrl(h)}" target="_blank" rel="noopener">호텔스닷컴 ↗</a>
          <a class="btn" href="${hcUrl(h)}" target="_blank" rel="noopener">호텔즈컴바인 ↗</a>
          <a class="btn btn-forest" href="${gmapUrl(h.lat, h.lng, h.enName + ' Hanoi')}" target="_blank" rel="noopener">구글지도</a>
          <button class="btn" onclick="openPreviewModal('hotels','${h.id}')">전경·지도</button>
          <button class="btn" onclick="focusOnMap('${h.id}')">지도 위치</button>
        </div>
      </div>
    </article>
  `;
}

function renderRestaurantCard(r) {
  const fbFood = fallbackSvg(r.name + " 대표음식");
  const fbView = fallbackSvg(r.name + " 전경");
  const menusHtml = r.topMenus.map((m, idx) => `
    <li class="menu-item">
      <div class="menu-top">
        <span><span class="star">★</span>${idx + 1}. ${m.name} <span style="color:#78746b;font-weight:400;">(${m.vn})</span></span>
        <span class="menu-price">${m.price}</span>
      </div>
      <div class="menu-note">${m.note}</div>
    </li>
  `).join("");

  return `
    <article class="card" data-cat="${r.category}">
      <div class="photo-strip">
        <div class="photo-cell">
          <img src="${r.foodImage}" alt="${r.name} 대표 음식" loading="lazy" onerror="this.onerror=null;this.src='${fbFood}'" />
          <span class="img-tag">${r.badge}</span>
          <span class="photo-cap">대표 음식</span>
        </div>
        <div class="photo-cell">
          <img src="${r.viewImage}" alt="${r.name} 전경" loading="lazy" onerror="this.onerror=null;this.src='${fbView}'" />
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
          <button class="btn" onclick="openPreviewModal('restaurants','${r.id}')">지도 미리보기</button>
          <button class="btn" onclick="focusOnMap('${r.id}')">지도 위치</button>
        </div>
      </div>
    </article>
  `;
}

function renderMarketCard(m) {
  const fb = fallbackSvg(m.name);
  return `
    <article class="card">
      <div class="card-img-wrap">
        <img src="${m.image}" alt="${m.name}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
        <span class="img-tag">NIGHT MARKET</span>
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">${m.area}</div>
          <div class="card-title">${m.name}</div>
          <div class="card-en">${m.enName} · ${m.address}</div>
        </div>
        <div class="meta-line"><strong>운영시간:</strong> ${m.hours}</div>
        <p class="card-desc"><strong>주요 먹거리·품목:</strong> ${m.highlights}</p>
        <p class="card-desc" style="color:var(--forest);"><strong>방문 팁:</strong> ${m.tip}</p>
        <div class="btn-row">
          <a class="btn btn-forest" href="${gmapUrl(m.lat, m.lng, m.enName + ' Hanoi')}" target="_blank" rel="noopener">구글지도</a>
          <a class="btn" href="${gImgUrl(m.enName + ' Hanoi night')}" target="_blank" rel="noopener">현장 사진 ↗</a>
          <button class="btn" onclick="focusOnMap('${m.id}')">지도 위치</button>
        </div>
      </div>
    </article>
  `;
}

function renderNightlifeCard(n) {
  const fb = fallbackSvg(n.name);
  return `
    <article class="card" data-type="${n.type}">
      <div class="card-img-wrap">
        <img src="${n.image}" alt="${n.name}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
        <span class="img-tag">${n.type}</span>
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">${n.area} · ${n.hours}</div>
          <div class="card-title">${n.name}</div>
          <div class="card-en">${n.address}</div>
        </div>
        <div class="meta-line"><strong>가격 · 시스템:</strong> ${n.price}</div>
        <p class="card-desc">${n.desc}</p>
        <div class="btn-row">
          <a class="btn btn-forest" href="${gmapUrl(n.lat, n.lng, n.name + ' Hanoi')}" target="_blank" rel="noopener">구글지도</a>
          <button class="btn" onclick="focusOnMap('${n.id}')">지도 위치</button>
        </div>
      </div>
    </article>
  `;
}

function renderGolfCard(g) {
  const fb = fallbackSvg(g.name);
  return `
    <article class="card">
      <div class="card-img-wrap">
        <img src="${g.image}" alt="${g.name}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
        <span class="img-tag">${g.holes}</span>
        <span class="img-price">주중 ${g.weekdayPrice.split(' ')[0]}</span>
      </div>
      <div class="card-body">
        <div>
          <div class="card-kicker">미딩 ${g.fromMyDinh} / 호안끼엠 ${g.fromHoanKiem}</div>
          <div class="card-title">${g.name}</div>
          <div class="card-en">${g.enName} · ${g.address}</div>
        </div>
        <p class="card-desc">${g.desc}</p>
        <div class="meta-line">
          <strong>주중:</strong> ${g.weekdayPrice}<br/>
          <strong>주말:</strong> ${g.weekendPrice}<br/>
          <strong>야간골프:</strong> ${g.nightGolf} · <strong>난이도:</strong> ${g.difficulty}<br/>
          <strong>한식/지원:</strong> ${g.koreanSupport}
        </div>
        <div class="btn-row">
          <a class="btn btn-forest" href="${gmapUrl(g.lat, g.lng, g.enName)}" target="_blank" rel="noopener">구글지도</a>
          <a class="btn" href="${gImgUrl(g.enName + ' course')}" target="_blank" rel="noopener">코스 전경 ↗</a>
          <button class="btn" onclick="openPreviewModal('golf','${g.id}')">전경·지도</button>
          <button class="btn" onclick="focusOnMap('${g.id}')">지도 위치</button>
        </div>
      </div>
    </article>
  `;
}

// ===== Leaflet 통합 지도 (구글 한국어 지도 기본 + CARTO 전환) =====
const MAPS = {};
const MARKER_REGISTRY = {};

function buildAllPoints() {
  const pts = [];
  HANOI_DATA.nightlife.forEach(x => pts.push({ ...x, _cat: "nightlife", _sub: x.type, _price: x.price }));
  HANOI_DATA.hotels.forEach(x => {
    const avg = calcAvgNightPrice(x);
    pts.push({ ...x, _cat: "hotels", _sub: `${x.tier} · ${x.area}`, _price: avg ? `3사 1박 평균 ${fmtKRW(avg)}` : x.price });
  });
  HANOI_DATA.restaurants.forEach(x => pts.push({ ...x, _cat: "restaurants", _sub: `${x.category} · ${x.badge}`, _price: x.priceRange, image: x.foodImage }));
  HANOI_DATA.markets.forEach(x => pts.push({ ...x, _cat: "markets", _sub: x.area, _price: x.hours }));
  HANOI_DATA.golf.forEach(x => pts.push({ ...x, _cat: "golf", _sub: `${x.holes} · 미딩 ${x.fromMyDinh}`, _price: `주중 ${x.weekdayPrice}` }));
  return pts;
}

const ALL_POINTS = buildAllPoints();

function initMap(containerId) {
  if (MAPS[containerId] || typeof L === "undefined") return;
  const map = L.map(containerId, { scrollWheelZoom: true }).setView([21.0285, 105.835], 12);

  const googleRoad = L.tileLayer("https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=ko", {
    subdomains: ["0", "1", "2", "3"],
    attribution: "&copy; Google Maps",
    maxZoom: 20
  });

  const googleHybrid = L.tileLayer("https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=ko", {
    subdomains: ["0", "1", "2", "3"],
    attribution: "&copy; Google Satellite",
    maxZoom: 20
  });

  const cartoVoyager = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    subdomains: "abcd",
    attribution: "&copy; OpenStreetMap &copy; CARTO",
    maxZoom: 19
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
    const meta = CAT_META[p._cat];
    const icon = L.divIcon({
      className: "custom-pin",
      html: `<div style="background:${meta.color};width:24px;height:24px;border-radius:50%;border:2px solid #f6f3ec;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#ffffff;box-shadow:0 2px 6px rgba(0,0,0,.35);">${meta.code}</div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -14]
    });

    const agodaBtn = p._cat === "hotels"
      ? `<a href="${agodaUrl(p)}" target="_blank" style="display:inline-block;background:#181816;color:#f6f3ec;padding:4px 7px;border-radius:2px;font-size:11px;font-weight:600;margin:0 3px 4px 0;">${p.bookingLabel ? "에어비앤비" : "아고다"}</a><a href="${hotelscomUrl(p)}" target="_blank" style="display:inline-block;background:#a63426;color:#fff;padding:4px 7px;border-radius:2px;font-size:11px;font-weight:600;margin:0 3px 4px 0;">호텔스닷컴</a><a href="${hcUrl(p)}" target="_blank" style="display:inline-block;background:#4a4843;color:#fff;padding:4px 7px;border-radius:2px;font-size:11px;font-weight:600;margin:0 3px 4px 0;">호텔즈컴바인</a>`
      : "";

    const popupHtml = `
      <div style="min-width:220px;max-width:265px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;color:#181816;">
        <div style="font-size:10.5px;font-weight:700;color:${meta.color};letter-spacing:0.04em;">${meta.label} · ${p._sub}</div>
        <div style="font-family:'Noto Serif KR',serif;font-size:14px;font-weight:700;margin:4px 0;">${p.name}</div>
        <div style="font-size:11.5px;color:#4a4843;margin-bottom:5px;">${p._price || ""}</div>
        <div style="font-size:11px;color:#78746b;margin-bottom:9px;">${p.address || p.area}</div>
        <div>
          ${agodaBtn}
          <a href="${gmapUrl(p.lat, p.lng, (p.enName || p.name) + ' Hanoi')}" target="_blank" style="display:inline-block;background:#1f4536;color:#fff;padding:4px 8px;border-radius:2px;font-size:11px;font-weight:600;">구글지도</a>
        </div>
      </div>
    `;

    const marker = L.marker([p.lat, p.lng], { icon }).bindPopup(popupHtml);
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

  const parent = btnEl.closest(".map-toolbar");
  parent.querySelectorAll(".map-filter-btn").forEach(b => b.classList.remove("active"));
  btnEl.classList.add("active");

  Object.keys(entry.layers).forEach(k => {
    if (cat === "all" || cat === k) {
      if (!entry.map.hasLayer(entry.layers[k])) entry.layers[k].addTo(entry.map);
    } else {
      if (entry.map.hasLayer(entry.layers[k])) entry.map.removeLayer(entry.layers[k]);
    }
  });

  if (cat === "golf") {
    entry.map.setView([21.10, 105.68], 10);
  } else {
    entry.map.setView([21.0285, 105.835], 12);
  }
}

function focusOnMap(id) {
  const pt = ALL_POINTS.find(x => x.id === id);
  if (!pt) return;

  const currentHash = (location.hash || "#overview").replace("#", "");
  const targetMapId = currentHash === "overview" ? "overview-map" : "full-map";

  if (targetMapId === "full-map") {
    switchPage("map");
  } else {
    document.getElementById("overview-map-wrap").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  setTimeout(() => {
    initMap(targetMapId);
    const entry = MAPS[targetMapId];
    if (!entry) return;
    entry.map.invalidateSize();
    entry.map.setView([pt.lat, pt.lng], 15, { animate: true });
    const mk = MARKER_REGISTRY[targetMapId]?.[id];
    if (mk) mk.openPopup();
  }, 260);
}

// ===== 전경 + 구글지도 미리보기 모달 =====
function openPreviewModal(category, id) {
  const item = HANOI_DATA[category]?.find(x => x.id === id);
  if (!item) return;

  const modal = document.getElementById("preview-modal");
  const body = document.getElementById("modal-body");
  const imgUrl = item.image || item.foodImage;
  const fb = fallbackSvg(item.name);
  const avg = category === "hotels" ? calcAvgNightPrice(item) : null;
  const agodaBtn = category === "hotels"
    ? `<a class="btn btn-primary" href="${agodaUrl(item)}" target="_blank" rel="noopener">${item.bookingLabel || "아고다"} ↗</a><a class="btn" href="${hotelscomUrl(item)}" target="_blank" rel="noopener">호텔스닷컴 ↗</a><a class="btn" href="${hcUrl(item)}" target="_blank" rel="noopener">호텔즈컴바인 ↗</a>`
    : "";
  const avgBanner = avg
    ? `<div class="price-avg-bar" style="border-top:1px solid var(--rule);margin-bottom:12px;"><span>3사(아고다·호텔스닷컴·호텔즈컴바인) 1박 평균 예상가</span><strong>${fmtKRW(avg)} / 1박</strong></div>`
    : "";

  body.innerHTML = `
    <div class="card-kicker">${item.area || ""}</div>
    <h2 style="font-family:var(--font-serif);font-size:1.45rem;margin:4px 0;">${item.name}</h2>
    <p style="color:var(--ink-muted);font-size:0.84rem;margin-bottom:10px;">${item.enName || ""} · ${item.address}</p>
    ${avgBanner}
    <div class="modal-grid">
      <img src="${imgUrl}" alt="${item.name}" onerror="this.onerror=null;this.src='${fb}'" />
      <iframe src="${gmapEmbedUrl(item.lat, item.lng, (item.enName || item.name) + ' Hanoi')}" loading="lazy" allowfullscreen></iframe>
    </div>
    <p style="color:var(--ink-2);font-size:0.9rem;margin-bottom:14px;">${item.desc || ""}</p>
    <div class="btn-row">
      ${agodaBtn}
      <a class="btn btn-forest" href="${gmapUrl(item.lat, item.lng, (item.enName || item.name) + ' Hanoi')}" target="_blank" rel="noopener">구글지도 크게 열기 ↗</a>
      <a class="btn" href="${gImgUrl((item.enName || item.name) + ' Hanoi')}" target="_blank" rel="noopener">전경 사진 더보기 ↗</a>
    </div>
  `;
  modal.classList.add("open");
}

function closePreviewModal() {
  document.getElementById("preview-modal").classList.remove("open");
}

// ===== 필터링 =====
function filterNightlifeGrid(typeKey, btn) {
  btn.closest(".filter-bar").querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll("#nightlife-page-grid .card").forEach(card => {
    const t = card.getAttribute("data-type") || "";
    card.style.display = (typeKey === "all" || t.includes(typeKey)) ? "" : "none";
  });
}

function filterHotelGrid(areaKey, btn) {
  btn.closest(".filter-bar").querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll("#hotels-page-grid .card").forEach(card => {
    const area = card.getAttribute("data-area") || "";
    card.style.display = (areaKey === "all" || area.includes(areaKey)) ? "" : "none";
  });
}

function filterRestGrid(catKey, btn) {
  btn.closest(".filter-bar").querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll("#restaurants-page-grid .card").forEach(card => {
    const cat = card.getAttribute("data-cat") || "";
    card.style.display = (catKey === "all" || cat.includes(catKey)) ? "" : "none";
  });
}

// ===== 페이지 라우팅 =====
function switchPage(pageId) {
  const valid = ["overview", "nightlife", "hotels", "restaurants", "markets", "golf", "map"];
  const target = valid.includes(pageId) ? pageId : "overview";

  document.querySelectorAll(".page-section").forEach(s => s.classList.remove("active"));
  document.getElementById(`page-${target}`).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.page === target);
  });

  if (location.hash !== `#${target}`) {
    history.replaceState(null, "", `#${target}`);
  }

  window.scrollTo({ top: 0, behavior: "instant" });

  if (target === "overview") {
    setTimeout(() => { initMap("overview-map"); MAPS["overview-map"]?.map.invalidateSize(); }, 80);
  } else if (target === "map") {
    setTimeout(() => { initMap("full-map"); MAPS["full-map"]?.map.invalidateSize(); }, 80);
  }
}

// ===== 초기화 =====
document.addEventListener("DOMContentLoaded", () => {
  const hotelsHtml = HANOI_DATA.hotels.map(renderHotelCard).join("");
  const restsHtml = HANOI_DATA.restaurants.map(renderRestaurantCard).join("");
  const marketsHtml = HANOI_DATA.markets.map(renderMarketCard).join("");
  const nlHtml = HANOI_DATA.nightlife.map(renderNightlifeCard).join("");
  const golfHtml = HANOI_DATA.golf.map(renderGolfCard).join("");

  document.getElementById("ov-nightlife-grid").innerHTML = nlHtml;
  document.getElementById("ov-hotels-grid").innerHTML = hotelsHtml;
  document.getElementById("ov-restaurants-grid").innerHTML = restsHtml;
  document.getElementById("ov-markets-grid").innerHTML = marketsHtml;
  document.getElementById("ov-golf-grid").innerHTML = golfHtml;

  document.getElementById("nightlife-page-grid").innerHTML = nlHtml;
  document.getElementById("hotels-page-grid").innerHTML = hotelsHtml;
  document.getElementById("restaurants-page-grid").innerHTML = restsHtml;
  document.getElementById("markets-page-grid").innerHTML = marketsHtml;
  document.getElementById("golf-page-grid").innerHTML = golfHtml;

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });

  document.getElementById("brand-home").addEventListener("click", () => switchPage("overview"));
  document.getElementById("preview-modal").addEventListener("click", (e) => {
    if (e.target.id === "preview-modal") closePreviewModal();
  });

  const initial = (location.hash || "#overview").replace("#", "");
  switchPage(initial);
});
