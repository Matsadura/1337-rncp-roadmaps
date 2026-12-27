(function () {
  const DATA = window.RNCP_DATA;
  const STORAGE_KEY = "rncp_1337_planner_v1";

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
      // ignore storage errors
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

  function effectiveProjectXP(proj, isWorkSlot) {
    if (isWorkSlot || proj.slug === "work-experience-ii") {
      return Math.round(proj.xp * state.coalitionMult);
    }
    return Math.round(proj.xp * state.gradeMult * state.coalitionMult);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    btn.textContent = state.theme === "dark" ? "☀️ Light" : "🌙 Dark";
  }

  function syncControls() {
    document.getElementById("startXPInput").value = state.startXP;
    document.getElementById("we1Select").value = String(state.we1XP);
    document.getElementById("slotPaceSelect").value = String(state.slotStep);
    document.getElementById("gradeMultSelect").value = String(state.gradeMult);
    document.getElementById("coalitionSelect").value = String(state.coalitionMult);

    const startLvl = xpToLevel(state.startXP);
    const postWe1 = state.startXP + state.we1XP;
    document.getElementById("startLevelHint").textContent = `Level ${startLvl.toFixed(2)}`;
    document.getElementById("postWe1Hint").textContent =
      `Post-WE I: ${fmt(postWe1)} XP (Lvl ${xpToLevel(postWe1).toFixed(2)})`;

    document.getElementById("modePlanned").classList.toggle("active", state.mode === "planned");
    document.getElementById("modeChecked").classList.toggle("active", state.mode === "checked");
  }

  function renderTabs() {
    const bar = document.getElementById("roadmapTabs");
    bar.innerHTML = "";
    DATA.roadmaps.forEach((rm) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (rm.id === state.activeTab ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(rm.id === state.activeTab));
      const cleanName = rm.title.split(": ")[1] || rm.title;
      btn.innerHTML = `
        <div class="tab-kicker">${rm.shortTitle} · Lvl ${rm.targetLevel}</div>
        <div class="tab-name">${cleanName}</div>
        <div class="tab-meta">${rm.durationLabel}</div>
      `;
      btn.addEventListener("click", () => {
        state.activeTab = rm.id;
        saveState();
        renderAll();
      });
      bar.appendChild(btn);
    });
  }

  function renderActiveRoadmap() {
    const rm = DATA.roadmaps.find((r) => r.id === state.activeTab) || DATA.roadmaps[0];
    const postWe1XP = state.startXP + state.we1XP;

    // Banner
    const banner = document.getElementById("roadmapSummary");
    banner.innerHTML = `
      <div>
        <h2>${rm.title}</h2>
        <div class="muted small">${rm.subtitle}</div>
        <p>${rm.highlight}</p>
      </div>
      <div class="slot-metrics">
        <span class="pill pill-accent mono">Target: Level ${rm.targetLevel} (${fmt(rm.targetXP)} XP)</span>
        <span class="pill mono">Events ≥ ${rm.minEvents}</span>
      </div>
    `;

    // Slots
    const slotsEl = document.getElementById("slotsContainer");
    slotsEl.innerHTML = "";

    let cumulativeXP = postWe1XP;
    const countedProjects = [];

    // Include WE I as validated work project if enabled
    if (state.we1XP > 0) {
      countedProjects.push({
        id: "we1",
        name: "Work Experience I",
        xp: state.we1XP,
        tags: ["Work"]
      });
    }

    rm.slots.forEach((slot) => {
      let slotXP = 0;
      let slotHours = 0;
      let slotBaseXP = 0;

      slot.projects.forEach((p) => {
        const isChecked = !!state.checked[p.id];
        const effXP = effectiveProjectXP(p, slot.isWorkSlot);
        const include = state.mode === "planned" || isChecked;
        if (include) {
          slotXP += effXP;
          slotBaseXP += p.xp;
          slotHours += p.hours;
          countedProjects.push({ ...p, effXP });
        }
      });

      cumulativeXP += slotXP;
      const supTarget = postWe1XP + slot.slotNum * state.slotStep;
      const delta = cumulativeXP - supTarget;
      const slotPassed = delta >= 0;
      const pct = Math.min(100, Math.max(0, Math.round((cumulativeXP / supTarget) * 100)));

      const card = document.createElement("article");
      card.className = "slot-card" + (slot.isWorkSlot ? " work-slot" : "");

      const modeCheckSummary = slot.isWorkSlot
        ? "Internship Slot"
        : `${slotHours}h est. · Req: 400h logtime & 3 evals`;

      card.innerHTML = `
        <div class="slot-head">
          <div>
            <div class="slot-title">${slot.title}</div>
            <div class="slot-note">${slot.note}</div>
          </div>
          <div class="slot-metrics">
            <span class="pill mono">+${fmt(slotXP)} XP</span>
            <span class="badge ${slotPassed ? "badge-pass" : "badge-fail"}">
              ${slotPassed ? `SLOT PASS (+${fmt(delta)})` : `SHORT (${fmt(delta)})`}
            </span>
          </div>
        </div>
        <div class="slot-progress-wrap">
          <div class="slot-progress-top">
            <span class="mono">Cumulative: <strong>${fmt(cumulativeXP)} XP</strong> (Lvl ${xpToLevel(cumulativeXP).toFixed(2)})</span>
            <span class="mono muted">Supervisor Bar: ${fmt(supTarget)} XP (${pct}%) · ${modeCheckSummary}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${slotPassed ? "" : "fail"}" style="width:${pct}%"></div>
          </div>
        </div>
      `;

      const list = document.createElement("div");
      list.className = "project-list";

      slot.projects.forEach((p) => {
        const isChecked = !!state.checked[p.id];
        const effXP = effectiveProjectXP(p, slot.isWorkSlot);
        const isSolo = p.mode.toLowerCase().startsWith("solo");

        const row = document.createElement("div");
        row.className = "project-row" + (isChecked ? " checked" : "");

        const tagPills = p.tags
          .filter((t) => !t.endsWith(" XP"))
          .map((t) => {
            if (t === "Suite") return `<span class="badge badge-suite">SUITE</span>`;
            return `<span class="badge badge-tag">${t}</span>`;
          })
          .join("");

        row.innerHTML = `
          <input type="checkbox" class="project-check" ${isChecked ? "checked" : ""} aria-label="Mark ${p.name} complete" />
          <div>
            <div class="project-name-line">
              <span class="project-name">${p.name}</span>
              <span class="badge ${isSolo ? "badge-solo" : "badge-group"}">${p.mode}</span>
              ${p.hours > 0 ? `<span class="muted small mono">~${p.hours}h</span>` : ""}
            </div>
            <div class="project-meta">Prereq: ${p.prereq} · <code>${p.slug}</code></div>
            <div class="tags-row">${tagPills}</div>
          </div>
          <div class="project-xp">
            <div class="xp-main">+${fmt(effXP)} XP</div>
            ${effXP !== p.xp ? `<div class="xp-sub mono">base ${fmt(p.xp)}</div>` : `<div class="xp-sub">100% base</div>`}
          </div>
        `;

        const cb = row.querySelector(".project-check");
        cb.addEventListener("change", () => {
          state.checked[p.id] = cb.checked;
          saveState();
          renderActiveRoadmap();
        });

        list.appendChild(row);
      });

      card.appendChild(list);
      slotsEl.appendChild(card);
    });

    // Live GCC Checker Sidebar
    renderGCCSidebar(rm, cumulativeXP, countedProjects);
  }

  function renderGCCSidebar(rm, finalXP, countedProjects) {
    const finalLvl = xpToLevel(finalXP);
    const levelPass = finalXP >= rm.targetXP;
    const lvlPct = Math.min(100, Math.round((finalXP / rm.targetXP) * 100));

    document.getElementById("gccModeSubtitle").textContent =
      state.mode === "planned"
        ? "Evaluating complete planned roadmap"
        : "Evaluating only your checked projects";

    document.getElementById("gccLevelBox").innerHTML = `
      <div class="level-row">
        <div>
          <div class="muted small">Projected Level</div>
          <div class="level-big mono">Lvl ${finalLvl.toFixed(2)}</div>
        </div>
        <div style="text-align:right">
          <div class="muted small">Need Lvl ${rm.targetLevel}</div>
          <div class="mono small"><strong>${fmt(finalXP)}</strong> / ${fmt(rm.targetXP)} XP</div>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${levelPass ? "" : "fail"}" style="width:${lvlPct}%"></div>
      </div>
    `;

    const ul = document.getElementById("gccChecklist");
    ul.innerHTML = "";

    let allPass = levelPass;

    // Events (static info row)
    const evLi = document.createElement("li");
    evLi.className = "check-item";
    evLi.innerHTML = `
      <div class="check-item-left"><span class="check-icon">✅</span><span>Has validated ${rm.minEvents} events</span></div>
      <span class="check-val">≥ ${rm.minEvents} req</span>
    `;
    ul.appendChild(evLi);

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
      li.className = "check-item";
      li.innerHTML = `
        <div class="check-item-left">
          <span class="check-icon">${ok ? "✅" : "❌"}</span>
          <span>${rule.label}</span>
        </div>
        <span class="check-val">${rule.type === "xp" ? `${fmt(val)} / ${fmt(rule.req)}` : `${val} / ${rule.req}`}</span>
      `;
      ul.appendChild(li);
    });

    const badge = document.getElementById("gccOverallBadge");
    badge.className = "badge " + (allPass ? "badge-pass" : "badge-fail");
    badge.textContent = allPass ? "ALL PASS" : "INCOMPLETE";

    // Swaps
    const swapsEl = document.getElementById("swapsList");
    swapsEl.innerHTML = rm.swaps
      .map(
        (s) => `
      <div class="swap-card">
        <strong>${s.title}</strong>
        <span>${s.detail}</span>
      </div>`
      )
      .join("");
  }

  function renderPiscines() {
    const grid = document.getElementById("piscinesGrid");
    grid.innerHTML = "";
    DATA.piscines.forEach((pis, idx) => {
      const det = document.createElement("details");
      det.className = "piscine-card" + (pis.status === "blocked" ? " blocked" : "");
      if (idx < 3) det.open = true;

      const badge =
        pis.status === "blocked"
          ? `<span class="badge badge-fail">Blocked on 1337</span>`
          : `<span class="badge badge-pass mono">+${fmt(pis.totalXP)} XP</span>`;

      const modsHtml = pis.modules
        .map(
          ([name, xp]) => `
        <li class="mod-row">
          <span>${name}</span>
          <span class="mono ${xp > 0 ? "mod-xp-pos" : "mod-xp-zero"}">${xp > 0 ? `+${fmt(xp)} XP` : "0 XP"}</span>
        </li>`
        )
        .join("");

      det.innerHTML = `
        <summary class="piscine-summary">
          <div class="piscine-top">
            <span class="piscine-name">${pis.name}</span>
            ${badge}
          </div>
          <div class="piscine-meta"><code>${pis.slug}</code> · ${pis.mode} · ${pis.timing}</div>
        </summary>
        <div class="piscine-body">
          <div class="piscine-credit">${pis.gccCredit}</div>
          <ul class="mod-list">${modsHtml}</ul>
        </div>
      `;
      grid.appendChild(det);
    });
  }

  function renderGotchas() {
    const grid = document.getElementById("gotchasGrid");
    grid.innerHTML = DATA.gotchas
      .map(
        (g) => `
      <article class="gotcha-card ${g.severity}">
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

  // Event bindings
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
  });

  // Initial mount
  renderPiscines();
  renderGotchas();
  renderAll();
})();
