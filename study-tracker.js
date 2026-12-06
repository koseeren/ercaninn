// ==================== GÜNLÜK SORU ÇÖZÜM & ÇALIŞMA SÜRESİ TAKİP MODÜLÜ ====================
(function () {
  const TRACKER_SUBJECTS = [
    { name: "TYT Türkçe", area: "Sözel" },
    { name: "TYT Matematik & Geometri", area: "Sayısal" },
    { name: "TYT Fizik", area: "Sayısal" },
    { name: "TYT Kimya", area: "Sayısal" },
    { name: "TYT Biyoloji", area: "Sayısal" },
    { name: "TYT Sosyal", area: "Sözel" },
    { name: "AYT Matematik", area: "Sayısal" },
    { name: "AYT Fizik", area: "Sayısal" },
    { name: "AYT Kimya", area: "Sayısal" },
    { name: "AYT Biyoloji", area: "Sayısal" }
  ];

  let logFilterSubject = "ALL";

  function ensureStudyLogs() {
    if (!state.studyLogs) state.studyLogs = [];
  }

  function formatDuration(mins) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h} sa ${m} dk` : `${m} dk`;
  }

  function renderStudyTracker() {
    const container = document.getElementById("studyTrackerSection");
    if (!container) return;
    ensureStudyLogs();

    const todayStr = new Date().toISOString().slice(0, 10);
    const weekAgo = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);

    const logs = state.studyLogs;
    const todayLogs = logs.filter(l => l.date === todayStr);
    const weekLogs = logs.filter(l => l.date >= weekAgo);

    const sumQ = arr => arr.reduce((a, b) => a + (Number(b.questions) || 0), 0);
    const sumM = arr => arr.reduce((a, b) => a + (Number(b.minutes) || 0), 0);

    const todayQ = sumQ(todayLogs), todayM = sumM(todayLogs);
    const weekQ = sumQ(weekLogs), weekM = sumM(weekLogs);
    const totalQ = sumQ(logs), totalM = sumM(logs);

    // Ders bazlı toplamlar
    const bySubj = new Map();
    for (const s of TRACKER_SUBJECTS) {
      bySubj.set(s.name, { name: s.name, area: s.area, questions: 0, minutes: 0 });
    }
    for (const l of logs) {
      if (!bySubj.has(l.subject)) {
        bySubj.set(l.subject, { name: l.subject, area: "Sayısal", questions: 0, minutes: 0 });
      }
      const entry = bySubj.get(l.subject);
      entry.questions += Number(l.questions) || 0;
      entry.minutes += Number(l.minutes) || 0;
    }

    const activeSubjects = Array.from(bySubj.values()).filter(s => s.questions > 0 || s.minutes > 0);
    const maxQ = Math.max(1, ...activeSubjects.map(s => s.questions));

    const visibleLogs = logs.filter(l => logFilterSubject === "ALL" || l.subject === logFilterSubject);

    container.innerHTML = `
      <article class="card">
        <div class="card-header">
          <div>
            <h2>Günlük Soru & Çalışma Süresi Takibi</h2>
            <p class="muted">Her ders adına günlük çözdüğün soru sayısını ve çalışma süreni (dk) kaydet.</p>
          </div>
          <div class="inline-form">
            <span class="badge badge-tyt">Bugün: ${todayQ} Soru • ${formatDuration(todayM)}</span>
            <span class="badge badge-ayt">7 Gün: ${weekQ} Soru • ${formatDuration(weekM)}</span>
            <span class="badge">Toplam: ${totalQ} Soru • ${formatDuration(totalM)}</span>
          </div>
        </div>

        <form id="studyLogForm" class="filter-bar" style="margin-bottom:1rem;">
          <input type="date" id="logDate" value="${todayStr}" required />
          <select id="logSubject" required style="flex:1 1 190px;">
            ${TRACKER_SUBJECTS.map(s => `<option value="${s.name}">${s.name}</option>`).join("")}
          </select>
          <div class="inline-form" style="align-items:center;">
            <input type="number" id="logQuestions" min="0" max="500" placeholder="Soru" required style="width:88px;" />
            <button type="button" class="btn btn-sm quick-q-btn" data-q="10">+10</button>
            <button type="button" class="btn btn-sm quick-q-btn" data-q="20">+20</button>
            <button type="button" class="btn btn-sm quick-q-btn" data-q="30">+30</button>
          </div>
          <div class="inline-form" style="align-items:center;">
            <input type="number" id="logMinutes" min="1" max="600" placeholder="Süre (dk)" required style="width:98px;" />
            <button type="button" class="btn btn-sm quick-m-btn" data-m="25">25dk</button>
            <button type="button" class="btn btn-sm quick-m-btn" data-m="45">45dk</button>
            <button type="button" class="btn btn-sm quick-m-btn" data-m="60">60dk</button>
          </div>
          <input type="text" id="logNote" placeholder="Konu / Not (opsiyonel)" style="flex:1 1 160px;" />
          <button type="submit" class="btn btn-primary">Kaydet</button>
        </form>

        <div class="grid-2">
          <div>
            <h3>Ders Bazlı Soru & Süre Dağılımı</h3>
            ${activeSubjects.length ? `
              <div class="subject-progress-grid compact" style="margin-top:0.5rem;">
                ${activeSubjects.sort((a, b) => b.questions - a.questions).map(s => {
                  const pct = Math.round((s.questions / maxQ) * 100);
                  const share = totalQ ? Math.round((s.questions / totalQ) * 100) : 0;
                  return `
                    <div class="subject-card">
                      <div class="subject-card-top">
                        <div class="subject-title">${s.name}</div>
                        <span class="badge ${s.area === "Sayısal" ? "badge-ayt" : "badge-tyt"}">%${share} pay</span>
                      </div>
                      <div class="progress-track"><div class="progress-fill ${s.area === "Sayısal" ? "blue" : "green"}" style="width:${pct}%"></div></div>
                      <div class="subject-meta">
                        <span><strong>${s.questions}</strong> soru</span>
                        <span><strong>${formatDuration(s.minutes)}</strong></span>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            ` : `<p class="muted" style="margin-top:0.5rem;">Henüz çalışma kaydı girilmedi. Yukarıdan ders seçip ilk kaydını ekle.</p>`}
          </div>

          <div>
            <div class="card-header" style="margin-bottom:0.5rem;">
              <h3 style="margin:0;">Kaydedilen Çalışma Geçmişi (${visibleLogs.length})</h3>
              <select id="logFilterSelect">
                <option value="ALL">Tüm Dersler</option>
                ${TRACKER_SUBJECTS.map(s => `<option value="${s.name}" ${logFilterSubject === s.name ? "selected" : ""}>${s.name}</option>`).join("")}
              </select>
            </div>
            <div class="topic-control-list" style="max-height:280px;">
              ${visibleLogs.length ? visibleLogs.map(l => `
                <div class="topic-control-item">
                  <div>
                    <strong>${l.subject}</strong> <span class="muted">(${l.date})</span>
                    ${l.note ? `<div class="muted">${l.note}</div>` : ""}
                  </div>
                  <div class="inline-form" style="align-items:center;">
                    <span class="badge">${l.questions} soru • ${l.minutes} dk</span>
                    <button type="button" class="btn btn-sm del-log-btn" data-id="${l.id}">Sil</button>
                  </div>
                </div>
              `).join("") : `<p class="muted">Bu filtrede kayıt bulunmuyor.</p>`}
            </div>
          </div>
        </div>
      </article>
    `;

    const qInp = container.querySelector("#logQuestions");
    const mInp = container.querySelector("#logMinutes");

    container.querySelectorAll(".quick-q-btn").forEach(b => {
      b.addEventListener("click", () => { qInp.value = (Number(qInp.value) || 0) + Number(b.dataset.q); });
    });
    container.querySelectorAll(".quick-m-btn").forEach(b => {
      b.addEventListener("click", () => { mInp.value = Number(b.dataset.m); });
    });

    container.querySelector("#logFilterSelect").addEventListener("change", e => {
      logFilterSubject = e.target.value;
      renderStudyTracker();
    });

    container.querySelector("#studyLogForm").addEventListener("submit", e => {
      e.preventDefault();
      const date = container.querySelector("#logDate").value;
      const subject = container.querySelector("#logSubject").value;
      const questions = Number(qInp.value) || 0;
      const minutes = Number(mInp.value) || 0;
      const note = container.querySelector("#logNote").value.trim();
      if (!subject || (questions <= 0 && minutes <= 0)) return;

      state.studyLogs.unshift({ id: Date.now(), date, subject, questions, minutes, note });

      // Günlük TYT rutin sayaçlarını da otomatik besle
      if (date === todayStr) {
        if (subject === "TYT Türkçe") state.daily.paragraph = (Number(state.daily.paragraph) || 0) + questions;
        if (subject === "TYT Matematik & Geometri") state.daily.tytMath = (Number(state.daily.tytMath) || 0) + questions;
      }

      saveState();
      renderStudyTracker();
    });

    container.querySelectorAll(".del-log-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        state.studyLogs = state.studyLogs.filter(x => x.id !== id);
        saveState();
        renderStudyTracker();
      });
    });
  }

  window.renderStudyTracker = renderStudyTracker;
  renderStudyTracker();
})();
