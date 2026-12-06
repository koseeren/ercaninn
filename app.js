const STORAGE_KEY = "maarif_2028_yks_state_v2";

const SAYISAL_SUBJECTS = new Set([
  "Matematik ve Geometri (TYT)",
  "Fizik (TYT)",
  "Kimya (TYT)",
  "Biyoloji (TYT)",
  "AYT Matematik",
  "AYT Fizik",
  "AYT Kimya",
  "AYT Biyoloji"
]);

const DEFAULT_STATE = {
  mode: "student",
  daily: { paragraph: 0, tytMath: 0 },
  customTopics: [],
  progress: {}, // { [topicId]: [bool, bool, bool, bool] }
  plan: [
    { id: 1, day: "Pazartesi", energy: "high", task: "AYT Matematik: Trigonometri 30 Beceri Temelli Soru", done: false },
    { id: 2, day: "Salı", energy: "mid", task: "AYT Kimya: Modern Atom Teorisi MEB Etkinlikleri", done: false },
    { id: 3, day: "Çarşamba", energy: "low", task: "20 Paragraf + 3-7-21 Hata Kumbarası Tekrarı", done: false }
  ],
  exams: [
    { id: 1, date: "2026-12-01", title: "TYT Genel Deneme #1", type: "TYT", net: 78.5, root: "M2" }
  ],
  vault: [
    { id: 1, topic: "AYT Fizik - Bağıl Hareket", root: "M3", d3: true, d7: false, d21: false, graduated: false }
  ],
  schoolExams: [
    { id: 101, name: "11. Sınıf 1. Dönem Yazılı Haftası", date: "2027-01-18" },
    { id: 102, name: "11. Sınıf 2. Dönem 1. Yazılı Haftası", date: "2027-03-29" },
    { id: 103, name: "11. Sınıf 2. Dönem 2. Yazılı Haftası", date: "2027-05-17" }
  ],
  roadmapSeeded: false,
  pomoLogs: [],
  pastAnswers: {}, // { [qId]: "A"|"B"|"C"|"D"|"E" }
  pastMode: "practice", // "practice" | "exam"
  pastExamFinished: false
};

const ROOT_RECIPES = {
  M1: "Soru çözmeyi durdur, MEB ders kitabındaki kavram haritasını oku.",
  M2: "Soruyu 3 adıma böl (Verilenler → İstenen → Ara Köprü İlke).",
  M3: "Grafik eksen birimlerini ve anahtar kelimeleri daire içine al.",
  M4: "O üniteden kronometreli 20 soruluk hız taraması yap."
};

const TEACHER_MAP = {
  "AYT Matematik": "Eyüp B. / Mert Hoca",
  "AYT Fizik": "Özcan Aykın / VIP Fizik",
  "AYT Kimya": "Görkem Şahin / Ferrum",
  "AYT Biyoloji": "Dr. Biyoloji / Senin Biyolojin"
};

let state = loadState();
let dashSayisalOnly = false;
const filters = { search: "", exam: "ALL", grade: "ALL", subject: "ALL", status: "ALL", sayisalOnly: false };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) } : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}

function getAllTopics() {
  return [...(window.MAARIF_CURRICULUM || []), ...(state.customTopics || [])];
}

function getSteps(topicId) {
  return state.progress[topicId] || [false, false, false, false];
}

function getTopicStatus(steps) {
  const count = steps.filter(Boolean).length;
  const pct = count * 25;
  if (pct <= 40) return { key: "red", label: `🔴 %${pct}`, cls: "status-red", barCls: "red", pct };
  if (pct <= 70) return { key: "yellow", label: `🟡 %${pct}`, cls: "status-yellow", barCls: "yellow", pct };
  if (pct < 90) return { key: "green", label: `🟢 %${pct}`, cls: "status-green", barCls: "green", pct };
  return { key: "blue", label: `🔵 %${pct}`, cls: "status-blue", barCls: "blue", pct };
}

function computeSubjectStats(topics) {
  const map = new Map();
  for (const t of topics) {
    const key = `${t.exam}::${t.subject}`;
    if (!map.has(key)) {
      map.set(key, { key, exam: t.exam, subject: t.subject, total: 0, completedTopics: 0, stepsDone: 0, stepsTotal: 0 });
    }
    const entry = map.get(key);
    const steps = getSteps(t.id);
    const doneCount = steps.filter(Boolean).length;
    entry.total += 1;
    entry.stepsDone += doneCount;
    entry.stepsTotal += 4;
    if (doneCount === 4) entry.completedTopics += 1;
  }
  return Array.from(map.values()).map(s => {
    const pct = s.stepsTotal ? Math.round((s.stepsDone / s.stepsTotal) * 100) : 0;
    let barCls = "red";
    if (pct >= 90) barCls = "blue";
    else if (pct >= 71) barCls = "green";
    else if (pct >= 41) barCls = "yellow";
    return { ...s, pct, barCls };
  });
}

// Mod & Sekme Geçişleri
document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.toggle("active", b === btn));
    saveState();
  });
});

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// Günlük TYT Rutinleri
const paraInput = document.getElementById("dailyParagraph");
const mathInput = document.getElementById("dailyTytMath");
paraInput.addEventListener("change", () => { state.daily.paragraph = Number(paraInput.value) || 0; saveState(); });
mathInput.addEventListener("change", () => { state.daily.tytMath = Number(mathInput.value) || 0; saveState(); });
document.getElementById("add20Para").addEventListener("click", () => { state.daily.paragraph += 20; saveState(); });
document.getElementById("add15Math").addEventListener("click", () => { state.daily.tytMath += 15; saveState(); });

