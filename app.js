(function () {
  const DATA = window.RNCP_DATA;
  const STORAGE_KEY = "rncp_1337_planner_v2";

  const ICONS = {
    sun: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    check: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    passCircle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`,
    failCircle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/></svg>`,
    chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`
  };

  const state = loadState();

  function defaultState() {
    return {
      activeTab: DATA.roadmaps[0].id,
      mode: "planned", // "planned" | "checked"
      startXP: DATA.defaults.startXP,
      we1XP: DATA.defaults.we1XP,
      slotStep: DATA.defaults.slotStepStandard,
      gradeMult: 1.0,
      coalitionMult: 1.0,
      checked: {},
      activeSwaps: {}, // { [swapId]: true }
      piscineFilter: "All",
      theme: "dark"
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  function xpToLevel(xp) {
    const tbl = DATA.levelXP;
    if (xp <= 0) return 0;
    for (let lvl = tbl.length - 1; lvl >= 0; lvl--) {
      if (xp >= tbl[lvl]) {
        if (lvl === tbl.length - 1) {
          return Number((21 + (xp - tbl[21]) / 63000).toFixed(2));
        }
        const frac = (xp - tbl[lvl]) / (tbl[lvl + 1] - tbl[lvl]);
        return Number((lvl + frac).toFixed(2));
      }
    }
    return 0;
  }

  function fmt(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function fmtK(n) {
    return (n / 1000).toFixed(0) + "k";
  }

  function effectiveProjectXP(proj, isWorkSlot) {
    if (isWorkSlot || proj.slug === "work-experience-ii") {
      return Math.round(proj.xp * state.coalitionMult);
    }
    return Math.round(proj.xp * state.gradeMult * state.coalitionMult);
  }

  function resolveSlots(rm) {
    return rm.slots.map((slot) => {
      let projects = slot.projects.map((p) => ({ ...p, isSwapped: false }));
      rm.swaps.forEach((sw) => {
        if (sw.slotNum === slot.slotNum && state.activeSwaps[sw.id]) {
          projects = projects.filter((p) => !sw.removeIds.includes(p.id));
          projects = projects.concat(sw.addProjects.map((p) => ({ ...p, isSwapped: true })));
        }
      });
      return { ...slot, projects };
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    btn.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
  }

  function syncControls() {
    document.getElementById("startXPInput").value = state.startXP;
    document.getElementById("we1Select").value = String(state.we1XP);
    document.getElementById("slotPaceSelect").value = String(state.slotStep);
    document.getElementById("gradeMultSelect").value = String(state.gradeMult);
    document.getElementById("coalitionSelect").value = String(state.coalitionMult);

    const startLvl = xpToLevel(state.startXP);
    const postWe1 = state.startXP + state.we1XP;
    document.getElementById("startLevelHint").textContent = `Lvl ${startLvl.toFixed(2)}`;
    document.getElementById("postWe1Hint").textContent = `${fmt(postWe1)} XP`;

    document.getElementById("modePlanned").classList.toggle("active", state.mode === "planned");
    document.getElementById("modeChecked").classList.toggle("active", state.mode === "checked");
  }

  function renderTabs() {
    const bar = document.getElementById("roadmapTabs");
    bar.innerHTML = "";
    DATA.roadmaps.forEach((rm) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "track-tab" + (rm.id === state.activeTab ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(rm.id === state.activeTab));
      btn.innerHTML = `
        <div class="track-tab-top">
          <span class="track-tab-code">${rm.code}</span>
          <span>Lvl ${rm.targetLevel} · ${rm.durationLabel}</span>
        </div>
        <div class="track-tab-name">${rm.name}</div>
      `;
      btn.addEventListener("click", () => {
        state.activeTab = rm.id;
        saveState();
        renderAll();
      });
      bar.appendChild(btn);
    });
  }

  function renderTrajectorySVG(rm, postWe1XP, slotSnapshots) {
    const wrap = document.getElementById("xpChartWrap");
    const W = 580;
    const H = 205;
    const pad = { top: 20, right: 24, bottom: 30, left: 52 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const points = [{ label: "Start", xp: postWe1XP, sup: postWe1XP }];
    slotSnapshots.forEach((s) => {
      points.push({
        label: s.isWorkSlot ? "WE II" : `S${s.slotNum}`,
        xp: s.cumXP,
        sup: s.supTarget,
        pass: s.pass
      });
    });

    const rawMax = Math.max(
      rm.targetXP * 1.12,
      ...points.map((p) => Math.max(p.xp, p.sup) * 1.08)
    );
    const maxXP = Math.ceil(rawMax / 50000) * 50000;
    const minXP = Math.max(0, Math.floor((postWe1XP * 0.78) / 50000) * 50000);
    const spanY = Math.max(100000, maxXP - minXP);

    const xInset = 22;
    const xOf = (i) =>
      pad.left + xInset + (i / Math.max(1, points.length - 1)) * (plotW - xInset * 2);
    const yOf = (val) => pad.top + plotH - ((val - minXP) / spanY) * plotH;

    // Horizontal grid lines (4 clean ticks)
    let gridHtml = "";
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const val = minXP + (spanY * i) / ticks;
      const y = yOf(val);
      gridHtml += `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="var(--chart-grid)" stroke-width="1" />
        <text x="${pad.left - 8}" y="${y + 3}" text-anchor="end" fill="var(--text-3)" font-size="10" font-family="JetBrains Mono, monospace">${fmtK(val)}</text>
      `;
    }

    // RNCP target level line (anchored on LEFT side so it never collides with final WE II point)
    const yGate = yOf(rm.targetXP);
    const gateHtml = `
      <line x1="${pad.left}" y1="${yGate}" x2="${W - pad.right}" y2="${yGate}" stroke="var(--chart-lvl)" stroke-width="1.2" stroke-dasharray="4 4" />
      <text x="${pad.left + 8}" y="${yGate - 6}" text-anchor="start" fill="var(--chart-lvl)" font-size="10" font-weight="600" font-family="JetBrains Mono, monospace">LVL ${rm.targetLevel} GATE · ${fmt(rm.targetXP)} XP</text>
    `;

    // Supervisor milestone line
    const supPath = points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(p.sup).toFixed(1)}`)
      .join(" ");

    // Cumulative XP line & subtle area fill
    const xpPath = points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(p.xp).toFixed(1)}`)
      .join(" ");
    const areaPath =
      xpPath +
      ` L ${xOf(points.length - 1).toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${xOf(0).toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`;

    // Points & X-axis labels
    let dotsHtml = "";
    points.forEach((p, i) => {
      const x = xOf(i);
      const y = yOf(p.xp);
      const color = i === 0 ? "var(--text-2)" : p.pass ? "var(--accent)" : "var(--danger)";
      dotsHtml += `
        <circle cx="${x}" cy="${y}" r="4" fill="var(--surface)" stroke="${color}" stroke-width="2.2" />
        <text x="${x}" y="${y - 9}" text-anchor="middle" fill="${color}" font-size="10" font-weight="600" font-family="JetBrains Mono, monospace">${fmtK(p.xp)}</text>
        <text x="${x}" y="${H - 8}" text-anchor="middle" fill="var(--text-3)" font-size="10.5" font-family="JetBrains Mono, monospace">${p.label}</text>
      `;
    });

    wrap.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Cumulative XP vs Supervisor milestone chart">
        <defs>
          <linearGradient id="xpAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.18" />
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.0" />
          </linearGradient>
        </defs>
        ${gridHtml}
        ${gateHtml}
        <path d="${areaPath}" fill="url(#xpAreaGrad)" />
        <path d="${supPath}" fill="none" stroke="var(--chart-sup)" stroke-width="1.5" stroke-dasharray="3 3" />
        <path d="${xpPath}" fill="none" stroke="var(--accent)" stroke-width="2.2" />
        ${dotsHtml}
      </svg>
    `;
  }

  function renderActiveRoadmap() {
    const rm = DATA.roadmaps.find((r) => r.id === state.activeTab) || DATA.roadmaps[0];
    const resolvedSlots = resolveSlots(rm);
    const postWe1XP = state.startXP + state.we1XP;

    const slotsEl = document.getElementById("slotsContainer");
    slotsEl.innerHTML = "";

    let cumulativeXP = postWe1XP;
    let totalCampusXP = 0;
    let totalHours = 0;
    let totalProjects = 0;
    const countedProjects = [];
    const slotSnapshots = [];

    if (state.we1XP > 0) {
      countedProjects.push({ id: "we1", name: "Work Experience I", xp: state.we1XP, tags: ["Work"] });
    }

    resolvedSlots.forEach((slot) => {
      let slotXP = 0;
      let slotHours = 0;

      slot.projects.forEach((p) => {
        const isChecked = !!state.checked[p.id];
        const effXP = effectiveProjectXP(p, slot.isWorkSlot);
        const include = state.mode === "planned" || isChecked;
        if (include) {
          slotXP += effXP;
          slotHours += p.hours;
          if (!slot.isWorkSlot) totalCampusXP += effXP;
          totalHours += p.hours;
          totalProjects += 1;
          countedProjects.push({ ...p, effXP });
        }
      });

      cumulativeXP += slotXP;
      const supTarget = postWe1XP + slot.slotNum * state.slotStep;
      const delta = cumulativeXP - supTarget;
      const pass = delta >= 0;
      const pct = Math.min(100, Math.max(0, Math.round((cumulativeXP / supTarget) * 100)));

      slotSnapshots.push({
        slotNum: slot.slotNum,
        isWorkSlot: slot.isWorkSlot,
        cumXP: cumulativeXP,
        supTarget,
        pass
      });

      const section = document.createElement("section");
      section.className = "slot-ledger" + (slot.isWorkSlot ? " is-work" : "");

      const gateLabel = slot.isWorkSlot
        ? "Internship credit"
        : `${slotHours}h est · 400h logtime · 3 evals`;

      section.innerHTML = `
        <div class="slot-bar">
          <div>
            <div class="slot-id-row">
              <span class="slot-code">${slot.code}</span>
              <span class="slot-window">${slot.window}</span>
            </div>
            <h3 class="slot-heading">${slot.title}</h3>
            <div class="slot-note">${slot.note}</div>
          </div>
          <div class="slot-status-col">
            <div class="slot-xp-delta">+${fmt(slotXP)} XP</div>
            <span class="status-pill ${pass ? "pass" : "fail"}">
              ${pass ? `PASS +${fmt(delta)}` : `SHORT ${fmt(delta)}`}
            </span>
          </div>
        </div>
        <div class="slot-meter-row">
          <div class="slot-meter-meta">
            <span class="mono">Cumulative <strong>${fmt(cumulativeXP)} XP</strong> · Lvl ${xpToLevel(cumulativeXP).toFixed(2)}</span>
            <span class="mono">Bar ${fmt(supTarget)} (${pct}%) · ${gateLabel}</span>
          </div>
          <div class="thin-bar">
            <div class="thin-bar-fill ${pass ? "" : "fail"}" style="width:${pct}%"></div>
          </div>
        </div>
      `;

      const table = document.createElement("div");
      table.className = "proj-table";

      slot.projects.forEach((p) => {
        const isChecked = !!state.checked[p.id];
        const effXP = effectiveProjectXP(p, slot.isWorkSlot);
        const isGroup = !p.mode.toLowerCase().startsWith("solo");

        const row = document.createElement("div");
        row.className = "proj-row" + (isChecked ? " is-checked" : "");

        const tagsHtml = p.tags
          .filter((t) => !t.endsWith(" XP"))
          .map((t) =>
            t === "Suite"
              ? `<span class="chip chip-suite">SUITE</span>`
              : `<span class="chip">${t}</span>`
          )
          .join("");

        const swapChip = p.isSwapped ? `<span class="chip chip-swapped">SWAPPED</span>` : "";

        row.innerHTML = `
          <button type="button" class="proj-check-btn ${isChecked ? "checked" : ""}" aria-pressed="${isChecked}" aria-label="Toggle ${p.name}">
            ${ICONS.check}
          </button>
          <div class="proj-main">
            <div class="proj-title-line">
              <span class="proj-title">${p.name}</span>
              ${swapChip}
              ${tagsHtml}
            </div>
            <div class="proj-sub">
              <code>${p.slug}</code>
              <span>Prereq: ${p.prereq}</span>
            </div>
          </div>
          <div class="proj-mode ${isGroup ? "is-group" : ""}">${p.mode}</div>
          <div class="proj-hours mono">${p.hours > 0 ? `~${p.hours}h` : "120d"}</div>
          <div class="proj-xp">
            <div class="proj-xp-val">+${fmt(effXP)}</div>
            <div class="proj-xp-base mono">${effXP !== p.xp ? `base ${fmt(p.xp)}` : "100% base"}</div>
          </div>
        `;

        row.querySelector(".proj-check-btn").addEventListener("click", () => {
          state.checked[p.id] = !state.checked[p.id];
          saveState();
          renderActiveRoadmap();
        });

        table.appendChild(row);
      });

      section.appendChild(table);
      slotsEl.appendChild(section);
    });

    // Brief Card
    const finalLvl = xpToLevel(cumulativeXP);
    const brief = document.getElementById("roadmapBrief");
    brief.innerHTML = `
      <div>
        <div class="micro-label">${rm.code} · ${rm.durationLabel.toUpperCase()}</div>
        <h2>${rm.fullTitle}</h2>
        <div class="muted">${rm.subtitle}</div>
        <p class="brief-thesis">${rm.thesis}</p>
      </div>
      <div class="brief-kpis">
        <div>
          <div class="kpi-label">Campus XP</div>
          <div class="kpi-val mono">+${fmt(totalCampusXP)}</div>
        </div>
        <div>
          <div class="kpi-label">Est. Campus Effort</div>
          <div class="kpi-val mono">${fmt(totalHours)}h</div>
        </div>
        <div>
          <div class="kpi-label">Projected Exit</div>
          <div class="kpi-val mono">Lvl ${finalLvl.toFixed(2)}</div>
        </div>
      </div>
    `;

    // Update header live pill
    document.getElementById("headerLiveText").textContent = `${rm.code} · Lvl ${finalLvl.toFixed(2)}`;

    // Render SVG Chart & GCC Sidebar
    renderTrajectorySVG(rm, postWe1XP, slotSnapshots);
    renderGCCSidebar(rm, cumulativeXP, countedProjects);
  }

  function renderGCCSidebar(rm, finalXP, countedProjects) {
    const finalLvl = xpToLevel(finalXP);
    const levelPass = finalXP >= rm.targetXP;
    const lvlPct = Math.min(100, Math.round((finalXP / rm.targetXP) * 100));

    document.getElementById("gccTrackLabel").textContent = `${rm.code} · ${rm.name}`;
    document.getElementById("gccLevelBox").innerHTML = `
      <div class="level-meter-top">
        <span class="level-figure mono">Lvl ${finalLvl.toFixed(2)}</span>
        <span class="level-target mono">${fmt(finalXP)} / ${fmt(rm.targetXP)}</span>
      </div>
      <div class="thin-bar">
        <div class="thin-bar-fill ${levelPass ? "" : "fail"}" style="width:${lvlPct}%"></div>
      </div>
    `;

    const ul = document.getElementById("gccChecklist");
    ul.innerHTML = "";
    let allPass = levelPass;

    // Events
    const evRow = document.createElement("li");
    evRow.className = "gcc-row";
    evRow.innerHTML = `
      <span class="gcc-row-left">
        <span class="gcc-icon pass">${ICONS.passCircle}</span>
        <span>Events Validated</span>
      </span>
      <span class="gcc-val">≥ ${rm.minEvents}</span>
    `;
    ul.appendChild(evRow);

    rm.categoryRules.forEach((rule) => {
      let val = 0;
      if (rule.type === "count") {
        val = countedProjects.filter((p) => p.tags.includes(rule.tag)).length;
      } else {
        val = countedProjects
          .filter((p) => p.tags.includes(rule.tag))
          .reduce((acc, p) => acc + (p.effXP ?? p.xp), 0);
      }
      const ok = val >= rule.req;
      if (!ok) allPass = false;

      const li = document.createElement("li");
      li.className = "gcc-row";
      li.innerHTML = `
        <span class="gcc-row-left">
          <span class="gcc-icon ${ok ? "pass" : "fail"}">${ok ? ICONS.passCircle : ICONS.failCircle}</span>
          <span>${rule.label}</span>
        </span>
        <span class="gcc-val">${rule.type === "xp" ? `${fmt(val)} / ${fmt(rule.req)}` : `${val} / ${rule.req}`}</span>
      `;
      ul.appendChild(li);
    });

    const badge = document.getElementById("gccOverallBadge");
    badge.className = "status-pill " + (allPass ? "pass" : "fail");
    badge.textContent = allPass ? "ALL PASS" : "INCOMPLETE";

    // Interactive Swaps
    const swapsEl = document.getElementById("swapsList");
    swapsEl.innerHTML = "";
    rm.swaps.forEach((sw) => {
      const isOn = !!state.activeSwaps[sw.id];
      const item = document.createElement("div");
      item.className = "swap-item" + (isOn ? " active" : "");
      item.innerHTML = `
        <div class="swap-top">
          <span class="swap-title">${sw.title}</span>
          <button type="button" class="swap-btn ${isOn ? "active" : ""}">
            ${isOn ? "Active · Revert" : "Apply Swap"}
          </button>
        </div>
        <div class="swap-desc">${sw.summary}</div>
      `;
      item.querySelector(".swap-btn").addEventListener("click", () => {
        // Ensure mutually exclusive swaps on the same slot if they remove overlapping items
        if (!isOn) {
          rm.swaps.forEach((other) => {
            if (other.id !== sw.id && other.slotNum === sw.slotNum) {
              delete state.activeSwaps[other.id];
            }
          });
          state.activeSwaps[sw.id] = true;
        } else {
          delete state.activeSwaps[sw.id];
        }
        saveState();
        renderActiveRoadmap();
      });
      swapsEl.appendChild(item);
    });

    document.getElementById("upgradeNote").textContent = rm.upgradeNote;
  }

  function renderPiscines() {
    const categories = ["All", "Web / OOP", "AI", "Security", "Functional", "General XP", "Blocked on 1337"];
    const fBar = document.getElementById("piscineFilters");
    fBar.innerHTML = "";

    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (state.piscineFilter === cat ? " active" : "");
      btn.textContent = cat === "Blocked on 1337" ? "Blocked" : cat;
      btn.addEventListener("click", () => {
        state.piscineFilter = cat;
        renderPiscines();
      });
      fBar.appendChild(btn);
    });

    const filtered = DATA.piscines.filter((p) => {
      if (state.piscineFilter === "All") return true;
      if (state.piscineFilter === "Web / OOP") {
        return ["Web / OOP", "Mobile / OOP", "OOP", "OOP Unlock"].includes(p.category);
      }
      return p.category === state.piscineFilter;
    });

    const listEl = document.getElementById("piscinesList");
    listEl.innerHTML = "";

    filtered.forEach((pis, idx) => {
      const det = document.createElement("details");
      det.className = "piscine-item";
      if (idx === 0 && state.piscineFilter === "All") det.open = true;

      const maxMod = Math.max(1, ...pis.modules.map((m) => m[1]));
      const sparkHtml = pis.modules
        .map(([name, xp]) => {
          const h = xp === 0 ? 3 : Math.max(5, Math.round((xp / maxMod) * 20));
          const cls = xp === 0 ? "zero" : pis.status === "blocked" ? "blocked" : "";
          return `<span class="xp-spark-bar ${cls}" style="height:${h}px" title="${name}: ${fmt(xp)} XP"></span>`;
        })
        .join("");

      const daysHtml = pis.modules
        .map(
          ([name, xp]) => `
        <div class="day-cell">
          <span>${name}</span>
          <span class="day-xp ${xp > 0 ? "pos" : "zero"}">${xp > 0 ? `+${fmt(xp)}` : "0"}</span>
        </div>`
        )
        .join("");

      det.innerHTML = `
        <summary class="piscine-summary">
          <span class="piscine-chevron">${ICONS.chevron}</span>
          <div>
            <span class="piscine-name">${pis.name}</span>
            <code class="piscine-slug">${pis.slug}</code>
          </div>
          <span class="piscine-cat">${pis.category}</span>
          <span class="piscine-timing mono">${pis.timing}</span>
          <div class="xp-spark" aria-label="Per-day XP distribution">${sparkHtml}</div>
          <span class="piscine-total ${pis.status === "blocked" ? "is-blocked" : ""}">
            ${pis.status === "blocked" ? "Blocked" : `+${fmt(pis.totalXP)}`}
          </span>
        </summary>
        <div class="piscine-detail">
          <div class="piscine-credit">${pis.gccCredit}</div>
          <div class="day-grid">${daysHtml}</div>
        </div>
      `;
      listEl.appendChild(det);
    });
  }

  function renderGotchas() {
    const grid = document.getElementById("gotchasGrid");
    grid.innerHTML = DATA.gotchas
      .map(
        (g) => `
      <article class="rule-cell">
        <div class="rule-meta">
          <span class="rule-num">${g.num}</span>
          <span class="rule-tag ${g.severity}">${g.tag}</span>
        </div>
        <h3>${g.title}</h3>
        <p>${g.body}</p>
      </article>`
      )
      .join("");
  }

  function renderAll() {
    applyTheme();
    syncControls();
    renderTabs();
    renderActiveRoadmap();
  }

  // Bind controls
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  document.getElementById("modePlanned").addEventListener("click", () => {
    state.mode = "planned";
    saveState();
    renderAll();
  });

  document.getElementById("modeChecked").addEventListener("click", () => {
    state.mode = "checked";
    saveState();
    renderAll();
  });

  document.getElementById("startXPInput").addEventListener("input", (e) => {
    const val = parseInt(e.target.value, 10);
    if (!Number.isNaN(val) && val >= 0) {
      state.startXP = val;
      saveState();
      syncControls();
      renderActiveRoadmap();
    }
  });

  document.getElementById("we1Select").addEventListener("change", (e) => {
    state.we1XP = parseInt(e.target.value, 10) || 0;
    saveState();
    renderAll();
  });

  document.getElementById("slotPaceSelect").addEventListener("change", (e) => {
    state.slotStep = parseInt(e.target.value, 10) || DATA.defaults.slotStepStandard;
    saveState();
    renderAll();
  });

  document.getElementById("gradeMultSelect").addEventListener("change", (e) => {
    state.gradeMult = parseFloat(e.target.value) || 1.0;
    saveState();
    renderAll();
  });

  document.getElementById("coalitionSelect").addEventListener("change", (e) => {
    state.coalitionMult = parseFloat(e.target.value) || 1.0;
    saveState();
    renderAll();
  });

  document.getElementById("resetProgress").addEventListener("click", () => {
    Object.assign(state, defaultState());
    saveState();
    renderAll();
    renderPiscines();
  });

  renderPiscines();
  renderGotchas();
  renderAll();
})();
