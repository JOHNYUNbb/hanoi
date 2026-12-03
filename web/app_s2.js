// HANOI DOSSIER — UX 2.0 Addon (MarkerCluster + Live Hanoi Clock + Preset Courses + Budget Planner + Keyboard Search + Overview Collapse)

(function () {
  // 1. Live Hanoi Clock (UTC+7 ICT)
  function updateHanoiClock() {
    const el = document.getElementById("hanoi-clock");
    if (!el) return;
    let timeStr = "";
    try {
      timeStr = new Intl.DateTimeFormat("ko-KR", {
        timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).format(new Date());
    } catch {
      const d = new Date(Date.now() + 7 * 3600000);
      timeStr = String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0");
    }
    el.textContent = `VN ${timeStr} (-2H KST)`;
  }

  // 2. Override initMap / filterMap / focusOnMap / selectSplitSpot with Leaflet.markercluster if loaded
  const origInitMap = window.initMap;
  window.initMap = function (containerId) {
    if (typeof L === "undefined" || typeof L.markerClusterGroup !== "function") {
      return origInitMap(containerId);
    }
    if (MAPS[containerId]) return;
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

    const clusterGroup = L.markerClusterGroup({
      maxClusterRadius: 42,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      disableClusteringAtZoom: 16
    }).addTo(map);

    const catMarkers = {};
    Object.keys(CAT_META).forEach(c => { catMarkers[c] = []; });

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
        <div style="min-width:225px;max-width:270px;font-family:'Noto Sans KR',sans-serif;color:var(--ink);">
          <div style="font-size:10px;font-weight:700;color:var(--accent);">${meta.label} · ${p._sub || ""}</div>
          <div style="font-family:'Noto Serif KR',serif;font-size:14px;font-weight:700;margin:3px 0;color:var(--ink);">${p.name}</div>
          <div style="font-size:11.5px;color:var(--ink-2);margin-bottom:4px;">${p._price || ""}</div>
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:8px;">${p.address || p.area || ""}</div>
          <div>${hotelBtns}<a href="${gmapUrl(p.lat, p.lng, (p.enName || p.name) + ' Hanoi')}" target="_blank" style="display:inline-block;background:#1f4536;color:#fff;padding:3px 7px;font-size:11px;font-weight:600;">구글지도</a></div>
        </div>`;

      const marker = L.marker([p.lat, p.lng], { icon }).bindPopup(popupHtml);
      marker.on("click", () => { if (containerId === "full-map") highlightSplitItem(p.id); });
      catMarkers[p._cat].push(marker);
      if (!MARKER_REGISTRY[containerId]) MARKER_REGISTRY[containerId] = {};
      MARKER_REGISTRY[containerId][p.id] = marker;
    });

    clusterGroup.addLayers(Object.values(catMarkers).flat());
    MAPS[containerId] = { map, clusterGroup, catMarkers, activeCat: "all" };
  };

  const origFilterMap = window.filterMap;
  window.filterMap = function (containerId, cat, btnEl) {
    const entry = MAPS[containerId];
    if (!entry || !entry.clusterGroup) return origFilterMap(containerId, cat, btnEl);
    entry.activeCat = cat;
    if (btnEl) {
      btnEl.closest(".map-toolbar").querySelectorAll(".map-filter-btn").forEach(b => b.classList.remove("active"));
      btnEl.classList.add("active");
    }
    entry.clusterGroup.clearLayers();
    const list = cat === "all" ? Object.values(entry.catMarkers).flat() : (entry.catMarkers[cat] || []);
    entry.clusterGroup.addLayers(list);
    if (cat === "golf") entry.map.setView([21.10, 105.68], 10);
    else if (cat === "daytrips") entry.map.setView([20.95, 105.75], 8);
    else entry.map.setView([21.0285, 105.835], 12);
    if (containerId === "full-map") renderSplitList(cat);
  };

  window.selectSplitSpot = function (id) {
    const entry = MAPS["full-map"];
    const mk = MARKER_REGISTRY["full-map"]?.[id];
    if (!entry || !mk) return;
    if (entry.clusterGroup) {
      if (!entry.clusterGroup.hasLayer(mk)) entry.clusterGroup.addLayer(mk);
      entry.clusterGroup.zoomToShowLayer(mk, () => mk.openPopup());
    } else {
      const pt = ALL_POINTS.find(x => x.id === id);
      if (pt) entry.map.flyTo([pt.lat, pt.lng], 15, { duration: 0.6 });
      mk.openPopup();
    }
    highlightSplitItem(id);
  };

  window.focusOnMap = function (id) {
    const pt = ALL_POINTS.find(x => x.id === id);
    if (!pt) return;
    const currentHash = (location.hash || "#overview").replace("#", "");
    const targetMapId = currentHash === "overview" ? "overview-map" : "full-map";
    if (targetMapId === "full-map") switchPage("map");
    else document.getElementById("overview-map-wrap")?.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(() => {
      initMap(targetMapId);
      const entry = MAPS[targetMapId];
      const mk = MARKER_REGISTRY[targetMapId]?.[id];
      if (!entry || !mk) return;
      entry.map.invalidateSize();
      if (entry.activeCat && entry.activeCat !== "all" && entry.activeCat !== pt._cat) {
        const allBtn = document.querySelector(`#${targetMapId}`).closest(".map-shell")?.querySelector(".map-filter-btn");
        filterMap(targetMapId, "all", allBtn);
      }
      if (entry.clusterGroup) {
        if (!entry.clusterGroup.hasLayer(mk)) entry.clusterGroup.addLayer(mk);
        entry.clusterGroup.zoomToShowLayer(mk, () => mk.openPopup());
      } else {
        entry.map.setView([pt.lat, pt.lng], 15, { animate: true });
        mk.openPopup();
      }
      if (targetMapId === "full-map") highlightSplitItem(id);
    }, 260);
  };

  // 3. Preset Courses One-Click Loader
  window.applyPresetCourse = function (courseId) {
    const c = (HANOI_DATA.presetCourses || []).find(x => x.id === courseId);
    if (!c) return;
    if (Object.keys(STATE.trip).length > 0 && !confirm(`현재 담긴 일정을 '${c.title}' 코스로 교체할까요?`)) return;
    STATE.trip = {};
    Object.keys(c.days).forEach(day => {
      c.days[day].forEach(id => {
        if (ALL_POINTS.some(p => p.id === id)) STATE.trip[id] = { day: Number(day) };
      });
    });
    safeStore.set("hanoi_pro_trip", STATE.trip);
    if (c.budget) {
      STATE.budget = { ...STATE.budget, ...c.budget };
      safeStore.set("hanoi_pro_budget", STATE.budget);
    }
    updateBookmarkUI();
    renderBudgetPlanner(true);
    const tripTabBtn = document.querySelector('#trip-drawer .drawer-tab');
    if (tripTabBtn) switchDrawerTab("trip", tripTabBtn);
    openTripDrawer();
  };

  // 4. Real-Time Travel Budget Planner (Zero Focus-Loss Split Architecture)
  STATE.budget = safeStore.get("hanoi_pro_budget", {
    nights: 3, hotelId: "hotel-skylake", pax: 2, golfRounds: 1, golfRateVnd: 3450000, ktvVisits: 1, ktvRateVnd: 1900000, dailyFoodVnd: 700000, dailyGrabVnd: 220000
  });

  window.switchDrawerTab = function (tab, btn) {
    btn.closest(".drawer-tabs").querySelectorAll(".drawer-tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("drawer-pane-trip").style.display = tab === "trip" ? "block" : "none";
    document.getElementById("drawer-pane-budget").style.display = tab === "budget" ? "block" : "none";
    if (tab === "budget") renderBudgetPlanner(false);
  };

  window.updateBudgetField = function (field, val) {
    if (field === "hotelId") {
      STATE.budget[field] = val;
    } else if (field === "nights" || field === "pax") {
      STATE.budget[field] = Math.max(1, Number(val) || 1);
    } else {
      STATE.budget[field] = Math.max(0, Number(val) || 0);
    }
    safeStore.set("hanoi_pro_budget", STATE.budget);
    renderBudgetSummary();
  };

  window.renderBudgetSummary = function () {
    const sumBox = document.getElementById("budget-summary-box");
    if (!sumBox) return;
    const b = STATE.budget;
    const rate = STATE.fxRate || 540;
    const hotel = HANOI_DATA.hotels.find(h => h.id === b.hotelId) || HANOI_DATA.hotels[0];
    const nightKrw = calcAvgNightPrice(hotel) || 120000;
    const pax = Math.max(1, b.pax || 1);
    const nights = Math.max(1, b.nights || 1);
    const hotelPerPaxKrw = Math.round((nightKrw * nights) / pax);
    const golfVnd = (b.golfRounds || 0) * (b.golfRateVnd || 3450000);
    const ktvVnd = (b.ktvVisits || 0) * (b.ktvRateVnd || 1900000);
    const foodGrabVnd = ((b.dailyFoodVnd || 0) + (b.dailyGrabVnd || 0)) * (nights + 1);
    const vndTotal = golfVnd + ktvVnd + foodGrabVnd;
    const vndToKrw = Math.round((vndTotal / 10000) * rate);
    const grandKrw = hotelPerPaxKrw + vndToKrw;
    const grandVnd = vndTotal + Math.round((hotelPerPaxKrw / rate) * 10000);

    sumBox.innerHTML = `
      <div style="font-size:0.74rem;color:var(--ink-muted);font-family:var(--font-mono);">1인 총 예상 경비 (항공 제외)</div>
      <div style="font-family:var(--font-mono);font-size:1.35rem;font-weight:700;color:var(--accent);margin:4px 0;">${fmtKRW(grandKrw)}</div>
      <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-2);margin-bottom:8px;">≈ ${grandVnd.toLocaleString()} VND (1만동=${rate}원)</div>
      <div class="budget-row"><span>숙박 (${nights}박 ÷ ${pax}인)</span><strong>${fmtKRW(hotelPerPaxKrw)}</strong></div>
      <div class="budget-row"><span>골프 (${b.golfRounds || 0}회 · 캐디팁 포함)</span><strong>${fmtKRW(Math.round(golfVnd / 10000 * rate))}</strong></div>
      <div class="budget-row"><span>KTV · 밤문화 (${b.ktvVisits || 0}회)</span><strong>${fmtKRW(Math.round(ktvVnd / 10000 * rate))}</strong></div>
      <div class="budget-row"><span>식비 · 그랩 (${nights + 1}일)</span><strong>${fmtKRW(Math.round(foodGrabVnd / 10000 * rate))}</strong></div>`;
  };

  window.renderBudgetPlanner = function (forceRemount) {
    const box = document.getElementById("budget-planner-body");
    if (!box) return;
    if (!forceRemount && document.getElementById("budget-summary-box")) {
      renderBudgetSummary();
      return;
    }
    const b = STATE.budget;
    const hotel = HANOI_DATA.hotels.find(h => h.id === b.hotelId) || HANOI_DATA.hotels[0];
    const golfRate = b.golfRateVnd || 3450000;
    const ktvRate = b.ktvRateVnd || 1900000;

    box.innerHTML = `
      <div id="budget-summary-box" class="budget-summary"></div>
      <div style="display:grid;gap:8px;font-size:0.8rem;">
        <label>숙소 선택 (3사 1박 평균가 자동 반영)
          <select class="tk-input" onchange="updateBudgetField('hotelId',this.value)">
            ${HANOI_DATA.hotels.map(h => `<option value="${h.id}" ${h.id === hotel.id ? "selected" : ""}>${h.name} (${fmtKRW(calcAvgNightPrice(h))})</option>`).join("")}
          </select>
        </label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>숙박 일수 (박)<input class="tk-input" type="number" min="1" max="14" value="${Math.max(1, b.nights || 3)}" oninput="updateBudgetField('nights',this.value)" /></label>
          <label>객실 공유 인원<input class="tk-input" type="number" min="1" max="6" value="${Math.max(1, b.pax || 2)}" oninput="updateBudgetField('pax',this.value)" /></label>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>골프 라운딩 (회)<input class="tk-input" type="number" min="0" max="7" value="${b.golfRounds || 0}" oninput="updateBudgetField('golfRounds',this.value)" /></label>
          <label>골프 단가 기준
            <select class="tk-input" onchange="updateBudgetField('golfRateVnd',this.value)">
              <option value="3450000" ${golfRate === 3450000 ? "selected" : ""}>주중 평균 (345만 동)</option>
              <option value="4650000" ${golfRate === 4650000 ? "selected" : ""}>주말 평균 (465만 동)</option>
            </select>
          </label>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>KTV · 바 방문 (회)<input class="tk-input" type="number" min="0" max="7" value="${b.ktvVisits || 0}" oninput="updateBudgetField('ktvVisits',this.value)" /></label>
          <label>KTV 주류 기준
            <select class="tk-input" onchange="updateBudgetField('ktvRateVnd',this.value)">
              <option value="1900000" ${ktvRate === 1900000 ? "selected" : ""}>소맥 2인+ (190만 동)</option>
              <option value="2500000" ${ktvRate === 2500000 ? "selected" : ""}>소맥 1인 (250만 동)</option>
              <option value="3600000" ${ktvRate === 3600000 ? "selected" : ""}>양주 세트 (360만 동)</option>
            </select>
          </label>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>1일 식비 (VND)<input class="tk-input" type="number" step="50000" value="${b.dailyFoodVnd || 700000}" oninput="updateBudgetField('dailyFoodVnd',this.value)" /></label>
          <label>1일 그랩 (VND)<input class="tk-input" type="number" step="50000" value="${b.dailyGrabVnd || 220000}" oninput="updateBudgetField('dailyGrabVnd',this.value)" /></label>
        </div>
      </div>`;
    renderBudgetSummary();
  };

  // 5. Keyboard Search Navigation + Overview 6-Card Collapse Toggle
  let searchIdx = 0;
  let lastMatches = [];

  window.runGlobalSearch = function (q) {
    const query = (q || "").trim().toLowerCase();
    lastMatches = query
      ? SEARCH_INDEX.filter(x => x.text.includes(query)).slice(0, 25)
      : SEARCH_INDEX.slice(0, 15);
    searchIdx = lastMatches.length ? 0 : -1;
    const box = document.getElementById("search-results");
    if (!lastMatches.length) {
      box.innerHTML = `<div style="padding:20px;color:var(--ink-muted);text-align:center;">검색 결과가 없습니다.</div>`;
      return;
    }
    box.innerHTML = lastMatches.map(({ item }, idx) => {
      const meta = CAT_META[item._cat];
      return `
        <div class="search-result-item ${idx === 0 ? "is-selected" : ""}" data-sidx="${idx}" onclick="jumpToSpot('${item._cat}','${item.id}')">
          <div>
            <div style="font-size:0.7rem;color:${meta.color};font-family:var(--font-mono);font-weight:700;">${meta.label} · ${item.area || ""}</div>
            <div style="font-family:var(--font-serif);font-weight:700;">${item.name}</div>
          </div>
          <span style="font-size:0.75rem;color:var(--ink-muted);">${item._price || ""}</span>
        </div>`;
    }).join("");
  };

  window.toggleOvExpand = function (gridId, btn) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    const collapsed = grid.classList.toggle("ov-grid-collapsed");
    const total = grid.querySelectorAll(".card").length;
    btn.textContent = collapsed ? `전체 ${total}곳 펼치기 ▾` : "대표 6곳만 보기 ▴";
  };

  document.addEventListener("DOMContentLoaded", () => {
    updateHanoiClock();
    setInterval(updateHanoiClock, 30000);

    // Mount Preset Courses Strip
    const presetBox = document.getElementById("preset-courses-strip");
    if (presetBox && HANOI_DATA.presetCourses) {
      presetBox.innerHTML = HANOI_DATA.presetCourses.map(c => `
        <div class="preset-card">
          <div class="card-kicker">${c.badge}</div>
          <div class="preset-card-title">${c.title}</div>
          <p class="card-desc" style="font-size:0.81rem;">${c.desc}</p>
          <button class="btn btn-primary" style="margin-top:auto;" onclick="applyPresetCourse('${c.id}')">내 일정에 원클릭 불러오기 →</button>
        </div>`).join("");
    }

    // Overview 6-card collapse + expand toggle (eliminates 262-card scroll fatigue)
    document.querySelectorAll('[id^="ov-"][id$="-grid"]').forEach(grid => {
      const total = grid.querySelectorAll(".card").length;
      if (total > 6) {
        grid.classList.add("ov-grid-collapsed");
        const wrap = document.createElement("div");
        wrap.className = "ov-expand-wrap";
        wrap.innerHTML = `<button class="btn" onclick="toggleOvExpand('${grid.id}', this)">전체 ${total}곳 펼치기 ▾</button>`;
        grid.insertAdjacentElement("afterend", wrap);
      }
    });

    // Keyboard Up/Down/Enter inside search input
    const sInp = document.getElementById("global-search-input");
    sInp?.addEventListener("keydown", e => {
      if (!lastMatches.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        searchIdx = e.key === "ArrowDown"
          ? (searchIdx + 1) % lastMatches.length
          : (searchIdx - 1 + lastMatches.length) % lastMatches.length;
        document.querySelectorAll("#search-results .search-result-item").forEach((el, i) => {
          const sel = i === searchIdx;
          el.classList.toggle("is-selected", sel);
          if (sel) el.scrollIntoView({ block: "nearest" });
        });
      } else if (e.key === "Enter" && searchIdx >= 0) {
        e.preventDefault();
        const target = lastMatches[searchIdx].item;
        jumpToSpot(target._cat, target.id);
      }
    });

    renderBudgetPlanner();
  });
})();