// Dashboard Sayısal Filtresi
document.getElementById("dashFilterAll").addEventListener("click", e => {
  dashSayisalOnly = false;
  e.target.classList.add("active");
  document.getElementById("dashFilterSay").classList.remove("active");
  renderSubjectGrids(getAllTopics());
});
document.getElementById("dashFilterSay").addEventListener("click", e => {
  dashSayisalOnly = true;
  e.target.classList.add("active");
  document.getElementById("dashFilterAll").classList.remove("active");
  renderSubjectGrids(getAllTopics());
});

// Özel Konu Ekleme
document.getElementById("toggleAddTopicBtn").addEventListener("click", () => {
  document.getElementById("addTopicForm").classList.toggle("hidden");
});

document.getElementById("addTopicForm").addEventListener("submit", e => {
  e.preventDefault();
  const exam = document.getElementById("topicExam").value;
  const grade = document.getElementById("topicGrade").value;
  const subject = document.getElementById("topicSubject").value.trim();
  const unit = document.getElementById("topicUnit").value.trim();
  const name = document.getElementById("topicName").value.trim();
  if (!subject || !unit || !name) return;
  state.customTopics.push({ id: `custom-${Date.now()}`, exam, grade, subject, unit, name });
  e.target.reset();
  document.getElementById("addTopicForm").classList.add("hidden");
  saveState();
});

// Radar Filtreleri
document.getElementById("filterSearch").addEventListener("input", e => { filters.search = e.target.value.toLowerCase(); renderRadar(); });
document.getElementById("filterExam").addEventListener("change", e => { filters.exam = e.target.value; renderRadar(); });
document.getElementById("filterGrade").addEventListener("change", e => { filters.grade = e.target.value; renderRadar(); });
document.getElementById("filterSubject").addEventListener("change", e => { filters.subject = e.target.value; renderRadar(); });
document.getElementById("filterStatus").addEventListener("change", e => { filters.status = e.target.value; renderRadar(); });
document.getElementById("filterSayisalOnly").addEventListener("change", e => { filters.sayisalOnly = e.target.checked; renderRadar(); });

// Haftalık Plan
document.getElementById("addPlanForm").addEventListener("submit", e => {
  e.preventDefault();
  const day = document.getElementById("planDay").value;
  const energy = document.getElementById("planEnergy").value;
  const task = document.getElementById("planTask").value.trim();
  if (!task) return;
  state.plan.push({ id: Date.now(), day, energy, task, done: false });
  document.getElementById("planTask").value = "";
  saveState();
});

// Deneme Analizi
document.getElementById("addExamForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("examTitle").value.trim();
  const type = document.getElementById("examType").value;
  const net = Number(document.getElementById("examNet").value);
  const root = document.getElementById("examRoot").value;
  const date = new Date().toISOString().slice(0, 10);
  state.exams.unshift({ id: Date.now(), date, title, type, net, root });
  e.target.reset();
  saveState();
});

// Hata Kumbarası
document.getElementById("addVaultForm").addEventListener("submit", e => {
  e.preventDefault();
  const topic = document.getElementById("vaultTopic").value.trim();
  const root = document.getElementById("vaultRoot").value;
  if (!topic) return;
  state.vault.unshift({ id: Date.now(), topic, root, d3: false, d7: false, d21: false, graduated: false });
  document.getElementById("vaultTopic").value = "";
  saveState();
});

// Okul Yazılı Takvimi
document.getElementById("addSchoolExamForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("schoolExamName").value.trim();
  const date = document.getElementById("schoolExamDate").value;
  if (!name || !date) return;
  state.schoolExams.push({ id: Date.now(), name, date });
  e.target.reset();
  saveState();
});

// Pomodoro Zamanlayıcı
let timerWorkMin = 50;
let timerSeconds = 50 * 60;
let timerInterval = null;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

document.querySelectorAll(".proto-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    document.querySelectorAll(".proto-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    timerWorkMin = Number(btn.dataset.work);
    timerSeconds = timerWorkMin * 60;
    document.getElementById("activeProtoLabel").textContent = btn.dataset.name;
    document.getElementById("timerDisplay").textContent = formatTime(timerSeconds);
  });
});

document.getElementById("startTimerBtn").addEventListener("click", () => {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      document.getElementById("timerDisplay").textContent = formatTime(timerSeconds);
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Pomodoro tamamlandı! Mola hijyeni kurallarını uygula ve raporunu gir.");
    }
  }, 1000);
});

document.getElementById("pauseTimerBtn").addEventListener("click", () => { clearInterval(timerInterval); timerInterval = null; });
document.getElementById("resetTimerBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = timerWorkMin * 60;
  document.getElementById("timerDisplay").textContent = formatTime(timerSeconds);
});

document.getElementById("savePomoLog").addEventListener("click", () => {
  const goal = document.getElementById("pomoGoal").value.trim();
  const report = document.getElementById("pomoReport").value.trim();
  if (!goal) return;
  state.pomoLogs.unshift({ id: Date.now(), goal, report, time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) });
  document.getElementById("pomoGoal").value = "";
  document.getElementById("pomoReport").value = "";
  saveState();
});

