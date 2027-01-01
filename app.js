(() => {
  const STORAGE_KEY = "tutor_platform_state_v1";

  const defaultState = {
    masteredIds: [],
    mistakeIds: [],
    customWords: [],
    notes: [],
    accent: "en-GB"
  };

  let state = loadState();
  let currentGrammarId = "nouns";
  let currentReadingId = "rose";
  let fcList = [];
  let fcIndex = 0;
  let hideTranslation = false;

  // Quiz runtime state
  let quizQueue = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizRetryMode = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateStats();
  }

  function getAllVocab() {
    return [...window.TUTOR_DATA.vocab, ...state.customWords];
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2400);
  }

  // ===== TTS Speech =====
  function speak(text) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持语音朗读");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.accent || "en-GB";
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }

  // ===== Navigation =====
  function switchView(viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");
    const navBtn = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    if (navBtn) navBtn.classList.add("active");
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
  document.getElementById("quickAddWordBtn").addEventListener("click", () => {
    switchView("teacher");
    document.getElementById("newWordText").focus();
  });
  document.getElementById("quickQuizBtn").addEventListener("click", () => switchView("quiz"));
  document.querySelectorAll("[data-goto]").forEach(el => {
    el.addEventListener("click", () => switchView(el.dataset.goto));
  });

  // Accent select
  const accentSel = document.getElementById("accentSelect");
  accentSel.value = state.accent || "en-GB";
  accentSel.addEventListener("change", () => {
    state.accent = accentSel.value;
    saveState();
    showToast(`已切换为${state.accent === "en-GB" ? "英式" : "美式"}发音`);
  });

  // ===== Dashboard & Stats =====
  function updateStats() {
    const allVocab = getAllVocab();
    const masteredCount = state.masteredIds.filter(id => allVocab.some(w => w.id === id)).length;
    const pct = allVocab.length ? Math.round((masteredCount / allVocab.length) * 100) : 0;

    document.getElementById("nav-vocab-count").textContent = allVocab.length;
    document.getElementById("nav-grammar-count").textContent = window.TUTOR_DATA.grammar.length;
    document.getElementById("nav-mistake-count").textContent = state.mistakeIds.length;

    document.getElementById("dash-mastery-pct").textContent = `${pct}%`;
    document.getElementById("stat-lessons").textContent = `${window.TUTOR_DATA.lessons.length} 节`;
    document.getElementById("stat-words").textContent = `${allVocab.length} 词`;
    document.getElementById("stat-mastered-sub").textContent = `已掌握 ${masteredCount} 词 · 待复习 ${allVocab.length - masteredCount} 词`;
    document.getElementById("stat-questions").textContent = `${window.TUTOR_DATA.quizBank.length} 题`;
    document.getElementById("stat-mistakes").textContent = `${state.mistakeIds.length} 题`;
  }

  function renderTimeline() {
    const wrap = document.getElementById("lessonTimeline");
    wrap.innerHTML = window.TUTOR_DATA.lessons.map(ls => `
      <div class="lesson-card" data-target="${ls.targetView}" data-filter="${ls.filterKey}">
        <div class="lesson-meta">
          <span class="lesson-badge ${ls.type}">${ls.badge}</span>
          <span>${ls.date}</span>
        </div>
        <h3>${ls.title}</h3>
        <p>${ls.summary}</p>
        <div class="lesson-tags">${ls.tags.map(t => `<span>${t}</span>`).join("")}</div>
      </div>
    `).join("");

    wrap.querySelectorAll(".lesson-card").forEach(card => {
      card.addEventListener("click", () => {
        const view = card.dataset.target;
        const fk = card.dataset.filter;
        switchView(view);
        if (view === "vocab") {
          document.getElementById("vocabLessonFilter").value = fk;
          renderVocab();
        } else if (view === "grammar") {
          currentGrammarId = fk;
          renderGrammar();
        } else if (view === "reading") {
          currentReadingId = fk || "rose";
          renderReading();
        }
      });
    });
  }

  // ===== Global Instant Search =====
  const searchInput = document.getElementById("globalSearchInput");
  const searchClear = document.getElementById("searchClearBtn");
  const searchDropdown = document.getElementById("searchDropdown");

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    searchClear.hidden = !q;
    if (!q) {
      searchDropdown.hidden = true;
      return;
    }
    const hits = [];
    // Search vocab
    getAllVocab().forEach(w => {
      const blob = `${w.word} ${w.meaning} ${w.phrases.join(" ")} ${w.exam} ${w.example}`.toLowerCase();
      if (blob.includes(q)) {
        hits.push({
          tag: "词汇",
          title: `${w.word}  ${w.ipa}  —  ${w.meaning}`,
          desc: `考点：${w.exam}`,
          action: () => {
            switchView("vocab");
            document.getElementById("vocabLessonFilter").value = "all";
            document.getElementById("vocabSearchInput").value = w.word;
            renderVocab();
          }
        });
      }
    });
    // Search grammar (all rich card types)
    window.TUTOR_DATA.grammar.forEach(g => {
      g.cards.forEach(c => {
        const parts = [g.title, c.title, c.text || ""];
        if (c.items) {
          c.items.forEach(it => parts.push(typeof it === "string" ? it : `${it.en || ""} ${it.cn || ""} ${it.note || ""} ${it.q || ""} ${it.a || ""}`));
        }
        if (c.rows) parts.push(c.rows.flat().join(" "));
        if (c.steps) c.steps.forEach(st => parts.push(`${st.title} ${st.desc}`));
        if (c.pairs) c.pairs.forEach(pr => parts.push(`${pr.bad} ${pr.good} ${pr.why}`));
        const txt = parts.join(" ").toLowerCase();
        if (txt.includes(q)) {
          const preview = c.text || (c.items && typeof c.items[0] === "string" ? c.items[0] : "") || (c.pairs ? c.pairs[0].why : "点击查看详细语法精讲与对比表");
          hits.push({
            tag: "语法",
            title: `${g.title} · ${c.title}`,
            desc: preview.slice(0, 90),
            action: () => {
              currentGrammarId = g.id;
              switchView("grammar");
              renderGrammar();
            }
          });
        }
      });
    });
    // Search all reading passages
    (window.TUTOR_DATA.readings || []).forEach(rd => {
      rd.paragraphs.forEach(p => {
        const blob = `${rd.title} ${p.en} ${p.cn} ${p.notes.join(" ")}`.toLowerCase();
        if (blob.includes(q)) {
          hits.push({
            tag: "课文",
            title: `${rd.title} · ${p.num}`,
            desc: p.notes[0],
            action: () => {
              currentReadingId = rd.id;
              switchView("reading");
              renderReading();
            }
          });
        }
      });
    });

    if (!hits.length) {
      searchDropdown.innerHTML = `<div class="search-hit"><div class="search-hit-desc">未找到“${searchInput.value}”相关记录，可在“教师备课”中录入新词。</div></div>`;
    } else {
      searchDropdown.innerHTML = hits.slice(0, 12).map((h, i) => `
        <div class="search-hit" data-hit="${i}">
          <div class="search-hit-head"><span class="search-hit-tag">${h.tag}</span><span>${h.title}</span></div>
          <div class="search-hit-desc">${h.desc}</div>
        </div>
      `).join("");
      searchDropdown.querySelectorAll(".search-hit").forEach(el => {
        el.addEventListener("click", () => {
          hits[Number(el.dataset.hit)].action();
          searchDropdown.hidden = true;
        });
      });
    }
    searchDropdown.hidden = false;
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    searchClear.hidden = true;
    searchDropdown.hidden = true;
  });
  document.addEventListener("click", e => {
    if (!e.target.closest(".search-box")) searchDropdown.hidden = true;
  });

  // ===== Vocabulary View =====
  function getFilteredVocab() {
    const lessonVal = document.getElementById("vocabLessonFilter").value;
    const statusVal = document.getElementById("vocabStatusFilter").value;
    const kw = document.getElementById("vocabSearchInput").value.trim().toLowerCase();
    return getAllVocab().filter(w => {
      if (lessonVal !== "all" && w.lesson !== lessonVal) return false;
      const isMastered = state.masteredIds.includes(w.id);
      if (statusVal === "mastered" && !isMastered) return false;
      if (statusVal === "unmastered" && isMastered) return false;
      if (kw && !`${w.word} ${w.meaning} ${w.phrases.join(" ")} ${w.exam}`.toLowerCase().includes(kw)) return false;
      return true;
    });
  }

  function renderVocab() {
    const list = getFilteredVocab();
    fcList = list;
    if (fcIndex >= fcList.length) fcIndex = 0;

    const wrap = document.getElementById("vocabListContainer");
    if (!list.length) {
      wrap.innerHTML = `<div class="card"><p class="muted">当前筛选条件下暂无单词。</p></div>`;
    } else {
      wrap.innerHTML = list.map(w => {
        const done = state.masteredIds.includes(w.id);
        return `
          <div class="vocab-card ${done ? "mastered" : ""}">
            <div class="vocab-head">
              <div>
                <div class="vocab-word">${w.word}</div>
                <div class="vocab-ipa">${w.ipa} · <span style="color:var(--emerald);font-weight:700;">${w.lesson === "custom" ? "新增" : w.lesson}</span></div>
              </div>
              <div class="vocab-btns">
                <button class="icon-btn speak-word-btn" data-text="${w.word}" title="朗读单词">🔊</button>
                <button class="icon-btn toggle-master-btn ${done ? "done" : ""}" data-id="${w.id}" title="标记掌握">${done ? "✓ 已掌握" : "○ 未掌握"}</button>
              </div>
            </div>
            <div class="vocab-meaning">${w.meaning}</div>
            <div class="vocab-block"><strong>常用短语：</strong>${w.phrases.join("  /  ")}</div>
            <div class="vocab-ex">
              <strong>例句：</strong>${w.example}
              <button class="icon-btn speak-word-btn" style="padding:2px 6px;font-size:11px;margin-left:6px;" data-text="${w.example.replace(/"/g, "")}">🔊</button>
            </div>
            <div class="vocab-exam"><strong>★ 中考考点：</strong>${w.exam}</div>
          </div>
        `;
      }).join("");

      wrap.querySelectorAll(".speak-word-btn").forEach(b => {
        b.addEventListener("click", () => speak(b.dataset.text));
      });
      wrap.querySelectorAll(".toggle-master-btn").forEach(b => {
        b.addEventListener("click", () => toggleMaster(b.dataset.id));
      });
    }
    renderFlashcard();
  }

  function toggleMaster(id, forceVal) {
    const exists = state.masteredIds.includes(id);
    const shouldAdd = forceVal !== undefined ? forceVal : !exists;
    if (shouldAdd && !exists) state.masteredIds.push(id);
    if (!shouldAdd && exists) state.masteredIds = state.masteredIds.filter(x => x !== id);
    saveState();
    renderVocab();
  }

  // Flashcard mode
  document.querySelectorAll(".tab-btn[data-vmode]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn[data-vmode]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const isFc = btn.dataset.vmode === "flashcard";
      document.getElementById("vocabListContainer").hidden = isFc;
      document.getElementById("vocabFlashcardContainer").hidden = !isFc;
      renderFlashcard();
    });
  });

  function renderFlashcard() {
    const el = document.getElementById("flashcardEl");
    el.classList.remove("flipped");
    if (!fcList.length) {
      document.getElementById("fcProgress").textContent = "0 / 0";
      document.getElementById("fcWord").textContent = "暂无单词";
      return;
    }
    const w = fcList[fcIndex];
    const done = state.masteredIds.includes(w.id);
    document.getElementById("fcProgress").textContent = `${fcIndex + 1} / ${fcList.length} ${done ? "（已掌握）" : "（待复习）"}`;
    document.getElementById("fcLessonTag").textContent = w.lesson === "custom" ? "新增词汇" : `课时 ${w.lesson}`;
    document.getElementById("fcWord").textContent = w.word;
    document.getElementById("fcIpa").textContent = w.ipa;
    document.getElementById("fcMeaning").textContent = `${w.word} — ${w.meaning}`;
    document.getElementById("fcDetailBox").innerHTML = `
      <div><strong>常用短语：</strong>${w.phrases.join(" / ")}</div>
      <div class="vocab-ex"><strong>例句：</strong>${w.example}</div>
      <div class="vocab-exam"><strong>★ 中考考点：</strong>${w.exam}</div>
    `;
  }

  document.getElementById("flashcardEl").addEventListener("click", e => {
    if (e.target.closest("#fcSpeakBtn")) return;
    document.getElementById("flashcardEl").classList.toggle("flipped");
  });
  document.getElementById("fcSpeakBtn").addEventListener("click", e => {
    e.stopPropagation();
    if (fcList[fcIndex]) speak(fcList[fcIndex].word);
  });
  document.getElementById("fcPrevBtn").addEventListener("click", () => {
    if (!fcList.length) return;
    fcIndex = (fcIndex - 1 + fcList.length) % fcList.length;
    renderFlashcard();
  });
  document.getElementById("fcNextBtn").addEventListener("click", () => {
    if (!fcList.length) return;
    fcIndex = (fcIndex + 1) % fcList.length;
    renderFlashcard();
  });
  document.getElementById("fcMasterBtn").addEventListener("click", () => {
    if (!fcList[fcIndex]) return;
    toggleMaster(fcList[fcIndex].id, true);
    showToast("已标记为“已掌握”！");
    if (fcList.length > 1) { fcIndex = (fcIndex + 1) % fcList.length; renderFlashcard(); }
  });
  document.getElementById("fcReviewBtn").addEventListener("click", () => {
    if (!fcList[fcIndex]) return;
    toggleMaster(fcList[fcIndex].id, false);
    showToast("已留在待复习列表");
    if (fcList.length > 1) { fcIndex = (fcIndex + 1) % fcList.length; renderFlashcard(); }
  });

  ["vocabLessonFilter", "vocabStatusFilter", "vocabSearchInput"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderVocab);
    document.getElementById(id).addEventListener("change", renderVocab);
  });

  // ===== Grammar View =====
  function renderGrammar() {
    const tabsEl = document.getElementById("grammarTabs");
    tabsEl.innerHTML = window.TUTOR_DATA.grammar.map(g => `
      <button class="g-tab ${g.id === currentGrammarId ? "active" : ""}" data-gid="${g.id}">${g.title}</button>
    `).join("");
    tabsEl.querySelectorAll(".g-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        currentGrammarId = btn.dataset.gid;
        renderGrammar();
      });
    });

    const g = window.TUTOR_DATA.grammar.find(x => x.id === currentGrammarId) || window.TUTOR_DATA.grammar[0];
    const bodyEl = document.getElementById("grammarContent");
    bodyEl.innerHTML = `
      <div class="g-hero">
        <div>
          <div class="g-hero-meta">
            <span class="g-hero-badge">${g.level || "初中核心语法"}</span>
            <span class="g-hero-badge">${g.examWeight || "中考高频必考"}</span>
          </div>
          <h3>${g.title}</h3>
          <p>${g.intro || g.subtitle || ""}</p>
        </div>
        <button class="btn-outline" id="grammarQuickQuizBtn">⚡ 做本专题专项测评 →</button>
      </div>
      <div class="grammar-grid">
        ${g.cards.map((c, cIdx) => {
          if (c.type === "kid_intro") {
            return `
              <div class="g-kid-box">
                <h3>${c.title}</h3>
                <p>${c.text}</p>
              </div>
            `;
          }
          if (c.type === "steps") {
            return `
              <div class="g-card full">
                <h3>${c.title}</h3>
                <div class="g-steps">
                  ${c.steps.map(st => `
                    <div class="g-step-item">
                      <span class="g-step-num">${st.num}</span>
                      <h4>${st.title}</h4>
                      <p>${st.desc}</p>
                    </div>
                  `).join("")}
                </div>
              </div>
            `;
          }
          if (c.type === "table") {
            return `
              <div class="g-card full">
                <h3>${c.title}</h3>
                <table class="g-table">
                  <thead><tr>${c.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
                  <tbody>
                    ${c.rows.map(r => `<tr>${r.map(cell => `<td class="${cell.includes("★") ? "hl-red" : ""}">${cell}</td>`).join("")}</tr>`).join("")}
                  </tbody>
                </table>
              </div>
            `;
          }
          if (c.type === "examples") {
            return `
              <div class="g-card full">
                <h3>${c.title}</h3>
                <div class="g-example-list">
                  ${c.items.map(ex => `
                    <div class="g-ex-row">
                      <div>
                        <div class="g-ex-en">${ex.en}</div>
                        <div class="g-ex-cn">${ex.cn}</div>
                        ${ex.note ? `<span class="g-ex-note">★ 考点：${ex.note}</span>` : ""}
                      </div>
                      <button class="icon-btn g-speak-btn" data-text="${ex.en.replace(/"/g, "")}" title="点击朗读例句">🔊</button>
                    </div>
                  `).join("")}
                </div>
              </div>
            `;
          }
          if (c.type === "compare") {
            return `
              <div class="g-card trap full">
                <h3>${c.title}</h3>
                <div class="g-compare-list">
                  ${c.pairs.map(pr => `
                    <div class="g-cmp-row">
                      <div class="g-cmp-bad">${pr.bad}</div>
                      <div class="g-cmp-good">${pr.good}</div>
                      <div class="g-cmp-why">💡 原因：${pr.why}</div>
                    </div>
                  `).join("")}
                </div>
              </div>
            `;
          }
          if (c.type === "mini_check") {
            return `
              <div class="g-mini-check">
                <h3>${c.title}</h3>
                ${c.items.map((it, qIdx) => `
                  <div class="g-mini-q">
                    <p>${it.q}</p>
                    <button class="btn-outline btn-sm toggle-mini-ans" data-target="mini_${cIdx}_${qIdx}">👁 查看答案与解析</button>
                    <div class="g-mini-ans" id="mini_${cIdx}_${qIdx}" hidden>✅ 解析：${it.a}</div>
                  </div>
                `).join("")}
              </div>
            `;
          }
          return `
            <div class="g-card ${c.type === "mnemonic" ? "mnemonic full" : c.type === "trap" ? "trap full" : "full"}">
              <h3>${c.title}</h3>
              <ul>${c.items.map(it => `<li>${it}</li>`).join("")}</ul>
            </div>
          `;
        }).join("")}
      </div>
    `;

    const qBtn = document.getElementById("grammarQuickQuizBtn");
    if (qBtn && g.quizTopic) {
      qBtn.addEventListener("click", () => {
        const pool = window.TUTOR_DATA.quizBank.filter(q => q.topic === g.quizTopic);
        startQuizSession([...pool].sort(() => Math.random() - 0.5), false);
      });
    }
    bodyEl.querySelectorAll(".g-speak-btn").forEach(b => {
      b.addEventListener("click", () => speak(b.dataset.text));
    });
    bodyEl.querySelectorAll(".toggle-mini-ans").forEach(b => {
      b.addEventListener("click", () => {
        const el = document.getElementById(b.dataset.target);
        if (!el) return;
        el.hidden = !el.hidden;
        b.textContent = el.hidden ? "👁 查看答案与解析" : "🙈 隐藏答案";
      });
    });
  }

  // ===== Reading View (Multi-Passage Tabs) =====
  function renderReading() {
    const list = window.TUTOR_DATA.readings || [];
    const tabsEl = document.getElementById("readingTabs");
    tabsEl.innerHTML = list.map(rd => `
      <button class="g-tab ${rd.id === currentReadingId ? "active" : ""}" data-rid="${rd.id}">${rd.tabTitle}</button>
    `).join("");
    tabsEl.querySelectorAll(".g-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        currentReadingId = btn.dataset.rid;
        renderReading();
      });
    });

    const r = list.find(x => x.id === currentReadingId) || list[0];
    if (!r) return;
    const wrap = document.getElementById("readingContainer");
    wrap.innerHTML = `
      <div class="emotion-bar">
        ${r.emotions.map(e => `
          <div class="emo-step">
            <div style="font-size:11.5px;color:var(--sage);">${e.stage}</div>
            <strong>${e.emo}</strong>
            <span>${e.desc}</span>
          </div>
        `).join("")}
      </div>
      ${r.paragraphs.map((p, idx) => `
        <div class="para-card">
          <div class="para-head">
            <span class="para-badge">${r.title} · ${p.num}</span>
            <button class="btn-outline btn-sm speak-para-btn" data-pidx="${idx}">🔊 朗读本段</button>
          </div>
          <div class="para-en">${p.en}</div>
          <div class="para-cn ${hideTranslation ? "hidden-trans" : ""}"><strong>参考译文：</strong>${p.cn}</div>
          <div class="para-notes">
            <strong>★ 中考核心考点：</strong>
            <ul>${p.notes.map(n => `<li>${n}</li>`).join("")}</ul>
          </div>
        </div>
      `).join("")}
    `;
    wrap.querySelectorAll(".speak-para-btn").forEach(b => {
      b.addEventListener("click", () => speak(r.paragraphs[Number(b.dataset.pidx)].en));
    });
  }

  document.getElementById("toggleTransBtn").addEventListener("click", () => {
    hideTranslation = !hideTranslation;
    document.getElementById("toggleTransBtn").textContent = hideTranslation ? "👁 显示参考译文" : "👁 隐藏译文（课堂翻译模式）";
    renderReading();
  });
  document.getElementById("speakFullReadingBtn").addEventListener("click", () => {
    const list = window.TUTOR_DATA.readings || [];
    const r = list.find(x => x.id === currentReadingId) || list[0];
    if (!r) return;
    const full = r.paragraphs.map(p => p.en).join(" ");
    speak(full);
  });

  // ===== Quiz & Mistake Notebook =====
  let selectedQuizTopic = "all";
  document.querySelectorAll("#quizTopicChips .chip").forEach(ch => {
    ch.addEventListener("click", () => {
      document.querySelectorAll("#quizTopicChips .chip").forEach(x => x.classList.remove("active"));
      ch.classList.add("active");
      selectedQuizTopic = ch.dataset.topic;
    });
  });

  document.getElementById("startQuizBtn").addEventListener("click", () => {
    const count = Number(document.getElementById("quizCountSelect").value);
    let pool = window.TUTOR_DATA.quizBank.filter(q => selectedQuizTopic === "all" || q.topic === selectedQuizTopic);
    pool = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    startQuizSession(pool, false);
  });

  function startQuizSession(questions, isRetry) {
    if (!questions.length) {
      showToast("没有可用的题目！");
      return;
    }
    quizQueue = questions;
    quizIdx = 0;
    quizScore = 0;
    quizRetryMode = isRetry;
    document.getElementById("quizSetup").hidden = true;
    document.getElementById("quizArena").hidden = false;
    switchView("quiz");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const arena = document.getElementById("quizArena");
    if (quizIdx >= quizQueue.length) {
      const pct = Math.round((quizScore / quizQueue.length) * 100);
      arena.innerHTML = `
        <div class="quiz-card" style="text-align:center;">
          <h2 style="font-size:28px;color:var(--dark-green);margin-bottom:8px;">测评完成！得分：${quizScore} / ${quizQueue.length} (${pct}%)</h2>
          <p class="muted" style="margin-bottom:20px;">${pct >= 80 ? "太棒了！核心考点掌握非常扎实！" : "答错的题目已自动收入【自动错题本】，建议立即点击重练！"}</p>
          <div class="btn-row" style="justify-content:center;">
            <button class="btn-primary" id="backToQuizSetupBtn">再来一组测评</button>
            <button class="btn-outline" id="gotoMistakesFromQuiz">查看错题本 (${state.mistakeIds.length})</button>
          </div>
        </div>
      `;
      document.getElementById("backToQuizSetupBtn").addEventListener("click", () => {
        document.getElementById("quizSetup").hidden = false;
        arena.hidden = true;
      });
      document.getElementById("gotoMistakesFromQuiz").addEventListener("click", () => {
        document.getElementById("quizSetup").hidden = false;
        arena.hidden = true;
        switchView("mistakes");
      });
      return;
    }

    const q = quizQueue[quizIdx];
    const letters = ["A", "B", "C", "D"];
    arena.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-q-header">
          <span>${quizRetryMode ? "📌 错题重练模式" : "⚡ 实时测评"} · 第 ${quizIdx + 1} / ${quizQueue.length} 题</span>
          <span>当前得分：${quizScore}</span>
        </div>
        <div class="quiz-q-text">${q.q}</div>
        <div class="quiz-options">
          ${q.options.map((opt, i) => `<button class="opt-btn" data-idx="${i}"><strong>${letters[i]}.</strong> ${opt}</button>`).join("")}
        </div>
        <div class="quiz-explain" id="quizExplain" hidden></div>
        <div class="btn-row">
          <button class="btn-primary" id="nextQuizBtn" hidden>${quizIdx + 1 === quizQueue.length ? "查看测评报告" : "下一题 →"}</button>
          <button class="btn-outline" id="quitQuizBtn">退出测评</button>
        </div>
      </div>
    `;

    arena.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.idx);
        arena.querySelectorAll(".opt-btn").forEach(b => b.disabled = true);
        const correctBtn = arena.querySelector(`.opt-btn[data-idx="${q.ans}"]`);
        correctBtn.classList.add("correct");
        const expBox = document.getElementById("quizExplain");
        if (chosen === q.ans) {
          quizScore++;
          expBox.innerHTML = `✅ <strong>回答正确！</strong> ${q.exp}`;
          if (state.mistakeIds.includes(q.id)) {
            state.mistakeIds = state.mistakeIds.filter(id => id !== q.id);
            saveState();
            renderMistakes();
          }
        } else {
          btn.classList.add("wrong");
          expBox.innerHTML = `❌ <strong>回答有误（正确答案：${letters[q.ans]}）</strong> — ${q.exp} <br><span style="color:var(--rose);font-weight:700;">已自动加入错题本！</span>`;
          if (!state.mistakeIds.includes(q.id)) {
            state.mistakeIds.push(q.id);
            saveState();
            renderMistakes();
          }
        }
        expBox.hidden = false;
        document.getElementById("nextQuizBtn").hidden = false;
      });
    });

    document.getElementById("nextQuizBtn").addEventListener("click", () => {
      quizIdx++;
      renderQuizQuestion();
    });
    document.getElementById("quitQuizBtn").addEventListener("click", () => {
      document.getElementById("quizSetup").hidden = false;
      arena.hidden = true;
    });
  }

  function renderMistakes() {
    const wrap = document.getElementById("mistakesContainer");
    const list = window.TUTOR_DATA.quizBank.filter(q => state.mistakeIds.includes(q.id));
    if (!list.length) {
      wrap.innerHTML = `<div class="card"><p class="muted">🎉 错题本目前是空的！去“实时刷题测评”检验一下学习成果吧。</p></div>`;
      return;
    }
    const letters = ["A", "B", "C", "D"];
    wrap.innerHTML = list.map((q, i) => `
      <div class="para-card">
        <div class="para-head">
          <span class="para-badge">错题 ${i + 1}</span>
          <button class="btn-outline btn-sm remove-mistake-btn" data-id="${q.id}">✓ 标记已学会并移出</button>
        </div>
        <div class="para-en" style="font-size:15.5px;">${q.q}</div>
        <div style="font-size:13.5px;color:var(--sage);margin-bottom:8px;">
          ${q.options.map((o, idx) => `${letters[idx]}. ${o}`).join(" &nbsp;&nbsp; ")}
        </div>
        <div class="para-notes"><strong>正确答案：${letters[q.ans]}</strong> — ${q.exp}</div>
      </div>
    `).join("");

    wrap.querySelectorAll(".remove-mistake-btn").forEach(b => {
      b.addEventListener("click", () => {
        state.mistakeIds = state.mistakeIds.filter(id => id !== b.dataset.id);
        saveState();
        renderMistakes();
        showToast("已从错题本移出");
      });
    });
  }

  document.getElementById("retryMistakesBtn").addEventListener("click", () => {
    const list = window.TUTOR_DATA.quizBank.filter(q => state.mistakeIds.includes(q.id));
    if (!list.length) { showToast("错题本为空，无需重练！"); return; }
    startQuizSession(list, true);
  });
  document.getElementById("clearMistakesBtn").addEventListener("click", () => {
    state.mistakeIds = [];
    saveState();
    renderMistakes();
    showToast("错题本已清空");
  });

  // ===== Teacher Workspace =====
  function renderNotes() {
    const wrap = document.getElementById("savedNotesList");
    if (!state.notes.length) {
      wrap.innerHTML = `<p class="muted">暂无保存的课堂记录。</p>`;
      return;
    }
    wrap.innerHTML = state.notes.map((n, idx) => `
      <div class="note-item">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <strong>${n.date} · ${n.student || "同学"} · ${n.topic}</strong>
          <button class="icon-btn del-note-btn" data-idx="${idx}" style="padding:1px 7px;font-size:11px;">删除</button>
        </div>
        <div><strong>课堂点评：</strong>${n.strength || "无"}</div>
        <div><strong>课后作业：</strong>${(n.homework || "无").replace(/\n/g, " / ")}</div>
      </div>
    `).join("");
    wrap.querySelectorAll(".del-note-btn").forEach(b => {
      b.addEventListener("click", () => {
        state.notes.splice(Number(b.dataset.idx), 1);
        saveState();
        renderNotes();
      });
    });
  }

  document.getElementById("saveNoteBtn").addEventListener("click", () => {
    const student = document.getElementById("noteStudent").value.trim();
    const topic = document.getElementById("noteTopic").value.trim();
    const strength = document.getElementById("noteStrength").value.trim();
    const homework = document.getElementById("noteHomework").value.trim();
    if (!topic) { showToast("请填写本节授课主题"); return; }
    state.notes.unshift({
      date: new Date().toISOString().slice(0, 10),
      student, topic, strength, homework
    });
    saveState();
    renderNotes();
    showToast("课堂记录已保存！");
  });

  document.getElementById("copyWechatBtn").addEventListener("click", () => {
    const student = document.getElementById("noteStudent").value.trim() || "同学";
    const topic = document.getElementById("noteTopic").value.trim() || "英语家教课程";
    const strength = document.getElementById("noteStrength").value.trim() || "本节课积极配合，重点已梳理完毕。";
    const homework = document.getElementById("noteHomework").value.trim() || "复习今日单词与语法考点。";
    const text = `【英语家教课堂反馈】\n👤 学生：${student}\n📚 本节主题：${topic}\n✨ 课堂点评：${strength}\n📝 课后作业：\n${homework}`;
    navigator.clipboard?.writeText(text).then(
      () => showToast("已复制家长反馈文本，可直接粘贴发微信！"),
      () => showToast("复制失败，请手动复制文本框内容")
    );
  });

  document.getElementById("addCustomWordBtn").addEventListener("click", () => {
    const word = document.getElementById("newWordText").value.trim();
    const meaning = document.getElementById("newWordMeaning").value.trim();
    if (!word || !meaning) { showToast("请填写英文单词和中文释义"); return; }
    const newObj = {
      id: "cw_" + Date.now(),
      lesson: "custom",
      word,
      ipa: document.getElementById("newWordIpa").value.trim() || "/.../",
      meaning,
      phrases: document.getElementById("newWordPhrases").value.split(/[;；]/).map(s => s.trim()).filter(Boolean),
      example: document.getElementById("newWordExample").value.trim() || `We should learn the word "${word}" well.`,
      exam: document.getElementById("newWordExam").value.trim() || "教师随堂补充核心词汇。"
    };
    if (!newObj.phrases.length) newObj.phrases = [word];
    state.customWords.push(newObj);
    saveState();
    renderVocab();
    ["newWordText","newWordIpa","newWordMeaning","newWordPhrases","newWordExample","newWordExam"].forEach(id => {
      document.getElementById(id).value = "";
    });
    showToast(`已成功添加新词 “${word}” 到词汇库！`);
  });

  // ===== Export / Import JSON Backup =====
  document.getElementById("exportDataBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `英语家教平台备份_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("备份文件已导出！");
  });

  document.getElementById("importDataInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...defaultState, ...parsed };
        saveState();
        renderVocab();
        renderMistakes();
        renderNotes();
        showToast("备份数据导入成功！");
      } catch {
        showToast("导入失败：JSON 格式无效");
      }
    };
    reader.readAsText(file);
  });

  // ===== Init =====
  updateStats();
  renderTimeline();
  renderVocab();
  renderGrammar();
  renderReading();
  renderMistakes();
  renderNotes();
})();
