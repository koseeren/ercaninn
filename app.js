const STORAGE_KEY = "maarif_2028_yks_state_v1";

const DEFAULT_STATE = {
  mode: "student",
  daily: { paragraph: 0, tytMath: 0 },
  topics: [
    { id: 1, subject: "AYT Matematik", name: "Trigonometri", steps: [true, true, false, false] },
    { id: 2, subject: "AYT Fizik", name: "Vektörler & Bağıl Hareket", steps: [true, true, true, false] },
    { id: 3, subject: "AYT Kimya", name: "Modern Atom Teorisi", steps: [true, false, false, false] },
    { id: 4, subject: "AYT Biyoloji", name: "Sinir Sistemi", steps: [true, true, true, true] }
  ],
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
  schoolExams: [],
  pomoLogs: []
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

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}

// Mod & Sekme Geçişleri
document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.toggle("active", b === btn));
    saveState();
  });
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Günlük TYT Rutinleri
const paraInput = document.getElementById("dailyParagraph");
const mathInput = document.getElementById("dailyTytMath");
paraInput.addEventListener("change", () => { state.daily.paragraph = Number(paraInput.value) || 0; saveState(); });
mathInput.addEventListener("change", () => { state.daily.tytMath = Number(mathInput.value) || 0; saveState(); });
document.getElementById("add20Para").addEventListener("click", () => { state.daily.paragraph += 20; saveState(); });
document.getElementById("add15Math").addEventListener("click", () => { state.daily.tytMath += 15; saveState(); });

// Konu Radarı
document.getElementById("addTopicForm").addEventListener("submit", e => {
  e.preventDefault();
  const subject = document.getElementById("topicSubject").value;
  const name = document.getElementById("topicName").value.trim();
  if (!name) return;
  state.topics.push({ id: Date.now(), subject, name, steps: [false, false, false, false] });
  document.getElementById("topicName").value = "";
  saveState();
});

function getTopicStatus(steps) {
  const count = steps.filter(Boolean).length;
  const pct = count * 25;
  if (pct <= 40) return { label: `🔴 Kırmızı (%${pct})`, cls: "status-red", pct };
  if (pct <= 70) return { label: `🟡 Sarı (%${pct})`, cls: "status-yellow", pct };
  if (pct < 90) return { label: `🟢 Yeşil (%${pct})`, cls: "status-green", pct };
  return { label: `🔵 Mavi (%${pct})`, cls: "status-blue", pct };
}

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

document.getElementById("pauseTimerBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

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
      state = { ...DEFAULT_STATE, ...JSON.parse(reader.result) };
      saveState();
    } catch {
      alert("Geçersiz JSON dosyası.");
    }
  };
  reader.readAsText(file);
});

// Render Fonksiyonları
function renderAll() {
  paraInput.value = state.daily.paragraph;
  mathInput.value = state.daily.tytMath;

  // Çift Motor Hesaplama
  const totalSteps = state.topics.length * 4 || 1;
  const doneSteps = state.topics.reduce((acc, t) => acc + t.steps.filter(Boolean).length, 0);
  const mainPct = Math.round((doneSteps / totalSteps) * 100);
  const auxPct = Math.min(100, Math.round(((Math.min(state.daily.paragraph, 20) / 20) * 50) + ((Math.min(state.daily.tytMath, 15) / 15) * 50)));

  document.getElementById("mainMotorPct").textContent = `%${mainPct}`;
  document.getElementById("mainMotorBar").style.width = `${mainPct}%`;
  document.getElementById("auxMotorPct").textContent = `%${auxPct}`;
  document.getElementById("auxMotorBar").style.width = `${auxPct}%`;

  const blueTopics = state.topics.filter(t => t.steps.filter(Boolean).length === 4).length;
  const activeVault = state.vault.filter(v => !v.graduated).length;
  const lastExam = state.exams[0] ? `${state.exams[0].net} Net` : "-";

  document.getElementById("kpiCards").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Aktif Mod</div><div class="kpi-value">${state.mode === "coach" ? "Koç Modu" : "Öğrenci"}</div></div>
    <div class="kpi-card"><div class="kpi-label">Zırhlı Konu (🔵)</div><div class="kpi-value">${blueTopics} / ${state.topics.length}</div></div>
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

  // Radar Tablosu
  const radarBody = document.getElementById("radarTableBody");
  radarBody.innerHTML = "";
  state.topics.forEach(t => {
    const st = getTopicStatus(t.steps);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${t.subject}</td>
      <td><strong>${t.name}</strong></td>
      ${t.steps.map((checked, idx) => `<td><input type="checkbox" ${checked ? "checked" : ""} data-id="${t.id}" data-step="${idx}" /></td>`).join("")}
      <td><span class="status-pill ${st.cls}">${st.label}</span></td>
    `;
    tr.querySelectorAll("input[type='checkbox']").forEach(cb => {
      cb.addEventListener("change", () => {
        const target = state.topics.find(x => x.id === Number(cb.dataset.id));
        target.steps[Number(cb.dataset.step)] = cb.checked;
        saveState();
      });
    });
    radarBody.appendChild(tr);
  });

  // Haftalık Plan
  const energyIcons = { high: "⚡", mid: "🔋", low: "🪫" };
  const planList = document.getElementById("weeklyPlanList");
  planList.innerHTML = "";
  state.plan.forEach(p => {
    const div = document.createElement("div");
    div.className = "plan-item";
    div.innerHTML = `
      <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;">
        <input type="checkbox" ${p.done ? "checked" : ""} />
        <span><strong>${p.day}</strong> ${energyIcons[p.energy]} ${p.done ? `<s>${p.task}</s>` : p.task}</span>
      </label>
      <button class="btn btn-sm">Sil</button>
    `;
    div.querySelector("input").addEventListener("change", e => { p.done = e.target.checked; saveState(); });
    div.querySelector("button").addEventListener("click", () => { state.plan = state.plan.filter(x => x.id !== p.id); saveState(); });
    planList.appendChild(div);
  });

  // YouTube Kütüphanesi (Kırmızı/Sarı konulara göre otomatik)
  const ytList = document.getElementById("youtubeList");
  ytList.innerHTML = "";
  const weakTopics = state.topics.filter(t => getTopicStatus(t.steps).pct < 75);
  (weakTopics.length ? weakTopics : state.topics.slice(0, 3)).forEach(t => {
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
  const examBody = document.getElementById("examTableBody");
  examBody.innerHTML = state.exams.map(ex => `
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
    <li>🔵 <strong>Zırhlı Konular:</strong> ${blueTopics} / ${state.topics.length}</li>
    <li>📦 <strong>Kumbara Durumu:</strong> ${activeVault} aktif, ${state.vault.filter(v => v.graduated).length} mezun</li>
    <li>🧭 <strong>Baskın Kök Neden:</strong> [${dominantRoot}] — ${ROOT_RECIPES[dominantRoot]}</li>
    <li>📅 <strong>Yaklaşan Yazılılar:</strong> ${state.schoolExams.length} kayıtlı sınav</li>
  `;

  const firstRed = state.topics.find(t => getTopicStatus(t.steps).pct <= 40);
  document.getElementById("nextMoveText").textContent = firstRed
    ? `${firstRed.subject} – ${firstRed.name} konusunu Kırmızıdan çıkarmak için 1 Pomodoro (50/10) başlat.`
    : "Günlük 20 Paragraf + 15 TYT Matematik rutinini tamamla.";
}

renderAll();