// Dışa / İçe Aktar
document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `maarif-2028-yedek-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
});

document.getElementById("importInput").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = { ...structuredClone(DEFAULT_STATE), ...JSON.parse(reader.result) };
      saveState();
    } catch {
      alert("Geçersiz JSON dosyası.");
    }
  };
  reader.readAsText(file);
});

function renderSubjectGrids(allTopics) {
  const stats = computeSubjectStats(allTopics);

  // Ders dropdown'ını güncelle
  const subjectSelect = document.getElementById("filterSubject");
  const prevVal = subjectSelect.value;
  subjectSelect.innerHTML = `<option value="ALL">Tüm Dersler (${stats.length})</option>` +
    stats.map(s => `<option value="${s.subject}">${s.subject} (%${s.pct})</option>`).join("");
  subjectSelect.value = stats.some(s => s.subject === prevVal) ? prevVal : "ALL";

  const makeCard = (s, isRadar) => {
    const div = document.createElement("div");
    div.className = `subject-card ${isRadar && filters.subject === s.subject ? "selected" : ""}`;
    div.innerHTML = `
      <div class="subject-card-top">
        <div class="subject-title">${s.subject}</div>
        <span class="badge ${s.exam === "TYT" ? "badge-tyt" : "badge-ayt"}">${s.exam}</span>
      </div>
      <div class="progress-track"><div class="progress-fill ${s.barCls}" style="width:${s.pct}%"></div></div>
      <div class="subject-meta">
        <span>${s.completedTopics} / ${s.total} konu bitti</span>
        <span class="subject-pct">%${s.pct}</span>
      </div>
    `;
    div.addEventListener("click", () => {
      filters.subject = (isRadar && filters.subject === s.subject) ? "ALL" : s.subject;
      document.getElementById("filterSubject").value = filters.subject;
      if (!isRadar) switchTab("radar");
      renderRadar();
      renderSubjectGrids(allTopics);
    });
    return div;
  };

  const dashGrid = document.getElementById("dashboardSubjectGrid");
  dashGrid.innerHTML = "";
  stats.filter(s => !dashSayisalOnly || SAYISAL_SUBJECTS.has(s.subject)).forEach(s => dashGrid.appendChild(makeCard(s, false)));

  const radarGrid = document.getElementById("radarSubjectGrid");
  radarGrid.innerHTML = "";
  stats.filter(s => !filters.sayisalOnly || SAYISAL_SUBJECTS.has(s.subject)).forEach(s => radarGrid.appendChild(makeCard(s, true)));
}

function renderRadar() {
  const allTopics = getAllTopics();
  const filtered = allTopics.filter(t => {
    if (filters.exam !== "ALL" && t.exam !== filters.exam) return false;
    if (filters.grade !== "ALL" && t.grade !== filters.grade) return false;
    if (filters.subject !== "ALL" && t.subject !== filters.subject) return false;
    if (filters.sayisalOnly && !SAYISAL_SUBJECTS.has(t.subject)) return false;
    const st = getTopicStatus(getSteps(t.id));
    if (filters.status !== "ALL" && st.key !== filters.status) return false;
    if (filters.search) {
      const hay = `${t.subject} ${t.unit} ${t.name}`.toLowerCase();
      if (!hay.includes(filters.search)) return false;
    }
    return true;
  });

  const completedCount = filtered.filter(t => getSteps(t.id).every(Boolean)).length;
  document.getElementById("radarSummaryText").textContent =
    `Gösterilen: ${filtered.length} konu • Tamamlanan: ${completedCount} / ${filtered.length}`;

  // Gruplama: Exam + Grade + Subject + Unit
  const groups = new Map();
  for (const t of filtered) {
    const gKey = `${t.exam} | ${t.grade} | ${t.subject} | ${t.unit}`;
    if (!groups.has(gKey)) groups.set(gKey, { exam: t.exam, grade: t.grade, subject: t.subject, unit: t.unit, items: [] });
    groups.get(gKey).items.push(t);
  }

  const container = document.getElementById("radarGroupsContainer");
  container.innerHTML = "";

  if (!groups.size) {
    container.innerHTML = `<div class="card"><p class="muted">Seçilen filtrelere uygun konu bulunamadı.</p></div>`;
    return;
  }

  for (const g of groups.values()) {
    const doneInGroup = g.items.filter(i => getSteps(i.id).every(Boolean)).length;
    const stepsDone = g.items.reduce((acc, i) => acc + getSteps(i.id).filter(Boolean).length, 0);
    const groupPct = Math.round((stepsDone / (g.items.length * 4)) * 100);

    const card = document.createElement("div");
    card.className = "unit-card";
    card.innerHTML = `
      <div class="unit-header">
        <div class="unit-title-wrap">
          <span class="badge ${g.exam === "TYT" ? "badge-tyt" : "badge-ayt"}">${g.exam} • ${g.grade}</span>
          <span class="unit-title">${g.subject} — ${g.unit}</span>
        </div>
        <div class="unit-stats">
          <span>${doneInGroup}/${g.items.length} tamamlandı</span>
          <strong>%${groupPct}</strong>
        </div>
      </div>
      <div class="unit-body"></div>
    `;

    card.querySelector(".unit-header").addEventListener("click", () => card.classList.toggle("collapsed"));

    const body = card.querySelector(".unit-body");
    for (const t of g.items) {
      const steps = getSteps(t.id);
      const st = getTopicStatus(steps);
      const allDone = steps.every(Boolean);

      const row = document.createElement("div");
      row.className = "topic-row";
      row.innerHTML = `
        <button class="quick-done-btn ${allDone ? "checked" : ""}" title="Tüm aşamaları tamamla / geri al">${allDone ? "✓" : ""}</button>
        <div class="topic-name ${allDone ? "done" : ""}">${t.name}</div>
        <div class="stage-checks">
          <label class="stage-pill"><input type="checkbox" data-step="0" ${steps[0] ? "checked" : ""}/> MEB</label>
          <label class="stage-pill"><input type="checkbox" data-step="1" ${steps[1] ? "checked" : ""}/> Kavrama</label>
          <label class="stage-pill"><input type="checkbox" data-step="2" ${steps[2] ? "checked" : ""}/> Beceri</label>
          <label class="stage-pill"><input type="checkbox" data-step="3" ${steps[3] ? "checked" : ""}/> Çıkmış</label>
        </div>
        <span class="status-pill ${st.cls}">${st.label}</span>
      `;

      row.querySelector(".quick-done-btn").addEventListener("click", () => {
        const nextVal = !allDone;
        state.progress[t.id] = [nextVal, nextVal, nextVal, nextVal];
        saveState();
      });

      row.querySelectorAll("input[type='checkbox']").forEach(cb => {
        cb.addEventListener("change", () => {
          const cur = [...getSteps(t.id)];
          cur[Number(cb.dataset.step)] = cb.checked;
          state.progress[t.id] = cur;
          saveState();
        });
      });

      body.appendChild(row);
    }
    container.appendChild(card);
  }
}

function renderAll() {
  const allTopics = getAllTopics();
  paraInput.value = state.daily.paragraph;
  mathInput.value = state.daily.tytMath;

  // 11. Sınıf AYT Sayısal (Ana Motor)
  const ayt11Say = allTopics.filter(t => t.exam === "AYT" && t.grade === "11. Sınıf" && SAYISAL_SUBJECTS.has(t.subject));
  const totalSteps = ayt11Say.length * 4 || 1;
  const doneSteps = ayt11Say.reduce((acc, t) => acc + getSteps(t.id).filter(Boolean).length, 0);
  const mainPct = Math.round((doneSteps / totalSteps) * 100);
  const auxPct = Math.min(100, Math.round(((Math.min(state.daily.paragraph, 20) / 20) * 50) + ((Math.min(state.daily.tytMath, 15) / 15) * 50)));

  document.getElementById("mainMotorPct").textContent = `%${mainPct}`;
  document.getElementById("mainMotorBar").style.width = `${mainPct}%`;
  document.getElementById("auxMotorPct").textContent = `%${auxPct}`;
  document.getElementById("auxMotorBar").style.width = `${auxPct}%`;

  const totalCompleted = allTopics.filter(t => getSteps(t.id).every(Boolean)).length;
  const overallPct = Math.round((allTopics.reduce((a, t) => a + getSteps(t.id).filter(Boolean).length, 0) / (allTopics.length * 4 || 1)) * 100);
  const activeVault = state.vault.filter(v => !v.graduated).length;
  const lastExam = state.exams[0] ? `${state.exams[0].net} Net` : "-";

  document.getElementById("kpiCards").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Genel Müfredat</div><div class="kpi-value">%${overallPct}</div></div>
    <div class="kpi-card"><div class="kpi-label">Biten Konular (🔵)</div><div class="kpi-value">${totalCompleted} / ${allTopics.length}</div></div>
    <div class="kpi-card"><div class="kpi-label">Hata Kumbarası</div><div class="kpi-value">${activeVault} Aktif</div></div>
    <div class="kpi-card"><div class="kpi-label">Son Deneme</div><div class="kpi-value">${lastExam}</div></div>
  `;

  // Yazılı Alarmı (4 gün kala)
  const today = new Date();
  const urgentExams = state.schoolExams.filter(se => {
    const diffDays = Math.ceil((new Date(se.date) - today) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 4;
  });
  const banner = document.getElementById("examAlertBanner");
  if (urgentExams.length) {
    banner.classList.remove("hidden");
    banner.textContent = `⚠️ YAZILI & OBP KORUMA MODU AKTİF: ${urgentExams.map(u => `${u.name} (${u.date})`).join(", ")} — YKS temposunu yazılı simülasyonuna çevir!`;
  } else {
    banner.classList.add("hidden");
  }

  renderSubjectGrids(allTopics);
  renderRadar();

  // Haftalık Plan (28 Hafta Senkronlu)
  const weekSel = document.getElementById("planWeekFilter");
  if (weekSel && window.ROADMAP_28W && weekSel.options.length <= 2) {
    const curVal = weekSel.value || "1";
    weekSel.innerHTML = `<option value="ALL">Tüm 28 Hafta (${state.plan.length} Görev)</option>` +
      window.ROADMAP_28W.map(w => `<option value="${w.week}">${w.title}</option>`).join("") +
      `<option value="CUSTOM">Özel Eklenenler</option>`;
    weekSel.value = curVal;
    if (!weekSel.dataset.bound) {
      weekSel.dataset.bound = "1";
      weekSel.addEventListener("change", () => renderAll());
    }
  }
  const activeWeekFilter = weekSel ? weekSel.value : "1";
  const energyIcons = { high: "⚡", mid: "🔋", low: "🪫" };
  const planList = document.getElementById("weeklyPlanList");
  planList.innerHTML = "";
  const visiblePlan = state.plan.filter(p => {
    if (activeWeekFilter === "ALL") return true;
    if (activeWeekFilter === "CUSTOM") return !p.week;
    return String(p.week || "") === activeWeekFilter;
  });
  visiblePlan.forEach(p => {
    const div = document.createElement("div");
    div.className = "plan-item";
    div.innerHTML = `
      <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;">
        <input type="checkbox" ${p.done ? "checked" : ""} />
        <span><strong>${p.day}</strong> ${energyIcons[p.energy]} ${p.done ? `<s>${p.task}</s>` : p.task}</span>
      </label>
      <button class="btn btn-sm">Sil</button>
    `;
    div.querySelector("input").addEventListener("change", e => {
      p.done = e.target.checked;
      if (p.roadmapId) {
        if (!state.roadmapProgress) state.roadmapProgress = {};
        state.roadmapProgress[p.roadmapId] = p.done;
      }
      saveState();
      if (typeof window.renderRoadmapView === "function") window.renderRoadmapView();
    });
    div.querySelector("button").addEventListener("click", () => { state.plan = state.plan.filter(x => x.id !== p.id); saveState(); });
    planList.appendChild(div);
  });

  // YouTube Kütüphanesi (11. Sınıf Sayısal zayıf konulara göre)
  const ytList = document.getElementById("youtubeList");
  ytList.innerHTML = "";
  const weak11 = ayt11Say.filter(t => getTopicStatus(getSteps(t.id)).pct < 75).slice(0, 5);
  (weak11.length ? weak11 : ayt11Say.slice(0, 4)).forEach(t => {
    const teacher = TEACHER_MAP[t.subject] || "ÖSYM Maarif";
    const query = encodeURIComponent(`${teacher.split("/")[0].trim()} ${t.name} AYT`);
    const url = `https://www.youtube.com/results?search_query=${query}`;
    const div = document.createElement("div");
    div.className = "yt-item";
    div.innerHTML = `
      <div>
        <strong>${t.subject} – ${t.name}</strong>
        <div class="muted">Önerilen: ${teacher} • Not: Video sonrası 20 beceri temelli soru</div>
      </div>
      <a href="${url}" target="_blank" rel="noopener noreferrer">YouTube'da Aç →</a>
    `;
    ytList.appendChild(div);
  });

  // Deneme Tablosu
  document.getElementById("examTableBody").innerHTML = state.exams.map(ex => `
    <tr>
      <td>${ex.date}</td>
      <td><strong>${ex.title}</strong></td>
      <td>${ex.type}</td>
      <td>${ex.net}</td>
      <td><span class="badge">[${ex.root}]</span></td>
      <td class="muted">${ROOT_RECIPES[ex.root]}</td>
    </tr>
  `).join("");

  // Hata Kumbarası
  const vaultList = document.getElementById("vaultList");
  vaultList.innerHTML = "";
  state.vault.forEach(v => {
    const div = document.createElement("div");
    div.className = "vault-item";
    div.innerHTML = `
      <div>
        <strong>${v.topic}</strong> <span class="badge">[${v.root}]</span>
        ${v.graduated ? '<span class="status-pill status-green">Mezun</span>' : ""}
        <div class="muted" style="margin-top:0.3rem;">
          <label><input type="checkbox" data-k="d3" ${v.d3 ? "checked" : ""}/> 3. Gün</label>
          <label style="margin-left:0.5rem;"><input type="checkbox" data-k="d7" ${v.d7 ? "checked" : ""}/> 7. Gün</label>
          <label style="margin-left:0.5rem;"><input type="checkbox" data-k="d21" ${v.d21 ? "checked" : ""}/> 21. Gün</label>
        </div>
      </div>
      <button class="btn btn-sm">${v.graduated ? "Geri Al" : "Mezun Et"}</button>
    `;
    div.querySelectorAll("input").forEach(cb => {
      cb.addEventListener("change", () => { v[cb.dataset.k] = cb.checked; saveState(); });
    });
    div.querySelector("button").addEventListener("click", () => { v.graduated = !v.graduated; saveState(); });
    vaultList.appendChild(div);
  });

  // Okul Yazılı Listesi
  const schoolList = document.getElementById("schoolExamList");
  schoolList.innerHTML = state.schoolExams.length
    ? state.schoolExams.map(se => `<div class="vault-item"><span><strong>${se.name}</strong></span><span class="badge">${se.date}</span></div>`).join("")
    : `<p class="muted">Henüz yazılı tarihi eklenmedi.</p>`;

  // Pomodoro Kayıtları
  document.getElementById("pomoLogs").innerHTML = state.pomoLogs.slice(0, 4).map(l => `
    <div class="vault-item"><div><strong>${l.time}</strong> – ${l.goal}<div class="muted">${l.report || "Rapor girilmedi"}</div></div></div>
  `).join("");

  // Pazar Check-Up & Sıradaki Hamle
  const dominantRoot = state.exams[0]?.root || "M2";
  document.getElementById("sundayCheckup").innerHTML = `
    <li>🔵 <strong>Genel İlerleme:</strong> ${totalCompleted} / ${allTopics.length} konu (%${overallPct})</li>
    <li>📦 <strong>Kumbara Durumu:</strong> ${activeVault} aktif, ${state.vault.filter(v => v.graduated).length} mezun</li>
    <li>🧭 <strong>Baskın Kök Neden:</strong> [${dominantRoot}] — ${ROOT_RECIPES[dominantRoot]}</li>
    <li>📅 <strong>Yaklaşan Yazılılar:</strong> ${state.schoolExams.length} kayıtlı sınav</li>
  `;

  const firstRed11 = ayt11Say.find(t => getTopicStatus(getSteps(t.id)).pct <= 40);
  document.getElementById("nextMoveText").textContent = firstRed11
    ? `${firstRed11.subject} – ${firstRed11.name} konusunu Kırmızıdan çıkarmak için 1 Pomodoro (50/10) başlat.`
    : "Günlük 20 Paragraf + 15 TYT Matematik rutinini tamamla.";

  renderPastExams();
}

