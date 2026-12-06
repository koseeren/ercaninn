// ==================== KAYDEDİLEBİLİR & İSİMLENDİRİLEBİLİR OPTİK FORM MODÜLÜ ====================
(function () {
  const OPTIK_SCHEMAS = {
    TYT: {
      examType: "TYT",
      title: "TYT Optik Formu & Seri Analiz (120 Soru)",
      subtitle: "Türkçe (40) • Sosyal (20) • Matematik (40) • Fen (20) — A/B/C/D/E optik, 1-tık D/Y veya hızlı sayı girişi.",
      totalQuestions: 120,
      subjects: [
        { key: "tr", name: "Türkçe", area: "Sözel", count: 40, note: "1–40" },
        { key: "sos", name: "Sosyal Bilimler", area: "Sözel", count: 20, note: "1–5 Tar • 6–10 Coğ • 11–15 Fel • 16–20 Din" },
        { key: "mat", name: "Temel Matematik", area: "Sayısal", count: 40, note: "1–40 (Matematik + Geometri)" },
        { key: "fen", name: "Fen Bilimleri", area: "Sayısal", count: 20, note: "1–7 Fiz • 8–13 Kim • 14–20 Biy" }
      ]
    },
    AYT: {
      examType: "AYT",
      title: "AYT Sayısal Optik Formu & Seri Analiz (80 Soru)",
      subtitle: "AYT Matematik (40) • AYT Fizik (14) • AYT Kimya (13) • AYT Biyoloji (13) — Sayısal alana özel.",
      totalQuestions: 80,
      subjects: [
        { key: "mat", name: "AYT Matematik", area: "Sayısal", count: 40, note: "1–40 (Matematik + Geometri)" },
        { key: "fiz", name: "AYT Fizik", area: "Sayısal", count: 14, note: "1–14" },
        { key: "kim", name: "AYT Kimya", area: "Sayısal", count: 13, note: "1–13" },
        { key: "biy", name: "AYT Biyoloji", area: "Sayısal", count: 13, note: "1–13" }
      ]
    }
  };

  function createEmptyDraft(examType) {
    const schema = OPTIK_SCHEMAS[examType];
    const subjects = {};
    for (const s of schema.subjects) {
      subjects[s.key] = {
        inputMode: "optik", // "optik" | "dy" | "bulk"
        marks: Array(s.count).fill(""), // A-E (optik) veya "D"|"Y"|"" (dy)
        dyMarks: Array(s.count).fill(""), // "D"|"Y"|""
        keyStr: "",
        bulkD: 0,
        bulkY: 0
      };
    }
    return {
      sessionId: null,
      name: "",
      date: new Date().toISOString().slice(0, 10),
      tag: "Çıkmış Sınav",
      root: "M2",
      subjects
    };
  }

  function ensureOptikState() {
    if (!state.optikSessions) state.optikSessions = [];
    if (!state.optikDrafts) {
      state.optikDrafts = {
        TYT: createEmptyDraft("TYT"),
        AYT: createEmptyDraft("AYT")
      };
    }
    if (!state.optikDrafts.TYT) state.optikDrafts.TYT = createEmptyDraft("TYT");
    if (!state.optikDrafts.AYT) state.optikDrafts.AYT = createEmptyDraft("AYT");
  }

  function calcSubjectResult(subjSchema, subjData) {
    const total = subjSchema.count;
    let d = 0, y = 0, b = 0, marked = 0;

    if (subjData.inputMode === "bulk") {
      d = Math.max(0, Math.min(total, Number(subjData.bulkD) || 0));
      y = Math.max(0, Math.min(total - d, Number(subjData.bulkY) || 0));
      b = total - d - y;
      marked = d + y;
    } else if (subjData.inputMode === "dy") {
      for (let i = 0; i < total; i++) {
        const v = subjData.dyMarks[i] || "";
        if (v === "D") { d++; marked++; }
        else if (v === "Y") { y++; marked++; }
        else b++;
      }
    } else {
      const cleanKey = (subjData.keyStr || "").toUpperCase().replace(/[^A-E]/g, "");
      for (let i = 0; i < total; i++) {
        const ans = subjData.marks[i] || "";
        const key = cleanKey[i] || "";
        if (!ans) {
          b++;
        } else {
          marked++;
          if (key) {
            if (ans === key) d++;
            else y++;
          }
        }
      }
    }

    const graded = d + y;
    const net = +(d - y / 4).toFixed(2);
    const accPct = graded ? Math.round((d / graded) * 100) : 0;
    const compPct = Math.round((marked / total) * 100);
    return { total, d, y, b, marked, graded, net, accPct, compPct };
  }

  function calcExamSummary(examType, draft) {
    const schema = OPTIK_SCHEMAS[examType];
    let totalD = 0, totalY = 0, totalB = 0, totalMarked = 0, totalGraded = 0;
    let sayD = 0, sayY = 0, sozD = 0, sozY = 0;
    const bySubject = {};

    for (const s of schema.subjects) {
      const res = calcSubjectResult(s, draft.subjects[s.key]);
      bySubject[s.key] = res;
      totalD += res.d;
      totalY += res.y;
      totalB += res.b;
      totalMarked += res.marked;
      totalGraded += res.graded;
      if (s.area === "Sayısal") { sayD += res.d; sayY += res.y; }
      else { sozD += res.d; sozY += res.y; }
    }

    const totalNet = +(totalD - totalY / 4).toFixed(2);
    const sayNet = +(sayD - sayY / 4).toFixed(2);
    const sozNet = +(sozD - sozY / 4).toFixed(2);
    const accPct = totalGraded ? Math.round((totalD / totalGraded) * 100) : 0;
    const compPct = Math.round((totalMarked / schema.totalQuestions) * 100);

    return {
      totalQuestions: schema.totalQuestions,
      totalD, totalY, totalB, totalMarked, totalGraded,
      totalNet, sayNet, sozNet, accPct, compPct, bySubject
    };
  }

  function renderOptik(examType) {
    ensureOptikState();
    const container = document.getElementById(examType === "TYT" ? "tab-optik-tyt" : "tab-optik-ayt");
    if (!container) return;

    const schema = OPTIK_SCHEMAS[examType];
    const draft = state.optikDrafts[examType];
    const summary = calcExamSummary(examType, draft);
    const savedForExam = (state.optikSessions || []).filter(s => s.examType === examType);

    const kpi4Label = examType === "TYT" ? "Sayısal / Sözel Net" : "Matematik / Fen Net";
    const kpi4Value = examType === "TYT"
      ? `${summary.sayNet} / ${summary.sozNet}`
      : `${summary.bySubject.mat.net} / ${+(summary.bySubject.fiz.net + summary.bySubject.kim.net + summary.bySubject.biy.net).toFixed(2)}`;

    container.innerHTML = `
      <div class="grid-4">
        <div class="kpi-card"><div class="kpi-label">Toplam ${examType} Net</div><div class="kpi-value">${summary.totalNet}</div></div>
        <div class="kpi-card"><div class="kpi-label">Doğruluk Oranı</div><div class="kpi-value">%${summary.accPct}</div></div>
        <div class="kpi-card"><div class="kpi-label">İşaretlenen / Toplam</div><div class="kpi-value">${summary.totalMarked} / ${summary.totalQuestions}</div></div>
        <div class="kpi-card"><div class="kpi-label">${kpi4Label}</div><div class="kpi-value">${kpi4Value}</div></div>
      </div>

      <article class="card">
        <div class="card-header">
          <div>
            <h2>${schema.title}</h2>
            <p class="muted">${schema.subtitle}</p>
          </div>
          <span class="badge ${examType === "TYT" ? "badge-tyt" : "badge-ayt"}">${examType} • ${schema.totalQuestions} Soru</span>
        </div>

        <div class="filter-bar">
          <input type="text" class="optik-name-input" placeholder="Sınav / Oturum Adı (örn. 2024 ${examType} ÖSYM)" value="${escapeAttr(draft.name)}" style="flex:1 1 240px;" />
          <input type="date" class="optik-date-input" value="${draft.date}" />
          <select class="optik-tag-select">
            <option value="Çıkmış Sınav" ${draft.tag === "Çıkmış Sınav" ? "selected" : ""}>Çıkmış Sınav</option>
            <option value="Genel Deneme" ${draft.tag === "Genel Deneme" ? "selected" : ""}>Genel Deneme</option>
            <option value="Branş Tarama" ${draft.tag === "Branş Tarama" ? "selected" : ""}>Branş Tarama</option>
          </select>
          <select class="optik-root-select" title="Baskın Kök Neden">
            <option value="M1" ${draft.root === "M1" ? "selected" : ""}>[M1] Kavram</option>
            <option value="M2" ${draft.root === "M2" ? "selected" : ""}>[M2] Kurgu</option>
            <option value="M3" ${draft.root === "M3" ? "selected" : ""}>[M3] Bağlam</option>
            <option value="M4" ${draft.root === "M4" ? "selected" : ""}>[M4] Hız</option>
          </select>
          <button class="btn btn-primary optik-save-btn">${draft.sessionId ? "Güncelle & Kaydet" : "Kaydet"}</button>
          <button class="btn btn-secondary optik-export-exam-btn" title="Bu sonucu Deneme Analiz Kokpitine ekle">Kokpite Aktar</button>
          <button class="btn btn-secondary optik-new-btn">Yeni Boş Optik</button>
        </div>

        <div class="subject-progress-grid compact" style="margin-top:1rem;">
          ${schema.subjects.map(s => {
            const res = summary.bySubject[s.key];
            const pct = res.graded ? res.accPct : res.compPct;
            const barCls = pct >= 75 ? "green" : pct >= 45 ? "yellow" : "red";
            return `
              <div class="subject-card">
                <div class="subject-card-top">
                  <div class="subject-title">${s.name} (${s.count})</div>
                  <span class="badge ${s.area === "Sayısal" ? "badge-ayt" : "badge-tyt"}">${res.net} Net</span>
                </div>
                <div class="progress-track"><div class="progress-fill ${barCls}" style="width:${pct}%"></div></div>
                <div class="subject-meta">
                  <span>${res.d}D ${res.y}Y ${res.b}B</span>
                  <span class="subject-pct">%${res.accPct}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </article>

      <div class="optik-subjects-grid">
        ${schema.subjects.map(s => renderSubjectCardHtml(examType, s, draft.subjects[s.key], summary.bySubject[s.key])).join("")}
      </div>

      <div class="grid-2" style="margin-top:1rem;">
        <article class="card">
          <div class="card-header">
            <h2>Kaydedilen ${examType} Optik Oturumları (${savedForExam.length})</h2>
            <span class="badge">İsimli Arşiv</span>
          </div>
          <div class="saved-sessions-list">
            ${savedForExam.length ? savedForExam.map(sess => `
              <div class="session-item">
                <div>
                  <strong>${escapeHtml(sess.name)}</strong>
                  <div class="muted">${sess.date} • ${sess.tag} • ${sess.summary.totalD}D ${sess.summary.totalY}Y • <strong>${sess.summary.totalNet} Net (%${sess.summary.accPct})</strong></div>
                </div>
                <div class="inline-form">
                  <button class="btn btn-sm load-session-btn" data-id="${sess.id}">Aç / Düzenle</button>
                  <button class="btn btn-sm delete-session-btn" data-id="${sess.id}">Sil</button>
                </div>
              </div>
            `).join("") : `<p class="muted">Henüz kaydedilmiş ${examType} optiği yok. Yukarıdan isim verip "Kaydet"e basabilirsin.</p>`}
          </div>
        </article>

        <article class="card">
          <div class="card-header">
            <h2>Hızlı Yanlış → Hata Kumbarası</h2>
            <span class="badge">3–7–21 Tekrar</span>
          </div>
          <p class="muted">Optikte kaçırdığın konuyu doğrudan 3–7–21 Hata Kumbarasına ekle:</p>
          <form class="inline-form optik-vault-form" style="margin-top:0.75rem;">
            <input type="text" class="optik-vault-topic" placeholder="Ders - Konu (örn. ${examType} Mat - Olasılık)" required style="flex:1;" />
            <select class="optik-vault-root">
              <option value="M1">[M1]</option><option value="M2">[M2]</option>
              <option value="M3">[M3]</option><option value="M4">[M4]</option>
            </select>
            <button type="submit" class="btn btn-primary">Kumbaraya At</button>
          </form>
        </article>
      </div>
    `;

    bindOptikEvents(container, examType);
  }

  function renderSubjectCardHtml(examType, s, sData, res) {
    const cleanKey = (sData.keyStr || "").toUpperCase().replace(/[^A-E]/g, "");
    const letters = ["A", "B", "C", "D", "E"];

    let gridHtml = "";
    if (sData.inputMode === "optik") {
      gridHtml = `<div class="optik-grid">` + Array.from({ length: s.count }, (_, idx) => {
        const ans = sData.marks[idx] || "";
        const key = cleanKey[idx] || "";
        let rowCls = "";
        if (ans && key) rowCls = ans === key ? "is-correct" : "is-wrong";
        return `
          <div class="optik-row ${rowCls}">
            <span class="optik-qnum">${idx + 1}.</span>
            <div class="optik-bubbles">
              ${letters.map(L => {
                let bCls = "";
                if (ans && key) {
                  if (L === key) bCls = "correct";
                  else if (L === ans) bCls = "wrong";
                } else if (ans === L) {
                  bCls = "selected";
                }
                return `<button type="button" class="bubble-btn ${bCls}" data-subj="${s.key}" data-idx="${idx}" data-letter="${L}">${L}</button>`;
              }).join("")}
            </div>
          </div>
        `;
      }).join("") + `</div>`;
    } else if (sData.inputMode === "dy") {
      gridHtml = `<div class="optik-grid">` + Array.from({ length: s.count }, (_, idx) => {
        const v = sData.dyMarks[idx] || "";
        const rowCls = v === "D" ? "is-correct" : v === "Y" ? "is-wrong" : "";
        return `
          <div class="optik-row ${rowCls}">
            <span class="optik-qnum">${idx + 1}.</span>
            <div class="optik-bubbles">
              <button type="button" class="dy-btn ${v === "D" ? "active-d" : ""}" data-subj="${s.key}" data-idx="${idx}" data-dy="D">✓ D</button>
              <button type="button" class="dy-btn ${v === "Y" ? "active-y" : ""}" data-subj="${s.key}" data-idx="${idx}" data-dy="Y">✗ Y</button>
              <button type="button" class="dy-btn ${v === "" ? "active-b" : ""}" data-subj="${s.key}" data-idx="${idx}" data-dy="">○</button>
            </div>
          </div>
        `;
      }).join("") + `</div>`;
    } else {
      gridHtml = `<p class="muted">Hızlı D/Y sayı girişi aktif. Soru bazlı işaretlemek için yukarıdan <strong>Optik (A–E)</strong> veya <strong>Seri D/Y</strong> seçebilirsin.</p>`;
    }

    return `
      <article class="optik-subject-card" data-subj="${s.key}">
        <div class="card-header" style="margin-bottom:0.5rem;">
          <div>
            <h3>${s.name} (${s.count} Soru)</h3>
            <span class="muted">${s.note}</span>
          </div>
          <div class="optik-mode-tabs">
            <button type="button" class="btn btn-sm subj-mode-btn ${sData.inputMode === "optik" ? "active" : ""}" data-subj="${s.key}" data-mode="optik">Optik (A–E)</button>
            <button type="button" class="btn btn-sm subj-mode-btn ${sData.inputMode === "dy" ? "active" : ""}" data-subj="${s.key}" data-mode="dy">Seri D/Y</button>
            <button type="button" class="btn btn-sm subj-mode-btn ${sData.inputMode === "bulk" ? "active" : ""}" data-subj="${s.key}" data-mode="bulk">Hızlı Sayı</button>
          </div>
        </div>

        <div class="optik-bulk-bar">
          <label>Doğru <input type="number" class="bulk-d-input" data-subj="${s.key}" min="0" max="${s.count}" value="${res.d}" /></label>
          <label>Yanlış <input type="number" class="bulk-y-input" data-subj="${s.key}" min="0" max="${s.count}" value="${res.y}" /></label>
          <span class="muted">Boş: <strong>${res.b}</strong></span>
          <span class="badge">${res.net} Net (%${res.accPct})</span>
        </div>

        ${sData.inputMode === "optik" ? `
          <div class="optik-key-bar">
            <input type="text" class="key-str-input" data-subj="${s.key}" maxlength="${s.count}" placeholder="Cevap Anahtarı yapıştır (${s.count} harf: ABCDE...)" value="${escapeAttr(sData.keyStr || "")}" />
            <button type="button" class="btn btn-sm clear-subj-btn" data-subj="${s.key}">Temizle</button>
          </div>
        ` : ""}

        ${gridHtml}
      </article>
    `;
  }

  function bindOptikEvents(container, examType) {
    const draft = state.optikDrafts[examType];

    container.querySelector(".optik-name-input").addEventListener("input", e => {
      draft.name = e.target.value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    });
    container.querySelector(".optik-date-input").addEventListener("change", e => {
      draft.date = e.target.value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    });
    container.querySelector(".optik-tag-select").addEventListener("change", e => {
      draft.tag = e.target.value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    });
    container.querySelector(".optik-root-select").addEventListener("change", e => {
      draft.root = e.target.value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    });

    // Kaydet / Güncelle
    container.querySelector(".optik-save-btn").addEventListener("click", () => {
      const name = (draft.name || "").trim() || `${examType} Oturum (${draft.date})`;
      draft.name = name;
      const summary = calcExamSummary(examType, draft);
      const snapshot = structuredClone(draft);
      if (draft.sessionId) {
        const idx = state.optikSessions.findIndex(s => s.id === draft.sessionId);
        if (idx >= 0) {
          state.optikSessions[idx] = { id: draft.sessionId, examType, name, date: draft.date, tag: draft.tag, summary, data: snapshot };
        } else {
          state.optikSessions.unshift({ id: draft.sessionId, examType, name, date: draft.date, tag: draft.tag, summary, data: snapshot });
        }
      } else {
        const newId = `opt-${Date.now()}`;
        draft.sessionId = newId;
        snapshot.sessionId = newId;
        state.optikSessions.unshift({ id: newId, examType, name, date: draft.date, tag: draft.tag, summary, data: snapshot });
      }
      saveState();
      renderOptik(examType);
    });

    // Deneme Kokpitine Aktar
    container.querySelector(".optik-export-exam-btn").addEventListener("click", () => {
      const name = (draft.name || "").trim() || `${examType} Optik (${draft.date})`;
      const summary = calcExamSummary(examType, draft);
      state.exams.unshift({
        id: Date.now(),
        date: draft.date || new Date().toISOString().slice(0, 10),
        title: `${name} (${draft.tag})`,
        type: examType,
        net: summary.totalNet,
        root: draft.root || "M2"
      });
      saveState();
      renderOptik(examType);
      alert(`${name} (${summary.totalNet} Net) Deneme Analiz Kokpitine aktarıldı!`);
    });

    // Yeni Boş Optik
    container.querySelector(".optik-new-btn").addEventListener("click", () => {
      state.optikDrafts[examType] = createEmptyDraft(examType);
      saveState();
      renderOptik(examType);
    });

    // Ders Modu Değiştirme
    container.querySelectorAll(".subj-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        draft.subjects[btn.dataset.subj].inputMode = btn.dataset.mode;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });

    // Hızlı D / Y Sayı Girişi
    container.querySelectorAll(".bulk-d-input").forEach(inp => {
      inp.addEventListener("change", () => {
        const sKey = inp.dataset.subj;
        const sObj = draft.subjects[sKey];
        sObj.inputMode = "bulk";
        sObj.bulkD = Number(inp.value) || 0;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });
    container.querySelectorAll(".bulk-y-input").forEach(inp => {
      inp.addEventListener("change", () => {
        const sKey = inp.dataset.subj;
        const sObj = draft.subjects[sKey];
        sObj.inputMode = "bulk";
        sObj.bulkY = Number(inp.value) || 0;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });

    // Cevap Anahtarı Girişi
    container.querySelectorAll(".key-str-input").forEach(inp => {
      inp.addEventListener("change", () => {
        draft.subjects[inp.dataset.subj].keyStr = inp.value.toUpperCase().replace(/[^A-E]/g, "");
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });

    // Dersi Temizle
    container.querySelectorAll(".clear-subj-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sObj = draft.subjects[btn.dataset.subj];
        sObj.marks = sObj.marks.map(() => "");
        sObj.dyMarks = sObj.dyMarks.map(() => "");
        sObj.bulkD = 0;
        sObj.bulkY = 0;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });

    // Optik Baloncuk Tıklama (A-E)
    container.querySelectorAll(".bubble-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sKey = btn.dataset.subj;
        const idx = Number(btn.dataset.idx);
        const letter = btn.dataset.letter;
        const sObj = draft.subjects[sKey];
        sObj.marks[idx] = sObj.marks[idx] === letter ? "" : letter;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });

    // Seri D/Y Tıklama
    container.querySelectorAll(".dy-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sKey = btn.dataset.subj;
        const idx = Number(btn.dataset.idx);
        const val = btn.dataset.dy;
        draft.subjects[sKey].dyMarks[idx] = val;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });

    // Kaydedilen Oturum Yükle / Sil
    container.querySelectorAll(".load-session-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sess = state.optikSessions.find(s => s.id === btn.dataset.id);
        if (!sess) return;
        state.optikDrafts[examType] = structuredClone(sess.data);
        state.optikDrafts[examType].sessionId = sess.id;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderOptik(examType);
      });
    });
    container.querySelectorAll(".delete-session-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm("Bu kayıtlı optik oturumu silinsin mi?")) return;
        state.optikSessions = state.optikSessions.filter(s => s.id !== btn.dataset.id);
        if (draft.sessionId === btn.dataset.id) draft.sessionId = null;
        saveState();
        renderOptik(examType);
      });
    });

    // Hata Kumbarası Hızlı Ekleme
    container.querySelector(".optik-vault-form").addEventListener("submit", e => {
      e.preventDefault();
      const topicInp = container.querySelector(".optik-vault-topic");
      const rootSel = container.querySelector(".optik-vault-root");
      const topic = topicInp.value.trim();
      if (!topic) return;
      state.vault.unshift({ id: Date.now(), topic, root: rootSel.value, d3: false, d7: false, d21: false, graduated: false });
      topicInp.value = "";
      saveState();
      renderOptik(examType);
    });
  }

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
  }
  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // Sekme açıldığında ve başlangıçta render et
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab === "optik-tyt") renderOptik("TYT");
      if (btn.dataset.tab === "optik-ayt") renderOptik("AYT");
    });
  });

  window.renderOptikAll = function () { renderOptik("TYT"); renderOptik("AYT"); };
  renderOptik("TYT");
  renderOptik("AYT");
})();
