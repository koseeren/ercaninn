// ==================== 7 AYLIK (28 HAFTA) YURT ÇALIŞMA PROGRAMI MODÜLÜ ====================
(function () {
  const roadmapFilter = { month: "ALL", onlyPending: false };
  const DAY_FULL = { Pzt: "Pazartesi", Sal: "Salı", Çar: "Çarşamba", Per: "Perşembe", Cum: "Cuma", Cmt: "Cumartesi" };

  function ensureRoadmapState() {
    if (!state.roadmapProgress) state.roadmapProgress = {};
  }

  function syncAllWeeksToPlan(replaceAll) {
    if (!window.ROADMAP_28W) return;
    ensureRoadmapState();
    const customOnly = replaceAll ? (state.plan || []).filter(p => !p.roadmapId && p.id > 10) : (state.plan || []);
    const existingIds = new Set(customOnly.map(p => p.roadmapId).filter(Boolean));
    const seeded = [];

    window.ROADMAP_28W.forEach(w => {
      w.days.forEach((d, idx) => {
        if (!replaceAll && existingIds.has(d.id)) return;
        seeded.push({
          id: `rm-${w.week}-${idx}-${d.id}`,
          roadmapId: d.id,
          week: w.week,
          day: DAY_FULL[d.day] || d.day,
          energy: d.day === "Cmt" ? "high" : "mid",
          task: `[H${w.week}] ${d.ayt} | ${d.tyt} (${d.quota})`,
          done: !!state.roadmapProgress[d.id]
        });
      });
    });

    state.plan = [...seeded, ...customOnly];
    state.roadmapSeeded = true;
    saveState();
  }

  function autoSeedOnce() {
    if (!window.ROADMAP_28W) return;
    ensureRoadmapState();
    if (!state.roadmapSeeded) {
      syncAllWeeksToPlan(true);
    }
  }

  function renderRoadmap() {
    const container = document.getElementById("roadmap28Container");
    if (!container || !window.ROADMAP_28W) return;
    ensureRoadmapState();

    const weeks = window.ROADMAP_28W;
    const allDays = weeks.flatMap(w => w.days);
    const doneDays = allDays.filter(d => state.roadmapProgress[d.id]).length;
    const totalPct = allDays.length ? Math.round((doneDays / allDays.length) * 100) : 0;
    const months = [...new Set(weeks.map(w => w.month))];

    const activeWeek = weeks.find(w => w.days.some(d => !state.roadmapProgress[d.id])) || weeks[weeks.length - 1];

    const visibleWeeks = weeks.filter(w => {
      if (roadmapFilter.month !== "ALL" && w.month !== roadmapFilter.month) return false;
      if (roadmapFilter.onlyPending && w.days.every(d => state.roadmapProgress[d.id])) return false;
      return true;
    });

    container.innerHTML = `
      <article class="card" style="margin-top:1rem;">
        <div class="card-header">
          <div>
            <h2>7 Aylık Yurt Çalışma Programı (7 Aralık 2026 – Haziran 2027 • 28 Hafta)</h2>
            <p class="muted">Günlük ortalama 2–2,5 saat • Cumartesi Deneme Günü • Tüm 168 günlük görev Haftalık Plana senkronludur</p>
          </div>
          <div class="inline-form">
            <button type="button" id="syncAllRoadmapBtn" class="btn btn-secondary btn-sm">Tüm 28 Haftayı (168 Gün) Plana Yeniden Aktar</button>
            <span class="badge badge-ayt">${doneDays} / ${allDays.length} Gün (%${totalPct})</span>
          </div>
        </div>

        <div class="progress-track" style="margin-bottom:0.9rem;">
          <div class="progress-fill blue" style="width:${totalPct}%"></div>
        </div>

        <div class="filter-bar">
          <select id="roadmapMonthFilter">
            <option value="ALL">Tüm Aylar (28 Hafta)</option>
            ${months.map(m => `<option value="${m}" ${roadmapFilter.month === m ? "selected" : ""}>${m}</option>`).join("")}
          </select>
          <label class="chip-toggle">
            <input type="checkbox" id="roadmapPendingOnly" ${roadmapFilter.onlyPending ? "checked" : ""} />
            <span>Sadece Tamamlanmamış Haftalar</span>
          </label>
          <span class="muted" style="margin-left:auto;">Aktif Hafta: <strong>${activeWeek.title}</strong></span>
        </div>

        <div class="radar-groups" style="margin-top:1rem;">
          ${visibleWeeks.map(w => {
            const wDone = w.days.filter(d => state.roadmapProgress[d.id]).length;
            const wPct = Math.round((wDone / w.days.length) * 100);
            const isActive = w.week === activeWeek.week;
            const barCls = wPct === 100 ? "blue" : wPct >= 50 ? "green" : "yellow";
            return `
              <div class="unit-card ${!isActive && wPct === 100 ? "collapsed" : ""}" data-week="${w.week}">
                <div class="unit-header roadmap-week-header">
                  <div class="unit-title-wrap">
                    <span class="badge ${w.phase.includes("Faz 1") ? "badge-tyt" : "badge-ayt"}">${w.month}</span>
                    <span class="unit-title">${w.title}</span>
                  </div>
                  <div class="unit-stats">
                    <button type="button" class="btn btn-sm select-week-plan-btn" data-week="${w.week}">Planda Göster</button>
                    <span>${wDone}/${w.days.length} gün</span>
                    <strong>%${wPct}</strong>
                  </div>
                </div>
                <div class="unit-body">
                  <div class="progress-track" style="margin:0.45rem 0 0.65rem;"><div class="progress-fill ${barCls}" style="width:${wPct}%"></div></div>
                  ${w.days.map(d => {
                    const checked = !!state.roadmapProgress[d.id];
                    return `
                      <div class="roadmap-day-row ${checked ? "done" : ""}">
                        <label class="roadmap-check-label">
                          <input type="checkbox" class="roadmap-day-cb" data-id="${d.id}" ${checked ? "checked" : ""} />
                          <span class="badge">${d.day}</span>
                        </label>
                        <div class="roadmap-topics">
                          <div><strong>TYT Ana Çalışma:</strong> ${d.ayt}</div>
                          <div class="muted"><strong>TYT Rutin & Sözel:</strong> ${d.tyt}</div>
                        </div>
                        <span class="status-pill ${checked ? "status-green" : "status-blue"}">${d.quota}</span>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </article>
    `;

    container.querySelector("#syncAllRoadmapBtn").addEventListener("click", () => {
      syncAllWeeksToPlan(true);
      renderRoadmap();
      alert("28 haftalık (168 günlük) tüm plan eksiksiz olarak Haftalık Plana aktarıldı!");
    });

    container.querySelector("#roadmapMonthFilter").addEventListener("change", e => {
      roadmapFilter.month = e.target.value;
      renderRoadmap();
    });

    container.querySelector("#roadmapPendingOnly").addEventListener("change", e => {
      roadmapFilter.onlyPending = e.target.checked;
      renderRoadmap();
    });

    container.querySelectorAll(".roadmap-week-header").forEach(hdr => {
      hdr.addEventListener("click", e => {
        if (e.target.closest(".select-week-plan-btn")) return;
        hdr.closest(".unit-card").classList.toggle("collapsed");
      });
    });

    container.querySelectorAll(".roadmap-day-cb").forEach(cb => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.id;
        state.roadmapProgress[id] = cb.checked;
        const planItem = (state.plan || []).find(p => p.roadmapId === id);
        if (planItem) planItem.done = cb.checked;
        saveState();
        renderRoadmap();
      });
    });

    container.querySelectorAll(".select-week-plan-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const weekSel = document.getElementById("planWeekFilter");
        if (weekSel) {
          weekSel.value = btn.dataset.week;
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  window.renderRoadmapView = renderRoadmap;

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab === "plan") renderRoadmap();
    });
  });

  autoSeedOnce();
  renderRoadmap();
})();