// ==================== ÇIKMIŞ SORULAR MODÜLÜ (TYT 961 SORU: MEBİ 836 + PARAF 125) ====================
const pastFilters = { source: "MEBİ", year: "ALL", area: "ALL", subject: "ALL", maarif: "ALL", solve: "ALL", page: 1 };
const PAST_PAGE_SIZE = 25;

const MAARIF_LABELS = {
  uyumlu: { text: "✅ Maarif Uyumlu", cls: "status-green" },
  donusturulmus: { text: "⚠️ Dönüştürülmüş", cls: "status-yellow" },
  elendi: { text: "🚫 Müfredat Dışı", cls: "status-red" }
};

function getAllPastQuestions() {
  const meb = (window.MEB_TYT_QUESTIONS || []).map(q => ({ ...q, source: q.source || "MEBİ" }));
  const paraf = (window.PARAF_TYT_EXAM || []).map(q => ({ ...q, source: q.source || "Paraf" }));
  return [...meb, ...paraf];
}

document.getElementById("pastSourceFilter").addEventListener("change", e => {
  pastFilters.source = e.target.value;
  pastFilters.subject = "ALL";
  pastFilters.page = 1;
  renderPastExams();
});

document.getElementById("pastYearFilter").addEventListener("change", e => {
  pastFilters.year = e.target.value;
  pastFilters.page = 1;
  renderPastExams();
});

document.querySelectorAll(".area-filter").forEach(btn => {
  btn.addEventListener("click", () => {
    pastFilters.area = btn.dataset.area;
    pastFilters.subject = "ALL";
    pastFilters.page = 1;
    document.querySelectorAll(".area-filter").forEach(b => b.classList.toggle("active", b === btn));
    renderPastExams();
  });
});

document.getElementById("pastSubjectFilter").addEventListener("change", e => {
  pastFilters.subject = e.target.value;
  pastFilters.page = 1;
  renderPastExams();
});
document.getElementById("pastMaarifFilter").addEventListener("change", e => {
  pastFilters.maarif = e.target.value;
  pastFilters.page = 1;
  renderPastExams();
});
document.getElementById("pastSolveFilter").addEventListener("change", e => {
  pastFilters.solve = e.target.value;
  pastFilters.page = 1;
  renderPastExams();
});

document.getElementById("pastModePractice").addEventListener("click", () => {
  state.pastMode = "practice";
  state.pastExamFinished = false;
  saveState();
});
document.getElementById("pastModeExam").addEventListener("click", () => {
  state.pastMode = "exam";
  state.pastExamFinished = false;
  saveState();
});
document.getElementById("pastFinishExamBtn").addEventListener("click", () => {
  state.pastExamFinished = true;
  saveState();
});
document.getElementById("pastResetBtn").addEventListener("click", () => {
  if (!confirm("Tüm çıkmış soru cevapların sıfırlansın mı?")) return;
  state.pastAnswers = {};
  state.pastExamFinished = false;
  saveState();
});

function calcStats(questions) {
  let correct = 0, wrong = 0, blank = 0;
  for (const q of questions) {
    const given = state.pastAnswers[q.id];
    if (!given) blank++;
    else if (given === q.ans) correct++;
    else wrong++;
  }
  const solved = correct + wrong;
  const net = +(correct - wrong / 4).toFixed(2);
  const accPct = solved ? Math.round((correct / solved) * 100) : 0;
  const compPct = questions.length ? Math.round((solved / questions.length) * 100) : 0;
  return { total: questions.length, solved, correct, wrong, blank, net, accPct, compPct };
}

function renderPagination(el, totalItems, totalPages) {
  if (totalItems <= PAST_PAGE_SIZE) {
    el.innerHTML = `<span class="muted">Toplam ${totalItems} soru gösteriliyor</span>`;
    return;
  }
  el.innerHTML = `
    <span class="muted">Sayfa <strong>${pastFilters.page} / ${totalPages}</strong> (Toplam ${totalItems} soru)</span>
    <div class="inline-form">
      <button class="btn btn-sm prev-page-btn" ${pastFilters.page <= 1 ? "disabled" : ""}>← Önceki</button>
      <button class="btn btn-sm next-page-btn" ${pastFilters.page >= totalPages ? "disabled" : ""}>Sonraki →</button>
    </div>
  `;
  const prevBtn = el.querySelector(".prev-page-btn");
  const nextBtn = el.querySelector(".next-page-btn");
  if (prevBtn) prevBtn.addEventListener("click", () => {
    if (pastFilters.page > 1) { pastFilters.page--; renderPastExams(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  if (nextBtn) nextBtn.addEventListener("click", () => {
    if (pastFilters.page < totalPages) { pastFilters.page++; renderPastExams(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
}

function renderPastExams() {
  const rawAll = getAllPastQuestions();
  if (!rawAll.length) return;

  const scopedBase = rawAll.filter(q => {
    if (pastFilters.source !== "ALL" && q.source !== pastFilters.source) return false;
    if (pastFilters.year !== "ALL" && String(q.year || "") !== pastFilters.year) return false;
    return true;
  });

  const isPractice = state.pastMode === "practice";
  const showResults = isPractice || state.pastExamFinished;

  document.getElementById("pastModePractice").classList.toggle("active", isPractice);
  document.getElementById("pastModeExam").classList.toggle("active", !isPractice);
  document.getElementById("pastFinishExamBtn").classList.toggle("hidden", isPractice || state.pastExamFinished);

  const sayList = scopedBase.filter(q => q.area === "Sayısal");
  const sozList = scopedBase.filter(q => q.area === "Sözel");

  document.querySelectorAll(".area-filter").forEach(btn => {
    const a = btn.dataset.area;
    if (a === "ALL") btn.textContent = `Tümü (${scopedBase.length})`;
    else if (a === "Sayısal") btn.textContent = `Sayısal (${sayList.length})`;
    else if (a === "Sözel") btn.textContent = `Sözel (${sozList.length})`;
  });

  const areaScoped = pastFilters.area === "ALL" ? scopedBase : scopedBase.filter(q => q.area === pastFilters.area);
  const subjects = [...new Set(areaScoped.map(q => q.subject))];
  const subjSelect = document.getElementById("pastSubjectFilter");
  subjSelect.innerHTML = `<option value="ALL">Tüm Dersler (${areaScoped.length})</option>` +
    subjects.map(s => `<option value="${s}">${s}</option>`).join("");
  subjSelect.value = subjects.includes(pastFilters.subject) ? pastFilters.subject : "ALL";

  const totalStats = calcStats(scopedBase);
  const sayStats = calcStats(sayList);
  const sozStats = calcStats(sozList);

  document.getElementById("pastExamKpis").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Çözülen Soru</div><div class="kpi-value">${totalStats.solved} / ${totalStats.total}</div></div>
    <div class="kpi-card"><div class="kpi-label">Toplam Net</div><div class="kpi-value">${showResults ? totalStats.net : "—"}</div></div>
    <div class="kpi-card"><div class="kpi-label">Sayısal Net (${sayList.length})</div><div class="kpi-value">${showResults ? sayStats.net : "—"}</div></div>
    <div class="kpi-card"><div class="kpi-label">Sözel Net (${sozList.length})</div><div class="kpi-value">${showResults ? sozStats.net : "—"}</div></div>
  `;

  document.getElementById("areaBreakdown").innerHTML = [
    { name: "Sayısal (Mat + Fen)", st: sayStats, cls: "blue" },
    { name: "Sözel (Türkçe + Sosyal)", st: sozStats, cls: "green" }
  ].map(a => `
    <div class="area-box">
      <div class="area-box-top">
        <span>${a.name}</span>
        <span>${showResults ? `%${a.st.accPct} Doğruluk` : `%${a.st.compPct} Çözüldü`}</span>
      </div>
      <div class="progress-track"><div class="progress-fill ${a.cls}" style="width:${showResults ? a.st.accPct : a.st.compPct}%"></div></div>
      <div class="area-box-stats" style="margin-top:0.45rem;">
        <span>Çözülen: <strong>${a.st.solved}/${a.st.total}</strong></span>
        ${showResults ? `<span>D: <strong>${a.st.correct}</strong></span><span>Y: <strong>${a.st.wrong}</strong></span><span>Net: <strong>${a.st.net}</strong></span>` : ""}
      </div>
    </div>
  `).join("");

  const allSubjects = [...new Set(scopedBase.map(q => q.subject))];
  document.getElementById("pastSubjectStats").innerHTML = allSubjects.map(subj => {
    const qs = scopedBase.filter(q => q.subject === subj);
    const st = calcStats(qs);
    const pct = showResults && st.solved ? st.accPct : st.compPct;
    const barCls = pct >= 75 ? "green" : pct >= 45 ? "yellow" : "red";
    return `
      <div class="subject-card" onclick="document.getElementById('pastSubjectFilter').value='${subj}';pastFilters.subject='${subj}';pastFilters.page=1;renderPastExams();">
        <div class="subject-card-top">
          <div class="subject-title">${subj}</div>
          <span class="badge ${qs[0].area === "Sayısal" ? "badge-ayt" : "badge-tyt"}">${qs[0].area}</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${barCls}" style="width:${pct}%"></div></div>
        <div class="subject-meta">
          <span>${showResults ? `${st.correct}D ${st.wrong}Y (${st.net} Net)` : `${st.solved}/${st.total} çözüldü`}</span>
          <span class="subject-pct">%${pct}</span>
        </div>
      </div>
    `;
  }).join("");

  const topicMap = new Map();
  for (const q of scopedBase) {
    const given = state.pastAnswers[q.id];
    if (!given) continue;
    const key = `${q.subject} — ${q.topic}`;
    if (!topicMap.has(key)) topicMap.set(key, { key, total: 0, correct: 0 });
    const entry = topicMap.get(key);
    entry.total += 1;
    if (given === q.ans) entry.correct += 1;
  }
  const topicListEl = document.getElementById("pastTopicControl");
  if (!topicMap.size || !showResults) {
    topicListEl.innerHTML = `<p class="muted">${!showResults ? "Deneme bitirildiğinde konu bazlı analiz görünecek." : "Henüz soru çözülmedi. Soruları çözdükçe konu başarı oranların burada görünecek."}</p>`;
  } else {
    const sortedTopics = Array.from(topicMap.values()).sort((a, b) => (a.correct / a.total) - (b.correct / b.total));
    topicListEl.innerHTML = sortedTopics.map(t => {
      const pct = Math.round((t.correct / t.total) * 100);
      const cls = pct >= 75 ? "status-green" : pct >= 50 ? "status-yellow" : "status-red";
      return `<div class="topic-control-item"><span>${t.key} (${t.correct}/${t.total})</span><span class="status-pill ${cls}">%${pct}</span></div>`;
    }).join("");
  }

  const visibleQ = areaScoped.filter(q => {
    if (pastFilters.subject !== "ALL" && q.subject !== pastFilters.subject) return false;
    if (pastFilters.maarif !== "ALL" && q.maarif !== pastFilters.maarif) return false;
    const given = state.pastAnswers[q.id];
    if (pastFilters.solve === "unsolved" && given) return false;
    if (pastFilters.solve === "correct" && (!given || given !== q.ans)) return false;
    if (pastFilters.solve === "wrong" && (!given || given === q.ans)) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(visibleQ.length / PAST_PAGE_SIZE));
  if (pastFilters.page > totalPages) pastFilters.page = totalPages;
  const startIdx = (pastFilters.page - 1) * PAST_PAGE_SIZE;
  const pagedQ = visibleQ.slice(startIdx, startIdx + PAST_PAGE_SIZE);

  renderPagination(document.getElementById("pastPaginationTop"), visibleQ.length, totalPages);
  renderPagination(document.getElementById("pastPaginationBottom"), visibleQ.length, totalPages);

  const qContainer = document.getElementById("pastQuestionsContainer");
  qContainer.innerHTML = "";
  const letters = ["A", "B", "C", "D", "E"];

  pagedQ.forEach(q => {
    const given = state.pastAnswers[q.id];
    const isCorrect = given && given === q.ans;
    const isWrong = given && given !== q.ans;
    const mInfo = MAARIF_LABELS[q.maarif] || MAARIF_LABELS.uyumlu;

    const card = document.createElement("article");
    card.className = `q-card ${showResults && isCorrect ? "is-correct" : ""} ${showResults && isWrong ? "is-wrong" : ""}`;
    card.innerHTML = `
      <div class="q-header">
        <div class="q-badges">
          <span class="badge ${q.area === "Sayısal" ? "badge-ayt" : "badge-tyt"}">${q.area} • ${q.subject} #${q.no}</span>
          <span class="badge">${q.source}${q.year ? ` ${q.year}` : ""}</span>
          <span class="status-pill ${mInfo.cls}">${mInfo.text}</span>
          <span class="badge">Konu: ${q.topic}</span>
        </div>
        <span class="muted">PDF Sayfa ${q.page}</span>
      </div>
      <p class="q-text">${q.q}</p>
      <div class="q-options">
        ${q.opts.map((optText, i) => {
          const L = letters[i];
          let cls = "";
          if (showResults && given) {
            if (L === q.ans) cls = "correct";
            else if (L === given) cls = "wrong";
          } else if (given === L) {
            cls = "selected";
          }
          return `<button class="opt-btn ${cls}" data-letter="${L}"><span class="opt-letter">${L}</span><span>${optText}</span></button>`;
        }).join("")}
      </div>
      ${showResults && given ? `
        <div class="q-footer">
          <span>${isCorrect ? "✅ Doğru Cevap!" : `❌ Yanlış (Doğru Cevap: <strong>${q.ans}</strong>)`}</span>
          ${isWrong ? `
            <div class="inline-form">
              <select class="root-select">
                <option value="M1">[M1] Kavram</option>
                <option value="M2">[M2] Kurgu</option>
                <option value="M3">[M3] Bağlam</option>
                <option value="M4">[M4] Hız</option>
              </select>
              <button class="btn btn-sm add-vault-btn">Hata Kumbarasına At</button>
            </div>
          ` : ""}
        </div>
      ` : ""}
    `;

    card.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.pastAnswers[q.id] = btn.dataset.letter;
        saveState();
      });
    });

    const vaultBtn = card.querySelector(".add-vault-btn");
    if (vaultBtn) {
      vaultBtn.addEventListener("click", () => {
        const root = card.querySelector(".root-select").value;
        state.vault.unshift({
          id: Date.now(),
          topic: `${q.subject} #${q.no} (${q.topic})`,
          root,
          d3: false,
          d7: false,
          d21: false,
          graduated: false
        });
        vaultBtn.textContent = "Eklendi ✓";
        vaultBtn.disabled = true;
        saveState();
      });
    }

    qContainer.appendChild(card);
  });
}

renderAll();
