(function () {
  "use strict";

  const STORAGE_KEYS = {
    state: "sdev117_study_state_v1",
    customModules: "sdev117_custom_modules_v1",
    notes: "sdev117_source_notes_v1"
  };

  const DEFAULT_STATE = {
    theme: "dark",
    activeView: "learn",
    activeStudyTab: "flashcards",
    selectedConceptId: null,
    conceptStatus: {},
    conceptChecks: {},
    labExplored: {},
    codePracticeDone: {},
    codeDrafts: {},
    inlineCheckDone: {},
    learnDisplayMode: "guided",
    flashcardStatus: {},
    missedQuizIds: [],
    studyModuleFilters: [],
    studyLearnedOnly: false
  };

  let state = loadState();
  let customBundles = loadCustomBundles();

  const ui = {
    conceptSearch: "",
    statusFilter: "all",
    explainStepIndex: 0,
    termRecallMode: false,
    revealedTerms: {},
    knownTerms: {},
    codePracticeChecked: false,
    codePracticeOutput: null,
    codePracticeHints: {},
    inlineCheckScope: "concept",
    inlineCheckIds: [],
    inlineOptionOrder: {},
    inlineCheckIndex: 0,
    inlineCheckAnswered: false,
    inlineCheckResult: null,
    labTimers: [],
    fcFilter: "all",
    fcDeckIds: [],
    fcIndex: 0,
    fcFlipped: false,
    quizTypeFilter: "all",
    quizIds: [],
    quizOptionOrder: {},
    quizIndex: 0,
    quizAnswered: false,
    quizLastResult: null,
    quizScore: 0,
    quizCompleted: false,
    reviewIndex: 0,
    reviewFlipped: false,
    reviewQuizAnswered: false,
    reviewQuizResult: null,
    toastTimer: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.state);
      if (!raw) {
        return cloneObject(DEFAULT_STATE);
      }
      const parsed = JSON.parse(raw);
      let migratedFilters = [];
      if (Array.isArray(parsed.studyModuleFilters)) {
        migratedFilters = parsed.studyModuleFilters.filter(function (id) { return typeof id === "string" && id && id !== "all"; });
      } else if (typeof parsed.studyModuleFilter === "string" && parsed.studyModuleFilter && parsed.studyModuleFilter !== "all") {
        migratedFilters = [parsed.studyModuleFilter];
      }
      return Object.assign(cloneObject(DEFAULT_STATE), parsed, {
        conceptStatus: parsed.conceptStatus && typeof parsed.conceptStatus === "object" ? parsed.conceptStatus : {},
        conceptChecks: parsed.conceptChecks && typeof parsed.conceptChecks === "object" ? parsed.conceptChecks : {},
        labExplored: parsed.labExplored && typeof parsed.labExplored === "object" ? parsed.labExplored : {},
        codePracticeDone: parsed.codePracticeDone && typeof parsed.codePracticeDone === "object" ? parsed.codePracticeDone : {},
        codeDrafts: parsed.codeDrafts && typeof parsed.codeDrafts === "object" ? parsed.codeDrafts : {},
        inlineCheckDone: parsed.inlineCheckDone && typeof parsed.inlineCheckDone === "object" ? parsed.inlineCheckDone : {},
        flashcardStatus: parsed.flashcardStatus && typeof parsed.flashcardStatus === "object" ? parsed.flashcardStatus : {},
        missedQuizIds: Array.isArray(parsed.missedQuizIds) ? parsed.missedQuizIds : [],
        studyModuleFilters: migratedFilters
      });
    } catch (err) {
      return cloneObject(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(state));
    } catch (err) {
      showToast("Could not save progress to localStorage.");
    }
  }

  function loadCustomBundles() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.customModules);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCustomBundles() {
    try {
      localStorage.setItem(STORAGE_KEYS.customModules, JSON.stringify(customBundles));
    } catch (err) {
      showToast("Could not save custom modules to localStorage.");
    }
  }

  function cloneObject(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getCatalog() {
    const base = window.STUDY_DATA || { sources: [], modules: [], concepts: [], flashcards: [], quiz: [] };
    const sources = base.sources.slice();
    const modules = base.modules.slice();
    const concepts = base.concepts.slice();
    const flashcards = base.flashcards.slice();
    const quiz = base.quiz.slice();
    const codePractice = Object.assign({}, base.codePractice || {});

    customBundles.forEach(function (bundle) {
      if (bundle.source) {
        sources.push(bundle.source);
      }
      if (bundle.module) {
        modules.push(bundle.module);
      }
      if (Array.isArray(bundle.concepts)) {
        bundle.concepts.forEach(function (c) {
          concepts.push(c);
          if (c.codePractice) {
            codePractice[c.id] = c.codePractice;
          }
        });
      }
      if (Array.isArray(bundle.flashcards)) {
        bundle.flashcards.forEach(function (f) { flashcards.push(f); });
      }
      if (Array.isArray(bundle.quiz)) {
        bundle.quiz.forEach(function (q) { quiz.push(q); });
      }
    });

    modules.sort(function (a, b) {
      return (a.order || 999) - (b.order || 999);
    });

    return {
      sources: sources,
      modules: modules,
      concepts: concepts,
      flashcards: flashcards,
      quiz: quiz,
      codePractice: codePractice
    };
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getConceptStatus(conceptId) {
    return state.conceptStatus[conceptId] || "not-started";
  }

  function formatStatusLabel(status) {
    if (status === "learned") return "Learned";
    if (status === "in-progress") return "In Progress";
    return "Not Started";
  }

  function getFlashcardStatus(cardId) {
    return state.flashcardStatus[cardId] || "unseen";
  }

  function getModuleById(catalog, moduleId) {
    return catalog.modules.find(function (m) { return m.id === moduleId; }) || null;
  }

  function showToast(message) {
    const toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    if (ui.toastTimer) {
      clearTimeout(ui.toastTimer);
    }
    ui.toastTimer = setTimeout(function () {
      toastEl.classList.add("hidden");
    }, 2600);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const sunIcon = document.getElementById("theme-icon-sun");
    const moonIcon = document.getElementById("theme-icon-moon");
    if (sunIcon && moonIcon) {
      if (state.theme === "dark") {
        sunIcon.classList.remove("hidden");
        moonIcon.classList.add("hidden");
      } else {
        sunIcon.classList.add("hidden");
        moonIcon.classList.remove("hidden");
      }
    }
  }

  function ensureValidSelectedConcept(catalog) {
    if (!catalog.concepts.length) {
      state.selectedConceptId = null;
      return;
    }
    const exists = catalog.concepts.some(function (c) { return c.id === state.selectedConceptId; });
    if (!exists) {
      state.selectedConceptId = catalog.concepts[0].id;
    }
    if (getConceptStatus(state.selectedConceptId) === "not-started") {
      state.conceptStatus[state.selectedConceptId] = "in-progress";
      saveState();
    }
  }

  function matchesStudyModuleFilter(moduleId) {
    return !state.studyModuleFilters.length || state.studyModuleFilters.indexOf(moduleId) !== -1;
  }

  function getReviewQueue(catalog, applyModuleFilter) {
    const queue = [];
    catalog.flashcards.forEach(function (card) {
      if (getFlashcardStatus(card.id) === "still-learning") {
        if (!applyModuleFilter || matchesStudyModuleFilter(card.moduleId)) {
          queue.push({ kind: "flashcard", id: card.id, item: card });
        }
      }
    });
    state.missedQuizIds.forEach(function (qId) {
      const q = catalog.quiz.find(function (item) { return item.id === qId; });
      if (q) {
        if (!applyModuleFilter || matchesStudyModuleFilter(q.moduleId)) {
          queue.push({ kind: "quiz", id: q.id, item: q });
        }
      }
    });
    return queue;
  }

  function updateGlobalProgress() {
    const catalog = getCatalog();
    const total = catalog.concepts.length;
    const learned = catalog.concepts.filter(function (c) {
      return getConceptStatus(c.id) === "learned";
    }).length;
    const pct = total ? Math.round((learned / total) * 100) : 0;

    const headerText = document.getElementById("header-progress-text");
    const headerFill = document.getElementById("header-progress-fill");
    const sidebarPct = document.getElementById("sidebar-progress-pct");
    const sidebarFill = document.getElementById("sidebar-progress-fill");

    if (headerText) headerText.textContent = learned + " / " + total + " Learned";
    if (headerFill) headerFill.style.width = pct + "%";
    if (sidebarPct) sidebarPct.textContent = pct + "%";
    if (sidebarFill) sidebarFill.style.width = pct + "%";

    const totalMissed = getReviewQueue(catalog, false).length;
    const navBadge = document.getElementById("nav-missed-badge");
    if (navBadge) {
      navBadge.textContent = String(totalMissed);
      navBadge.classList.toggle("hidden", totalMissed === 0);
    }
  }

  function clearLabTimers() {
    ui.labTimers.forEach(function (entry) {
      if (entry.kind === "interval") clearInterval(entry.id);
      else clearTimeout(entry.id);
    });
    ui.labTimers = [];
  }

  function registerLabInterval(fn, ms) {
    const id = setInterval(fn, ms);
    ui.labTimers.push({ kind: "interval", id: id });
    return id;
  }

  function registerLabTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    ui.labTimers.push({ kind: "timeout", id: id });
    return id;
  }

  function switchView(viewName) {
    clearLabTimers();
    state.activeView = viewName;
    saveState();

    document.querySelectorAll(".view-section").forEach(function (sec) {
      sec.classList.toggle("active", sec.id === "view-" + viewName);
    });
    document.querySelectorAll(".nav-pill[data-view]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    closeMobileSidebar();

    if (viewName === "learn") {
      renderLearnView();
    } else if (viewName === "study") {
      renderStudyView();
    } else if (viewName === "sources") {
      renderSourcesView();
    }
  }

  function openMobileSidebar() {
    const sidebar = document.getElementById("topic-sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    const toggle = document.getElementById("sidebar-toggle");
    if (sidebar) sidebar.classList.add("open");
    if (backdrop) backdrop.classList.remove("hidden");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById("topic-sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    const toggle = document.getElementById("sidebar-toggle");
    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.add("hidden");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function resetConceptInteractiveState() {
    clearLabTimers();
    ui.explainStepIndex = 0;
    ui.termRecallMode = false;
    ui.revealedTerms = {};
    ui.knownTerms = {};
    ui.codePracticeChecked = false;
    ui.codePracticeOutput = null;
    ui.codePracticeHints = {};
    ui.inlineCheckScope = "concept";
    ui.inlineCheckIds = [];
    ui.inlineOptionOrder = {};
    ui.inlineCheckIndex = 0;
    ui.inlineCheckAnswered = false;
    ui.inlineCheckResult = null;
  }

  function selectConcept(conceptId) {
    resetConceptInteractiveState();
    state.selectedConceptId = conceptId;
    if (getConceptStatus(conceptId) === "not-started") {
      state.conceptStatus[conceptId] = "in-progress";
    }
    saveState();
    closeMobileSidebar();
    renderLearnView();
    updateGlobalProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderLearnView() {
    const catalog = getCatalog();
    ensureValidSelectedConcept(catalog);
    updateGlobalProgress();
    renderSidebar(catalog);
    renderConceptDetail(catalog);
  }

  function renderSidebar(catalog) {
    const container = document.getElementById("sidebar-module-list");
    if (!container) return;

    const query = ui.conceptSearch.trim().toLowerCase();
    let html = "";
    let visibleCount = 0;

    catalog.modules.forEach(function (mod) {
      const modConcepts = catalog.concepts.filter(function (c) {
        if (c.moduleId !== mod.id) return false;
        const st = getConceptStatus(c.id);
        if (ui.statusFilter !== "all" && st !== ui.statusFilter) return false;
        if (!query) return true;
        const haystack = [
          c.title,
          c.summary,
          mod.title,
          (c.keyTerms || []).map(function (t) { return t.term + " " + t.definition; }).join(" ")
        ].join(" ").toLowerCase();
        return haystack.indexOf(query) !== -1;
      });

      if (!modConcepts.length) return;
      visibleCount += modConcepts.length;

      const modLearned = modConcepts.filter(function (c) {
        return getConceptStatus(c.id) === "learned";
      }).length;

      html += "<div class=\"sidebar-module-group\">";
      html += "<div class=\"sidebar-module-heading\"><span>" + escapeHtml(mod.order + ". " + mod.title) + "</span><span>" + modLearned + "/" + modConcepts.length + "</span></div>";

      modConcepts.forEach(function (concept) {
        const st = getConceptStatus(concept.id);
        const isActive = concept.id === state.selectedConceptId;
        html += "<button type=\"button\" class=\"concept-nav-item" + (isActive ? " active" : "") + "\" data-concept-id=\"" + escapeHtml(concept.id) + "\">";
        html += "<span class=\"concept-nav-title\">" + escapeHtml(concept.title) + "</span>";
        html += "<span class=\"status-dot status-" + st + "\" title=\"" + escapeHtml(formatStatusLabel(st)) + "\"></span>";
        html += "</button>";
      });

      html += "</div>";
    });

    if (!visibleCount) {
      html = "<p class=\"muted-text small-text\" style=\"padding: 1rem 0.6rem;\">No concepts match the current filter.</p>";
    }

    container.innerHTML = html;
  }

  function getConceptCheckedIndexes(conceptId) {
    const arr = state.conceptChecks[conceptId];
    return Array.isArray(arr) ? arr : [];
  }

  function updateConceptProgressStrip(catalog, concept) {
    const strip = document.getElementById("lesson-progress-strip");
    if (!strip || !concept) return;

    const totalExp = Array.isArray(concept.explanations) ? concept.explanations.length : 0;
    const checkedExp = getConceptCheckedIndexes(concept.id).length;
    const expDone = totalExp === 0 || checkedExp >= totalExp;
    const labDone = Boolean(state.labExplored[concept.id]);
    const hasCodeBox = Boolean(catalog.codePractice && catalog.codePractice[concept.id]);
    const codeDone = !hasCodeBox || Boolean(state.codePracticeDone[concept.id]);
    const linkedQuiz = catalog.quiz.filter(function (q) { return q.conceptId === concept.id; });
    const hasQuiz = linkedQuiz.length > 0;
    const checkDone = !hasQuiz || Boolean(state.inlineCheckDone[concept.id]);

    const totalTasks = (totalExp > 0 ? 1 : 0) + 1 + (hasCodeBox ? 1 : 0) + (hasQuiz ? 1 : 0);
    const doneTasks = (totalExp > 0 && expDone ? 1 : 0) + (labDone ? 1 : 0) + (hasCodeBox && codeDone ? 1 : 0) + (hasQuiz && checkDone ? 1 : 0);
    const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 100;

    let html = "<div class=\"lesson-progress-top\">";
    html += "<span>Interactive Concept Mastery: " + doneTasks + " of " + totalTasks + " activities completed</span>";
    html += "<span class=\"pct-pill\">" + pct + "%</span>";
    html += "</div>";
    html += "<div class=\"progress-track\"><div class=\"progress-fill\" style=\"width:" + pct + "%;\"></div></div>";
    html += "<div class=\"lesson-step-pills\">";
    if (totalExp > 0) {
      html += "<button type=\"button\" class=\"step-pill-btn" + (expDone ? " done" : "") + "\" data-scroll-section=\"section-explanations\">" + (expDone ? "✓ " : "1. ") + "Read &amp; Check (" + checkedExp + "/" + totalExp + ")</button>";
    }
    html += "<button type=\"button\" class=\"step-pill-btn\" data-scroll-section=\"section-terms\">Term Recall</button>";
    html += "<button type=\"button\" class=\"step-pill-btn" + (labDone ? " done" : "") + "\" data-scroll-section=\"section-lab\">" + (labDone ? "✓ " : "2. ") + "Interactive Lab</button>";
    if (hasCodeBox) {
      html += "<button type=\"button\" class=\"step-pill-btn" + (codeDone ? " done" : "") + "\" data-scroll-section=\"section-code-practice\">" + (codeDone ? "✓ " : "3. ") + "Code Box</button>";
    }
    if (hasQuiz) {
      html += "<button type=\"button\" class=\"step-pill-btn" + (checkDone ? " done" : "") + "\" data-scroll-section=\"section-inline-check\">" + (checkDone ? "✓ " : (hasCodeBox ? "4. " : "3. ")) + "Quick Check</button>";
    }
    html += "</div>";
    strip.innerHTML = html;
  }

  function markLabExplored(conceptId) {
    if (!state.labExplored[conceptId]) {
      state.labExplored[conceptId] = true;
      saveState();
      const catalog = getCatalog();
      const concept = catalog.concepts.find(function (c) { return c.id === conceptId; });
      if (concept) {
        updateConceptProgressStrip(catalog, concept);
      }
    }
  }

  function renderExplanationsBlock(concept) {
    const mount = document.getElementById("explanations-mount");
    if (!mount || !Array.isArray(concept.explanations) || !concept.explanations.length) return;

    const checked = getConceptCheckedIndexes(concept.id);
    const total = concept.explanations.length;
    if (ui.explainStepIndex >= total) ui.explainStepIndex = 0;
    const isGuided = state.learnDisplayMode !== "all";

    let html = "";
    const indicesToRender = isGuided ? [ui.explainStepIndex] : concept.explanations.map(function (_, i) { return i; });

    html += "<div class=\"explanation-stack\">";
    indicesToRender.forEach(function (idx) {
      const block = concept.explanations[idx];
      const isChecked = checked.indexOf(idx) !== -1;
      html += "<div class=\"explanation-card" + (isChecked ? " checked-card" : "") + "\">";
      html += "<h3><span>" + (idx + 1) + ". " + escapeHtml(block.heading) + "</span>";
      if (block.citation) {
        html += "<span class=\"citation-pill\">" + escapeHtml(block.citation) + "</span>";
      }
      html += "</h3>";
      if (block.body) {
        html += "<p>" + escapeHtml(block.body) + "</p>";
      }
      if (Array.isArray(block.bullets) && block.bullets.length) {
        html += "<ul>";
        block.bullets.forEach(function (item) {
          html += "<li>" + escapeHtml(item) + "</li>";
        });
        html += "</ul>";
      }
      html += "<div class=\"explanation-card-footer\">";
      html += "<span class=\"muted-text small-text\">Part " + (idx + 1) + " of " + total + "</span>";
      html += "<button type=\"button\" class=\"check-toggle-btn" + (isChecked ? " checked" : "") + "\" data-toggle-explain=\"" + idx + "\">" + (isChecked ? "✓ Understood" : "Mark Understood") + "</button>";
      html += "</div></div>";
    });
    html += "</div>";

    if (isGuided && total > 1) {
      html += "<div class=\"stepper-nav-row\">";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"explain-prev-btn\"" + (ui.explainStepIndex <= 0 ? " disabled" : "") + ">Previous Point</button>";
      html += "<div class=\"stepper-dots\">";
      for (let i = 0; i < total; i += 1) {
        const dotCls = i === ui.explainStepIndex ? " active" : (checked.indexOf(i) !== -1 ? " done" : "");
        html += "<button type=\"button\" class=\"stepper-dot" + dotCls + "\" data-explain-step=\"" + i + "\" aria-label=\"Go to point " + (i + 1) + "\"></button>";
      }
      html += "</div>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"explain-next-btn\"" + (ui.explainStepIndex >= total - 1 ? " disabled" : "") + ">Next Point</button>";
      html += "</div>";
    }

    mount.innerHTML = html;

    document.querySelectorAll("[data-learn-mode]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.learnMode === (isGuided ? "guided" : "all"));
    });
  }

  function renderTermsBlock(concept) {
    const mount = document.getElementById("terms-mount");
    const toggleBtn = document.getElementById("btn-toggle-term-recall");
    if (!mount || !Array.isArray(concept.keyTerms) || !concept.keyTerms.length) return;

    if (toggleBtn) {
      toggleBtn.textContent = ui.termRecallMode ? "Exit Recall Mode" : "Test Recall (Hide Definitions)";
      toggleBtn.classList.toggle("btn-primary", ui.termRecallMode);
      toggleBtn.classList.toggle("btn-secondary", !ui.termRecallMode);
    }

    let html = "<div class=\"terms-grid\">";
    concept.keyTerms.forEach(function (kt, idx) {
      const isHidden = ui.termRecallMode && !ui.revealedTerms[idx];
      const isKnown = Boolean(ui.knownTerms[idx]);
      const cardCls = "term-card" + (ui.termRecallMode ? " recall-mode" : "") + (isHidden ? " recall-hidden" : "") + (isKnown ? " term-known" : "");
      html += "<div class=\"" + cardCls + "\" data-term-card=\"" + idx + "\">";
      html += "<div class=\"term-header\"><span class=\"term-name\">" + escapeHtml(kt.term) + "</span>";
      if (kt.citation) {
        html += "<span class=\"citation-pill\">" + escapeHtml(kt.citation) + "</span>";
      }
      html += "</div>";
      html += "<p class=\"term-def\">" + escapeHtml(kt.definition) + "</p>";
      if (kt.syntax) {
        html += "<div class=\"term-syntax\">" + escapeHtml(kt.syntax) + "</div>";
      }
      if (ui.termRecallMode) {
        html += "<div class=\"term-recall-bar\">";
        html += "<span>" + (isHidden ? "Click card to reveal" : "Click card to blur again") + "</span>";
        html += "<button type=\"button\" class=\"check-toggle-btn" + (isKnown ? " checked" : "") + "\" data-term-known=\"" + idx + "\">" + (isKnown ? "✓ Got it" : "Got it") + "</button>";
        html += "</div>";
      }
      html += "</div>";
    });
    html += "</div>";

    mount.innerHTML = html;
  }

  function getInlineCheckPool(catalog, concept) {
    if (ui.inlineCheckScope === "module") {
      return catalog.quiz.filter(function (q) { return q.moduleId === concept.moduleId; });
    }
    return catalog.quiz.filter(function (q) { return q.conceptId === concept.id; });
  }

  function syncInlineCheckDeck(catalog, concept, forceReset) {
    const pool = getInlineCheckPool(catalog, concept);
    const poolIds = pool.map(function (q) { return q.id; });
    const sameSet = !forceReset && ui.inlineCheckIds.length === poolIds.length && ui.inlineCheckIds.every(function (id) {
      return poolIds.indexOf(id) !== -1;
    });
    if (!sameSet) {
      ui.inlineCheckIds = poolIds;
      ui.inlineCheckIndex = 0;
      ui.inlineCheckAnswered = false;
      ui.inlineCheckResult = null;
    }
    return ui.inlineCheckIds
      .map(function (id) { return catalog.quiz.find(function (q) { return q.id === id; }); })
      .filter(Boolean);
  }

  function getOptionDisplayOrder(orderMap, q) {
    if (!q || q.type !== "mcq" || !Array.isArray(q.options)) return [];
    const saved = orderMap[q.id];
    if (Array.isArray(saved) && saved.length === q.options.length) {
      return saved;
    }
    return q.options.map(function (_, i) { return i; });
  }

  function shuffleOptionOrderMap(orderMap, questions) {
    questions.forEach(function (q) {
      if (q && q.type === "mcq" && Array.isArray(q.options) && q.options.length > 1) {
        const indices = q.options.map(function (_, i) { return i; });
        const prev = orderMap[q.id] || indices;
        let next = shuffleArray(indices);
        if (next.join(",") === prev.join(",")) {
          next = next.slice(1).concat(next[0]);
        }
        orderMap[q.id] = next;
      }
    });
  }

  function renderInlineCheckBlock(catalog, concept) {
    const mount = document.getElementById("inline-check-mount");
    if (!mount) return;
    const linked = syncInlineCheckDeck(catalog, concept, false);
    if (!linked.length) return;

    document.querySelectorAll("[data-inline-scope]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.inlineScope === ui.inlineCheckScope);
    });

    if (ui.inlineCheckIndex >= linked.length) ui.inlineCheckIndex = 0;
    const q = linked[ui.inlineCheckIndex];

    let html = "<div class=\"inline-check-card\">";
    html += "<div class=\"inline-check-header\">";
    const typeLabel = q.type === "mcq" ? "Multiple Choice Check" : q.type === "code" ? "Coding Problem" : "Short Answer Check";
    html += "<span class=\"module-tag\">" + typeLabel + " · " + (ui.inlineCheckIndex + 1) + " of " + linked.length + "</span>";
    if (state.inlineCheckDone[concept.id]) {
      html += "<span class=\"status-badge learned\">✓ Passed</span>";
    }
    html += "</div>";
    html += "<p class=\"quiz-question-text\" style=\"margin-top:0.2rem;\">" + escapeHtml(q.prompt) + "</p>";
    if (q.code) {
      html += "<pre class=\"quiz-code\"><code>" + escapeHtml(q.code) + "</code></pre>";
    }

    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D", "E"];
      const optOrder = getOptionDisplayOrder(ui.inlineOptionOrder, q);
      html += "<div class=\"quiz-options\">";
      optOrder.forEach(function (origIdx, displayPos) {
        const opt = q.options[origIdx];
        let extra = "";
        if (ui.inlineCheckAnswered && ui.inlineCheckResult) {
          if (origIdx === q.correctIndex) extra = " selected-correct";
          else if (origIdx === ui.inlineCheckResult.selectedIndex && !ui.inlineCheckResult.isCorrect) extra = " selected-wrong";
        }
        html += "<button type=\"button\" class=\"quiz-option-btn" + extra + "\" data-inline-option=\"" + origIdx + "\"" + (ui.inlineCheckAnswered ? " disabled" : "") + ">";
        html += "<span class=\"option-letter\">" + (letters[displayPos] || displayPos + 1) + "</span>";
        html += "<span>" + escapeHtml(opt) + "</span>";
        html += "</button>";
      });
      html += "</div>";
    } else if (q.type === "code") {
      const prevCode = ui.inlineCheckResult && ui.inlineCheckResult.userText ? ui.inlineCheckResult.userText : "";
      html += "<form id=\"inline-code-form\">";
      html += "<div class=\"code-editor-shell\">";
      html += "<div class=\"code-editor-bar\"><span>solution.js (Tab inserts 2 spaces)</span><span>Live test runner</span></div>";
      html += "<textarea id=\"inline-code-input\" class=\"code-editor-textarea\" spellcheck=\"false\" placeholder=\"" + escapeHtml(q.placeholder || "Write your JavaScript solution here...") + "\"" + (ui.inlineCheckAnswered ? " disabled" : "") + ">" + escapeHtml(prevCode) + "</textarea>";
      html += "</div>";
      html += "<button type=\"submit\" class=\"btn btn-primary btn-sm\"" + (ui.inlineCheckAnswered ? " disabled" : "") + ">Run &amp; Check Code</button>";
      html += "</form>";
    } else {
      const prevText = ui.inlineCheckResult && ui.inlineCheckResult.userText ? ui.inlineCheckResult.userText : "";
      html += "<form id=\"inline-short-form\" class=\"short-answer-form\">";
      html += "<input type=\"text\" id=\"inline-short-input\" class=\"text-input\" placeholder=\"" + escapeHtml(q.placeholder || "Type your answer...") + "\" value=\"" + escapeHtml(prevText) + "\" autocomplete=\"off\"" + (ui.inlineCheckAnswered ? " disabled" : "") + ">";
      html += "<button type=\"submit\" class=\"btn btn-primary\"" + (ui.inlineCheckAnswered ? " disabled" : "") + ">Check Answer</button>";
      html += "</form>";
    }

    if (ui.inlineCheckAnswered && ui.inlineCheckResult) {
      const cls = ui.inlineCheckResult.isCorrect ? "correct" : "incorrect";
      const title = ui.inlineCheckResult.isCorrect
        ? "Nice! You nailed this concept."
        : "Added to Missed-Concept Review." + (q.type === "short" ? " Expected: " + q.displayAnswer : "");
      html += "<div class=\"feedback-box " + cls + "\">";
      html += "<div class=\"feedback-title\">" + escapeHtml(title) + "</div>";
      html += "<p class=\"feedback-body\">" + escapeHtml(q.explanation) + "</p>";
      html += "<span class=\"citation-pill\">Source Reference: " + escapeHtml(q.citation) + "</span>";
      if (q.type === "code") {
        html += renderCodeChecksHtml(ui.inlineCheckResult, q.solution);
      }
      html += "</div>";
    }

    html += "<div class=\"quiz-actions-row\">";
    if (ui.inlineCheckAnswered) {
      html += "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"inline-retry-btn\">Try Again</button>";
    } else {
      html += "<span class=\"muted-text small-text\">Synced directly with Missed-Concept Review</span>";
    }
    if (linked.length > 1) {
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"inline-next-q-btn\">Next Check Question (" + ((ui.inlineCheckIndex + 1) % linked.length + 1) + "/" + linked.length + ")</button>";
    }
    html += "</div></div>";

    mount.innerHTML = html;
  }

  function formatConsoleArg(arg) {
    if (typeof arg === "string") return arg;
    if (arg === undefined) return "undefined";
    if (arg === null) return "null";
    if (typeof arg === "object") {
      try { return JSON.stringify(arg); } catch (err) { return String(arg); }
    }
    return String(arg);
  }

  function runSandboxedJs(userCode, preloadedCode) {
    const logs = [];
    const mockConsole = {
      log: function () {
        const parts = [];
        for (let i = 0; i < arguments.length; i += 1) {
          parts.push(formatConsoleArg(arguments[i]));
        }
        logs.push(parts.join(" "));
      }
    };
    const combined = (preloadedCode ? preloadedCode + "\n" : "") + userCode;
    try {
      const fn = new Function("console", "\"use strict\";\n" + combined);
      fn(mockConsole);
      return { ok: true, logs: logs, error: null };
    } catch (err) {
      return { ok: false, logs: logs, error: err.name + ": " + err.message };
    }
  }

  function evaluatePracticeSteps(exercise, code) {
    const src = String(code || "");
    return (exercise.steps || []).map(function (step) {
      let passed = false;
      try {
        passed = new RegExp(step.pattern, "m").test(src);
      } catch (err) {
        passed = false;
      }
      return passed;
    });
  }

  function updateCodePracticeStepsOnly(exercise, code) {
    const results = evaluatePracticeSteps(exercise, code);
    const items = document.querySelectorAll("#code-practice-steps .code-step-item");
    items.forEach(function (el, idx) {
      const passed = results[idx];
      const numEl = el.querySelector(".code-step-num");
      el.classList.toggle("step-pass", passed);
      el.classList.toggle("step-fail", ui.codePracticeChecked && !passed);
      if (numEl) {
        numEl.textContent = passed ? "✓" : String(idx + 1);
      }
    });
    const countPill = document.getElementById("code-practice-step-pill");
    if (countPill) {
      const done = results.filter(Boolean).length;
      countPill.textContent = done + " / " + results.length + " Steps Matched";
    }
    return results;
  }

  function renderCodePracticeBlock(catalog, concept) {
    const mount = document.getElementById("code-practice-mount");
    if (!mount || !concept) return;
    const exercise = catalog.codePractice ? catalog.codePractice[concept.id] : null;
    if (!exercise) return;

    const draft = state.codeDrafts[concept.id] || "";
    const stepMatches = evaluatePracticeSteps(exercise, draft);
    const passedCount = stepMatches.filter(Boolean).length;

    let html = "<div class=\"code-practice-card\">";
    html += "<div class=\"lab-header\">";
    html += "<div class=\"lab-title-group\"><span class=\"lab-kicker\">Step-by-Step Blank Coding Box</span><h3 class=\"lab-title\">" + escapeHtml(exercise.title) + "</h3></div>";
    html += "<div class=\"block-controls\">";
    html += "<span id=\"code-practice-step-pill\" class=\"pct-pill\">" + passedCount + " / " + stepMatches.length + " Steps Matched</span>";
    if (exercise.citation) {
      html += "<span class=\"citation-pill\">" + escapeHtml(exercise.citation) + "</span>";
    }
    html += "</div></div>";
    html += "<p class=\"lab-desc\">" + escapeHtml(exercise.goal) + "</p>";

    if (exercise.preloadedCode) {
      html += "<div class=\"code-context-box\"><span class=\"code-context-label\">Preloaded for You (Already Available in Scope)</span><pre><code>" + escapeHtml(exercise.preloadedCode) + "</code></pre></div>";
    }

    html += "<ol id=\"code-practice-steps\" class=\"code-steps-list\">";
    exercise.steps.forEach(function (step, idx) {
      const passed = stepMatches[idx];
      const cls = passed ? " step-pass" : (ui.codePracticeChecked ? " step-fail" : "");
      const showHint = Boolean(ui.codePracticeHints[idx]);
      html += "<li class=\"code-step-item" + cls + "\">";
      html += "<div class=\"code-step-left\">";
      html += "<span class=\"code-step-num\">" + (passed ? "✓" : String(idx + 1)) + "</span>";
      html += "<div><span>" + escapeHtml(step.instruction) + "</span>";
      if (showHint && step.hint) {
        html += "<span class=\"code-step-hint-text\">Hint: " + escapeHtml(step.hint) + "</span>";
      }
      html += "</div></div>";
      if (step.hint) {
        html += "<button type=\"button\" class=\"code-step-hint-btn\" data-practice-hint=\"" + idx + "\">" + (showHint ? "Hide Hint" : "Hint") + "</button>";
      }
      html += "</li>";
    });
    html += "</ol>";

    html += "<div class=\"code-editor-shell\">";
    html += "<div class=\"code-editor-bar\"><span>practice.js (blank coding box — Tab inserts 2 spaces)</span><span>Auto-saved locally</span></div>";
    html += "<textarea id=\"learn-code-input\" class=\"code-editor-textarea\" spellcheck=\"false\" placeholder=\"Follow Step 1 above and write your JavaScript here...\">" + escapeHtml(draft) + "</textarea>";
    html += "</div>";

    html += "<div class=\"lab-row\">";
    html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"btn-practice-run\">" + (exercise.runnable ? "Run &amp; Check Code" : "Check My Steps") + "</button>";
    html += "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"btn-practice-clear\">Clear Box</button>";
    html += "</div>";

    if (ui.codePracticeOutput) {
      const out = ui.codePracticeOutput;
      html += "<div class=\"lab-console\">";
      if (out.error) {
        html += "<span class=\"lab-console-line err\">" + escapeHtml(out.error) + "</span>";
      }
      if (out.logs && out.logs.length) {
        out.logs.forEach(function (line) {
          html += "<span class=\"lab-console-line ok\">&gt; " + escapeHtml(line) + "</span>";
        });
      }
      if (out.statusMsg) {
        html += "<span class=\"lab-console-line " + (out.allPassed ? "ok" : "warn") + "\">" + escapeHtml(out.statusMsg) + "</span>";
      }
      html += "</div>";
    }

    html += "<details class=\"code-solution-details\">";
    html += "<summary>Show Reference Solution (Strictly From Your Notes)</summary>";
    html += "<div class=\"code-solution-body\"><pre><code>" + escapeHtml(exercise.solution) + "</code></pre></div>";
    html += "</details>";
    html += "</div>";

    mount.innerHTML = html;
  }

  function renderConceptDetail(catalog) {
    clearLabTimers();
    const container = document.getElementById("concept-detail");
    if (!container) return;

    const index = catalog.concepts.findIndex(function (c) { return c.id === state.selectedConceptId; });
    const concept = index >= 0 ? catalog.concepts[index] : null;
    if (!concept) {
      container.innerHTML = "<div class=\"empty-state-card\"><h2>No Concepts Loaded</h2><p>Add a module in the Source Manager to get started.</p></div>";
      return;
    }

    const mod = getModuleById(catalog, concept.moduleId);
    const status = getConceptStatus(concept.id);
    const prevConcept = index > 0 ? catalog.concepts[index - 1] : null;
    const nextConcept = index < catalog.concepts.length - 1 ? catalog.concepts[index + 1] : null;
    const linkedQuiz = catalog.quiz.filter(function (q) { return q.conceptId === concept.id; });

    let html = "";
    html += "<header class=\"concept-hero\">";
    html += "<div class=\"concept-meta-row\">";
    html += "<span class=\"module-tag\">Module " + escapeHtml(mod ? mod.order + ": " + mod.title : "") + " · Concept " + (index + 1) + " of " + catalog.concepts.length + "</span>";
    html += "<span class=\"status-badge " + status + "\">" + escapeHtml(formatStatusLabel(status)) + "</span>";
    html += "</div>";
    html += "<h1>" + escapeHtml(concept.title) + "</h1>";
    html += "<p class=\"concept-summary\">" + escapeHtml(concept.summary) + "</p>";
    if (Array.isArray(concept.citations) && concept.citations.length) {
      html += "<div class=\"citation-row\">";
      concept.citations.forEach(function (cite) {
        html += "<span class=\"citation-pill\">Source: " + escapeHtml(cite) + "</span>";
      });
      html += "</div>";
    }
    html += "<div id=\"lesson-progress-strip\" class=\"lesson-progress-strip\"></div>";
    html += "</header>";

    if (Array.isArray(concept.explanations) && concept.explanations.length) {
      html += "<section id=\"section-explanations\" class=\"lesson-block\">";
      html += "<div class=\"block-header-row\">";
      html += "<h2 class=\"lesson-block-title\">Source-Grounded Explanation</h2>";
      html += "<div class=\"block-controls\">";
      html += "<div class=\"segmented-toggle\" role=\"group\" aria-label=\"Explanation display mode\">";
      html += "<button type=\"button\" class=\"seg-btn\" data-learn-mode=\"guided\">Guided Step-by-Step</button>";
      html += "<button type=\"button\" class=\"seg-btn\" data-learn-mode=\"all\">Show All</button>";
      html += "</div></div></div>";
      html += "<div id=\"explanations-mount\"></div>";
      html += "</section>";
    }

    if (Array.isArray(concept.keyTerms) && concept.keyTerms.length) {
      html += "<section id=\"section-terms\" class=\"lesson-block\">";
      html += "<div class=\"block-header-row\">";
      html += "<h2 class=\"lesson-block-title\">Key Terms, Rules &amp; Exact Syntax</h2>";
      html += "<div class=\"block-controls\">";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"btn-toggle-term-recall\">Test Recall (Hide Definitions)</button>";
      html += "</div></div>";
      html += "<div id=\"terms-mount\"></div>";
      html += "</section>";
    }

    html += "<section id=\"section-lab\" class=\"lesson-block\">";
    html += "<h2 class=\"lesson-block-title\">Hands-On Interactive Lab</h2>";
    html += "<div id=\"concept-lab-mount\"></div>";
    html += "</section>";

    if (catalog.codePractice && catalog.codePractice[concept.id]) {
      html += "<section id=\"section-code-practice\" class=\"lesson-block\">";
      html += "<h2 class=\"lesson-block-title\">Guided Coding Practice</h2>";
      html += "<div id=\"code-practice-mount\"></div>";
      html += "</section>";
    }

    if (Array.isArray(concept.examples) && concept.examples.length) {
      html += "<section id=\"section-examples\" class=\"lesson-block\">";
      html += "<h2 class=\"lesson-block-title\">Concrete Examples from Your Sources</h2>";
      html += "<div class=\"examples-stack\">";
      concept.examples.forEach(function (ex, exIdx) {
        html += "<div class=\"example-card\">";
        html += "<div class=\"example-header\"><span class=\"example-title\">" + escapeHtml(ex.title) + "</span>";
        html += "<div class=\"block-controls\">";
        if (ex.citation) {
          html += "<span class=\"citation-pill\">" + escapeHtml(ex.citation) + "</span>";
        }
        html += "<button type=\"button\" class=\"copy-code-btn\" data-copy-example=\"" + exIdx + "\">Copy</button>";
        html += "</div></div>";
        html += "<pre><code>" + escapeHtml(ex.code) + "</code></pre>";
        if (ex.note) {
          html += "<p class=\"example-note\">" + escapeHtml(ex.note) + "</p>";
        }
        html += "</div>";
      });
      html += "</div></section>";
    }

    if (Array.isArray(concept.guidePrompts) && concept.guidePrompts.length) {
      html += "<section class=\"lesson-block\">";
      html += "<h2 class=\"lesson-block-title\">Final Study Guide Checkpoints</h2>";
      html += "<div class=\"guide-prompts-stack\">";
      concept.guidePrompts.forEach(function (gp) {
        html += "<details class=\"guide-prompt-card\">";
        html += "<summary><span>" + escapeHtml(gp.question) + "</span></summary>";
        html += "<div class=\"guide-prompt-body\">";
        if (gp.unverifiedInSlides) {
          html += "<div class=\"unverified-note\">Not fully covered in the attached slide PDFs — verify details in your class notes.</div><p style=\"margin-top:0.65rem;\">" + escapeHtml(gp.answer) + "</p>";
        } else {
          html += "<p>" + escapeHtml(gp.answer) + "</p>";
        }
        if (gp.citation) {
          html += "<span class=\"citation-pill\">" + escapeHtml(gp.citation) + "</span>";
        }
        html += "</div></details>";
      });
      html += "</div></section>";
    }

    if (linkedQuiz.length) {
      const moduleQuizCount = catalog.quiz.filter(function (q) { return q.moduleId === concept.moduleId; }).length;
      html += "<section id=\"section-inline-check\" class=\"lesson-block\">";
      html += "<div class=\"block-header-row\">";
      html += "<h2 class=\"lesson-block-title\">Check Your Understanding</h2>";
      html += "<div class=\"block-controls\">";
      if (moduleQuizCount > linkedQuiz.length) {
        html += "<div class=\"segmented-toggle\" role=\"group\" aria-label=\"Check question scope\">";
        html += "<button type=\"button\" class=\"seg-btn\" data-inline-scope=\"concept\">This Concept (" + linkedQuiz.length + ")</button>";
        html += "<button type=\"button\" class=\"seg-btn\" data-inline-scope=\"module\">Whole Module (" + moduleQuizCount + ")</button>";
        html += "</div>";
      }
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"btn-inline-shuffle\">Shuffle Questions</button>";
      html += "</div></div>";
      html += "<div id=\"inline-check-mount\"></div>";
      html += "</section>";
    }

    html += "<footer class=\"concept-footer\">";
    html += "<button type=\"button\" class=\"btn btn-secondary\" id=\"btn-prev-concept\"" + (prevConcept ? " data-target-id=\"" + escapeHtml(prevConcept.id) + "\"" : " disabled") + ">Previous Concept</button>";
    html += "<div class=\"concept-footer-right\">";
    if (status === "learned") {
      html += "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"btn-unmark-learned\" data-concept-id=\"" + escapeHtml(concept.id) + "\">Set In Progress</button>";
    }
    html += "<button type=\"button\" class=\"btn btn-secondary\" id=\"btn-study-this-module\" data-module-id=\"" + escapeHtml(concept.moduleId) + "\">Practice Module</button>";
    if (nextConcept) {
      html += "<button type=\"button\" class=\"btn btn-primary\" id=\"btn-learn-next\" data-concept-id=\"" + escapeHtml(concept.id) + "\" data-next-id=\"" + escapeHtml(nextConcept.id) + "\">Mark as Learned &amp; Go to Next</button>";
    } else {
      html += "<button type=\"button\" class=\"btn btn-success\" id=\"btn-learn-finish\" data-concept-id=\"" + escapeHtml(concept.id) + "\">Mark as Learned &amp; Go to Study</button>";
    }
    html += "</div></footer>";

    container.innerHTML = html;

    updateConceptProgressStrip(catalog, concept);
    renderExplanationsBlock(concept);
    renderTermsBlock(concept);
    mountConceptLab(concept);
    renderCodePracticeBlock(catalog, concept);
    renderInlineCheckBlock(catalog, concept);
  }

  function mountConceptLab(concept) {
    const mount = document.getElementById("concept-lab-mount");
    if (!mount || !concept) return;

    const id = concept.id;
    if (id === "arrays-fundamentals" || id === "arrays-iteration-methods") {
      mountArraysLab(mount, concept);
    } else if (id === "objects-literals-properties" || id === "objects-methods-this" || id === "objects-nested-brackets") {
      mountObjectsLab(mount, concept);
    } else if (id === "dom-tree-selection" || id === "dom-styles-text-attrs-classes") {
      mountDomManipulationLab(mount, concept);
    } else if (id === "dom-creating-elements") {
      mountDomBuilderLab(mount, concept);
    } else if (id === "dom-traversal") {
      mountDomTraversalLab(mount, concept);
    } else if (id === "events-handlers-listeners") {
      mountEventsCompareLab(mount, concept);
    } else if (id === "events-object-default-load") {
      mountEventObjectLab(mount, concept);
    } else if (id === "events-timers-types-bubbling") {
      mountEventBubblingTimersLab(mount, concept);
    } else if (id === "async-http-fetch") {
      mountAsyncHttpLab(mount, concept);
    } else if (id === "json-format-methods") {
      mountJsonLab(mount, concept);
    } else if (id === "web-apis-keys-testing") {
      mountApiKeyLab(mount, concept);
    } else if (id === "forms-html5-reading") {
      mountFormsReadingLab(mount, concept);
    } else if (id === "forms-custom-validation") {
      mountRgbValidationLab(mount, concept);
    } else if (id === "regex-basics-special-chars" || id === "regex-classes-groups-optional") {
      mountRegexLab(mount, concept);
    } else if (id === "modern-js-es6") {
      mountEs6Lab(mount, concept);
    } else if (id === "js-tools-node-architecture") {
      mountToolsArchLab(mount, concept);
    } else {
      mountFallbackLab(mount, concept);
    }
  }

  function parseLiteralInput(raw) {
    const trimmed = String(raw || "").trim();
    if (trimmed === "true") return true;
    if (trimmed === "false") return false;
    if (trimmed !== "" && !isNaN(Number(trimmed))) return Number(trimmed);
    return trimmed;
  }

  function formatJsVal(v) {
    if (typeof v === "string") return "\"" + v + "\"";
    if (v === undefined) return "undefined";
    return String(v);
  }

  function mountArraysLab(mount, concept) {
    const isLoopFocus = concept.id === "arrays-iteration-methods";
    let items = isLoopFocus ? [1, 2, 3, 4] : [0.99, 2.59, 3.99];
    let activeIdx = -1;
    let loopIdx = -1;
    let loopMode = "forEach";
    let logs = [isLoopFocus
      ? "Loaded [1, 2, 3, 4] (Study Guide Arrays Q8). Click Step Loop or push()/pop()."
      : "Loaded prices = [0.99, 2.59, 3.99] (Study Guide Arrays Q3). Try index reassignment or push()/pop()."];

    function render() {
      const maxIdx = items.length ? items.length - 1 : "none";
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Array Lab</span><h3 class=\"lab-title\">Zero-Based Indexing, push()/pop() &amp; Loop Stepper</h3></div>";
      html += "<span class=\"citation-pill\">PDF 5 · pp. 1–10 · Study Guide Arrays</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"filter-chip\" data-arr-preset=\"prices\">prices [.99, 2.59, 3.99]</button>";
      html += "<button type=\"button\" class=\"filter-chip\" data-arr-preset=\"mixed\">Mixed Types (Q1)</button>";
      html += "<button type=\"button\" class=\"filter-chip\" data-arr-preset=\"nums\">[1, 2, 3, 4] (Q8)</button>";
      html += "</div>";
      html += "<div class=\"lab-stat-strip\">";
      html += "<span class=\"lab-stat-chip\">arr.length = " + items.length + "</span>";
      html += "<span class=\"lab-stat-chip\">valid indices: " + (items.length ? "[0, " + maxIdx + "]" : "empty") + "</span>";
      html += "<span class=\"lab-stat-chip\">typeof arr === \"" + typeof items + "\"</span>";
      html += "</div>";
      html += "<div class=\"array-cells\">";
      if (!items.length) {
        html += "<span class=\"muted-text small-text\">Array is empty ([]). Use push() to add an element.</span>";
      } else {
        items.forEach(function (val, idx) {
          html += "<div class=\"array-cell" + (idx === activeIdx ? " active-cell" : "") + "\">";
          html += "<span class=\"array-cell-idx\">[" + idx + "]</span>";
          html += "<span class=\"array-cell-val\">" + escapeHtml(formatJsVal(val)) + "</span>";
          html += "<span class=\"array-cell-type\">" + escapeHtml(typeof val) + "</span>";
          html += "</div>";
        });
      }
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<input type=\"text\" id=\"lab-arr-val\" class=\"text-input\" placeholder=\"Value (e.g., 9.99 or Seattle)\" value=\"9.99\">";
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"lab-arr-push\">arr.push(val)</button>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"lab-arr-pop\">arr.pop()</button>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"btn btn-warning btn-sm\" id=\"lab-arr-q3-bug\">Run Q3 Bug: arr[arr.length] = 9.99</button>";
      html += "<button type=\"button\" class=\"btn btn-success btn-sm\" id=\"lab-arr-q3-fix\">Fix: arr[arr.length - 1] = 9.99</button>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<select id=\"lab-arr-loop-mode\" class=\"select-input\">";
      html += "<option value=\"for\"" + (loopMode === "for" ? " selected" : "") + ">Traditional for (let i = 0; i &lt; arr.length; i++)</option>";
      html += "<option value=\"forof\"" + (loopMode === "forof" ? " selected" : "") + ">for (let item of arr)</option>";
      html += "<option value=\"forEach\"" + (loopMode === "forEach" ? " selected" : "") + ">arr.forEach(v =&gt; console.log(v ** 2))</option>";
      html += "</select>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"lab-arr-step\">Step Loop</button>";
      html += "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"lab-arr-reset-loop\">Reset Trace</button>";
      html += "</div>";
      html += "<div class=\"lab-console\">" + logs.map(function (l) { return "<span class=\"lab-console-line\">" + escapeHtml(l) + "</span>"; }).join("") + "</div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const preset = e.target.closest("[data-arr-preset]");
      if (preset) {
        const key = preset.dataset.arrPreset;
        if (key === "prices") items = [0.99, 2.59, 3.99];
        else if (key === "mixed") items = [1000, "1st lane", "Seattle", "WA", 98999];
        else items = [1, 2, 3, 4];
        activeIdx = -1;
        loopIdx = -1;
        logs = ["Loaded preset: [" + items.map(formatJsVal).join(", ") + "]"];
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-arr-push")) {
        const input = mount.querySelector("#lab-arr-val");
        const val = parseLiteralInput(input ? input.value : "9.99");
        items.push(val);
        activeIdx = items.length - 1;
        loopIdx = -1;
        logs.push("push(" + formatJsVal(val) + ") -> added at index " + activeIdx + "; length is now " + items.length);
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-arr-pop")) {
        if (!items.length) {
          logs.push("pop() -> array is already empty (length 0).");
        } else {
          const removed = items.pop();
          activeIdx = items.length - 1;
          loopIdx = -1;
          logs.push("pop() -> removed " + formatJsVal(removed) + " from top-most index; length is now " + items.length);
        }
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-arr-q3-bug")) {
        const oldLen = items.length;
        items[items.length] = 9.99;
        activeIdx = oldLen;
        logs.push("arr[" + oldLen + "] = 9.99 -> wrote PAST last index (" + (oldLen - 1) + ")! Appended instead of replacing.");
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-arr-q3-fix")) {
        if (!items.length) {
          logs.push("Array is empty; push an element first.");
        } else {
          const last = items.length - 1;
          const prev = items[last];
          items[last] = 9.99;
          activeIdx = last;
          logs.push("arr[" + last + "] = 9.99 -> replaced " + formatJsVal(prev) + " at last valid index (length stays " + items.length + ").");
        }
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-arr-step")) {
        if (!items.length) return;
        loopIdx = (loopIdx + 1) % items.length;
        activeIdx = loopIdx;
        const val = items[loopIdx];
        if (loopMode === "for") {
          logs.push("for step i=" + loopIdx + " -> arr[" + loopIdx + "] = " + formatJsVal(val));
        } else if (loopMode === "forof") {
          logs.push("for...of step -> item = " + formatJsVal(val));
        } else {
          const sq = typeof val === "number" ? (val * val) : "NaN (non-number)";
          logs.push("forEach(v=" + formatJsVal(val) + ") -> console.log(v ** 2) => " + sq);
        }
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-arr-reset-loop")) {
        activeIdx = -1;
        loopIdx = -1;
        logs = ["Trace reset."];
        render();
      }
    };

    mount.onchange = function (e) {
      if (e.target.id === "lab-arr-loop-mode") {
        loopMode = e.target.value;
        loopIdx = -1;
        activeIdx = -1;
        logs = ["Switched loop mode. Click Step Loop to trace each element."];
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountObjectsLab(mount, concept) {
    if (concept.id === "objects-methods-this") {
      let dogName = "fluffy";
      let food = "kibble";
      let useThis = true;
      let output = "Ready: click Call dog.eat(food) to test how this.name behaves inside a method.";

      function renderThisLab() {
        let html = "<div class=\"lab-card\">";
        html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Method &amp; this Lab</span><h3 class=\"lab-title\">Why \"this\" Is Required Inside Object Methods</h3></div>";
        html += "<span class=\"citation-pill\">PDF 5 · pp. 17–19 · Study Guide Objects Q1, Q5</span></div>";
        html += "<p class=\"lab-desc\">Change <code>dog.name</code> or toggle omitting <code>this</code> to see why PDF 5 p. 18–19 mandates using <code>this</code> to access properties inside a method.</p>";
        html += "<div class=\"lab-row\">";
        html += "<input type=\"text\" id=\"lab-dog-name\" class=\"text-input\" value=\"" + escapeHtml(dogName) + "\" aria-label=\"dog.name\">";
        html += "<input type=\"text\" id=\"lab-dog-food\" class=\"text-input\" value=\"" + escapeHtml(food) + "\" aria-label=\"food argument\">";
        html += "<label class=\"toggle-chip\"><input type=\"checkbox\" id=\"lab-use-this\"" + (useThis ? " checked" : "") + "><span>Use this.name</span></label>";
        html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"lab-call-eat\">Call dog.eat(\"" + escapeHtml(food) + "\")</button>";
        html += "</div>";
        const snippet = "let dog = {\n    name: \"" + dogName + "\",\n    eat: function(food) {\n        console.log(" + (useThis ? "this.name" : "name") + " + \" ate \" + food);\n    }\n};";
        html += "<pre style=\"margin-bottom:0.8rem;\"><code>" + escapeHtml(snippet) + "</code></pre>";
        html += "<div class=\"lab-console\"><span class=\"lab-console-line " + (useThis ? "ok" : "err") + "\">" + escapeHtml(output) + "</span></div>";
        html += "</div>";
        mount.innerHTML = html;
      }

      mount.onclick = function (e) {
        if (e.target.closest("#lab-call-eat")) {
          const nameIn = mount.querySelector("#lab-dog-name");
          const foodIn = mount.querySelector("#lab-dog-food");
          dogName = nameIn ? nameIn.value : dogName;
          food = foodIn ? foodIn.value : food;
          output = useThis
            ? "Console output: \"" + dogName + " ate " + food + "\" (this represents the dog object eat() was called upon)."
            : "ReferenceError: name is not defined — PDF 5 p. 18–19 rule: you must use \"this\" to access any property or method within a method!";
          markLabExplored(concept.id);
          renderThisLab();
        }
      };

      mount.onchange = function (e) {
        if (e.target.id === "lab-use-this") {
          useThis = e.target.checked;
          markLabExplored(concept.id);
          renderThisLab();
        }
      };

      mount.oninput = function (e) {
        if (e.target.id === "lab-dog-name") dogName = e.target.value;
        if (e.target.id === "lab-dog-food") food = e.target.value;
      };

      renderThisLab();
      return;
    }

    const objects = {
      movie: {
        title: "The Fellowship of the Ring",
        length: 178,
        "release year": 2001,
        director: { fName: "Peter", lName: "Jackson" },
        actors: ["Elijah Wood", "Liv Tyler", "Christopher Lee"],
        story: { genre: "Fantasy", synopsis: "There was a Hobbit that lived in the ground..." }
      },
      song: {
        title: "The Debugging Blues",
        artist: { name: "Code Harmonix", members: ["Alice", "Bob", "Eve"] },
        album: {
          name: "Stack Overflow Sessions",
          year: 2023,
          coverArt: { small: "/images/debugging-blues-small.jpg", large: "/images/debugging-blues-large.jpg" }
        }
      }
    };

    let activeObjName = "movie";
    let selectedPath = "movie.story.genre";
    let exprInput = "movie.story.genre";
    let evalMsg = "Result: \"Fantasy\" (typeof: \"string\")";

    function buildRows(obj, rootName) {
      const rows = [];
      function walk(node, dotPath, bracketPath, depth) {
        if (Array.isArray(node)) {
          node.forEach(function (el, i) {
            rows.push({
              indent: depth,
              label: "[" + i + "]",
              dotPath: dotPath + "[" + i + "]",
              bracketPath: bracketPath + "[" + i + "]",
              value: el
            });
          });
        } else if (node && typeof node === "object") {
          Object.keys(node).forEach(function (k) {
            const hasSpace = /\s/.test(k);
            const nextDot = hasSpace ? dotPath + "[\"" + k + "\"]" : dotPath + "." + k;
            const nextBracket = bracketPath + "[\"" + k + "\"]";
            const val = node[k];
            const isBranch = val && typeof val === "object";
            rows.push({
              indent: depth,
              label: hasSpace ? "\"" + k + "\"" : k,
              dotPath: nextDot,
              bracketPath: nextBracket,
              value: val,
              isBranch: isBranch
            });
            if (isBranch) {
              walk(val, nextDot, nextBracket, depth + 1);
            }
          });
        }
      }
      walk(obj, rootName, rootName, 0);
      return rows;
    }

    function evaluateSafePath(expr) {
      const cleaned = String(expr || "").trim().replace(/;+$/, "");
      const rootMatch = cleaned.match(/^(movie|song)(.*)$/);
      if (!rootMatch) {
        return { ok: false, text: "Start your expression with movie or song (e.g., movie.story.genre or song[\"album\"][\"coverArt\"].small)." };
      }
      let current = objects[rootMatch[1]];
      let rest = rootMatch[2];
      const tokenRe = /^(?:\.([a-zA-Z_$][a-zA-Z0-9_$]*)|\[(?:"([^"]+)"|'([^']+)'|(\d+))\])/;
      while (rest.length) {
        const m = rest.match(tokenRe);
        if (!m) {
          return { ok: false, text: "Invalid property syntax near: " + rest + " (remember: keys with spaces require square brackets [\"...\"])." };
        }
        const key = m[1] !== undefined ? m[1] : m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : Number(m[4]);
        if (current == null || typeof current !== "object" || !(key in current)) {
          return { ok: false, text: "Result: undefined (property \"" + key + "\" not found)." };
        }
        current = current[key];
        rest = rest.slice(m[0].length);
      }
      const shown = typeof current === "object" ? JSON.stringify(current) : formatJsVal(current);
      return { ok: true, text: "Result: " + shown + "  |  typeof: \"" + typeof current + "\"" };
    }

    function renderObjLab() {
      const rows = buildRows(objects[activeObjName], activeObjName);
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive REPL Object Explorer</span><h3 class=\"lab-title\">Click Any Property or Test Dot &amp; Bracket Expressions</h3></div>";
      html += "<span class=\"citation-pill\">PDF 5 · pp. 11–14, 21–24 · Study Guide Objects Q4, Q6</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"filter-chip" + (activeObjName === "movie" ? " active" : "") + "\" data-obj-switch=\"movie\">movie (Study Guide Q4 + spaced key)</button>";
      html += "<button type=\"button\" class=\"filter-chip" + (activeObjName === "song" ? " active" : "") + "\" data-obj-switch=\"song\">song (Study Guide Q6)</button>";
      html += "</div>";
      html += "<div class=\"obj-tree\">";
      rows.forEach(function (r) {
        const pad = r.indent * 18;
        const preview = r.isBranch ? (Array.isArray(r.value) ? "Array(" + r.value.length + ")" : "{ ... }") : formatJsVal(r.value);
        html += "<button type=\"button\" class=\"obj-node-btn" + (selectedPath === r.dotPath ? " active" : "") + "\" style=\"padding-left:" + (pad + 8) + "px;\" data-obj-dot=\"" + escapeHtml(r.dotPath) + "\" data-obj-bracket=\"" + escapeHtml(r.bracketPath) + "\">";
        html += "<span>" + escapeHtml(r.label) + "</span><span class=\"obj-node-val\">" + escapeHtml(preview) + "</span></button>";
      });
      html += "</div>";
      html += "<form id=\"lab-obj-form\" class=\"lab-row\">";
      html += "<input type=\"text\" id=\"lab-obj-expr\" class=\"text-input\" value=\"" + escapeHtml(exprInput) + "\" placeholder=\"e.g., movie.actors[0] or song['album']['coverArt'].small\">";
      html += "<button type=\"submit\" class=\"btn btn-primary btn-sm\">Evaluate Path</button>";
      html += "</form>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line ok\">" + escapeHtml(evalMsg) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const sw = e.target.closest("[data-obj-switch]");
      if (sw) {
        activeObjName = sw.dataset.objSwitch;
        selectedPath = activeObjName === "movie" ? "movie.story.genre" : "song.album.coverArt.small";
        exprInput = selectedPath;
        evalMsg = evaluateSafePath(exprInput).text;
        markLabExplored(concept.id);
        renderObjLab();
        return;
      }
      const nodeBtn = e.target.closest("[data-obj-dot]");
      if (nodeBtn) {
        selectedPath = nodeBtn.dataset.objDot;
        exprInput = selectedPath;
        const res = evaluateSafePath(selectedPath);
        evalMsg = "Dot/Mixed: " + selectedPath + "   |   Brackets: " + nodeBtn.dataset.objBracket + "\n" + res.text;
        markLabExplored(concept.id);
        renderObjLab();
      }
    };

    mount.onsubmit = function (e) {
      if (e.target.id === "lab-obj-form") {
        e.preventDefault();
        const inp = mount.querySelector("#lab-obj-expr");
        exprInput = inp ? inp.value : "";
        evalMsg = evaluateSafePath(exprInput).text;
        markLabExplored(concept.id);
        renderObjLab();
      }
    };

    renderObjLab();
  }

  function mountDomManipulationLab(mount, concept) {
    let selectedSelector = "";
    let colorApplied = false;
    let fontSizeApplied = false;
    let highlighted = false;
    let outputMsg = "Click any DOM selector or style/class button below to inspect live changes.";

    function renderDomLab() {
      const hitTitle = selectedSelector === "id";
      const hitP1 = selectedSelector === "qs-imp" || selectedSelector === "qsa-p" || selectedSelector === "tag-p" || selectedSelector === "cls-imp";
      const hitP2 = selectedSelector === "qsa-p" || selectedSelector === "tag-p";
      const hitSpan = selectedSelector === "cls-imp";

      const pStyle = (colorApplied ? "color:rgb(100, 22, 39);" : "") + (fontSizeApplied ? "font-size:1.2em;" : "");
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive DOM Playground</span><h3 class=\"lab-title\">Selectors, Styles, CSS Classes &amp; Text Properties</h3></div>";
      html += "<span class=\"citation-pill\">PDF 6 · pp. 2–5 · Study Guide DOM Q5</span></div>";
      html += "<div class=\"dom-preview-box\">";
      html += "<div class=\"dom-demo-item" + (hitTitle ? " selected-ring" : "") + (highlighted ? " highlighted" : "") + "\" id=\"sandbox-h4\"><code>&lt;h4 id=\"demo-title\"&gt;</code> Welcome to DOM Lab</div>";
      html += "<div class=\"dom-demo-item" + (hitP1 ? " selected-ring" : "") + (highlighted ? " highlighted" : "") + "\" style=\"" + pStyle + "\"><code>&lt;p class=\"important\"&gt;</code> Hello <strong>World!</strong> <span style=\"display:none;\">Hidden Note</span></div>";
      html += "<div class=\"dom-demo-item" + (hitP2 ? " selected-ring" : "") + "\" style=\"" + pStyle + "\"><code>&lt;p&gt;</code> Second paragraph element</div>";
      html += "<div class=\"dom-demo-item" + (hitSpan ? " selected-ring" : "") + "\"><code>&lt;span class=\"important\"&gt;</code> Highlighted notice</div>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"filter-chip" + (selectedSelector === "id" ? " active" : "") + "\" data-dom-sel=\"id\">getElementById(\"demo-title\")</button>";
      html += "<button type=\"button\" class=\"filter-chip" + (selectedSelector === "qs-imp" ? " active" : "") + "\" data-dom-sel=\"qs-imp\">querySelector(\".important\")</button>";
      html += "<button type=\"button\" class=\"filter-chip" + (selectedSelector === "qsa-p" ? " active" : "") + "\" data-dom-sel=\"qsa-p\">querySelectorAll(\"p\")</button>";
      html += "<button type=\"button\" class=\"filter-chip" + (selectedSelector === "cls-imp" ? " active" : "") + "\" data-dom-sel=\"cls-imp\">getElementsByClassName(\"important\")</button>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"dom-toggle-color\">style.color = \"rgb(100, 22, 39)\"</button>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"dom-toggle-size\">style.fontSize = \"1.2 em\"</button>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"dom-toggle-class\">classList." + (highlighted ? "remove" : "add") + "(\"highlighted\")</button>";
      html += "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"dom-compare-text\">Compare innerHTML / innerText / textContent</button>";
      html += "</div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line ok\">" + escapeHtml(outputMsg) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const selBtn = e.target.closest("[data-dom-sel]");
      if (selBtn) {
        selectedSelector = selBtn.dataset.domSel;
        if (selectedSelector === "id") outputMsg = "document.getElementById(\"demo-title\") -> Single Element (#demo-title)";
        else if (selectedSelector === "qs-imp") outputMsg = "document.querySelector(\".important\") -> Single Element (first match only: <p class=\"important\">)";
        else if (selectedSelector === "qsa-p") outputMsg = "document.querySelectorAll(\"p\") -> NodeList (length: 2; array-like with [index] and .length)";
        else outputMsg = "document.getElementsByClassName(\"important\") -> HTMLCollection (length: 2; array-like with [index] and .length)";
        markLabExplored(concept.id);
        renderDomLab();
        return;
      }
      if (e.target.closest("#dom-toggle-color")) {
        colorApplied = !colorApplied;
        outputMsg = "p.style.color = " + (colorApplied ? "\"rgb(100, 22, 39)\"" : "\"\"") + " (all styles are strings; dash-formatted styles use camelCase).";
        markLabExplored(concept.id);
        renderDomLab();
        return;
      }
      if (e.target.closest("#dom-toggle-size")) {
        fontSizeApplied = !fontSizeApplied;
        outputMsg = "p.style.fontSize = " + (fontSizeApplied ? "\"1.2 em\"" : "\"\"") + " (CSS font-size becomes camelCase fontSize).";
        markLabExplored(concept.id);
        renderDomLab();
        return;
      }
      if (e.target.closest("#dom-toggle-class")) {
        highlighted = !highlighted;
        outputMsg = highlighted ? "el.classList.add(\"highlighted\") -> added to DOMTokenList." : "el.classList.remove(\"highlighted\") -> removed from DOMTokenList.";
        markLabExplored(concept.id);
        renderDomLab();
        return;
      }
      if (e.target.closest("#dom-compare-text")) {
        outputMsg = "On <p class=\"important\">:\n" +
          "innerHTML   -> \"Hello <strong>World!</strong> <span style=\\\"display:none\\\">Hidden Note</span>\" (text + HTML)\n" +
          "innerText   -> \"Hello World!\" (text following formatting)\n" +
          "textContent -> \"Hello World! Hidden Note\" (text ignoring formatting)";
        markLabExplored(concept.id);
        renderDomLab();
      }
    };

    renderDomLab();
  }

  function mountDomBuilderLab(mount, concept) {
    let detachedText = null;
    let ulItems = [];
    const presets = ["Flour", "Baking Soda", "Sugar"];
    let presetPtr = 0;
    let logMsg = "Step 1: Click document.createElement(\"li\") to create a detached node first.";

    function renderBuilder() {
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive 3-Step DOM Builder</span><h3 class=\"lab-title\">Build Study Guide DOM Q4 (&lt;ul&gt; Flour, Baking Soda, Sugar)</h3></div>";
      html += "<span class=\"citation-pill\">PDF 6 · pp. 6–7 · Study Guide DOM Q1–Q4</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"dom-b-create\">1. document.createElement(\"li\")</button>";
      html += "<input type=\"text\" id=\"dom-b-text\" class=\"text-input\" value=\"" + escapeHtml(detachedText !== null ? detachedText : presets[presetPtr % presets.length]) + "\" placeholder=\"li.textContent\">";
      html += "<button type=\"button\" class=\"btn btn-success btn-sm\" id=\"dom-b-append\"" + (detachedText === null ? " disabled" : "") + ">2. ul.appendChild(li)</button>";
      html += "<button type=\"button\" class=\"btn btn-warning btn-sm\" id=\"dom-b-bad-str\">Test Q3: appendChild(\"&lt;p&gt;Hello&lt;/p&gt;\")</button>";
      html += "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"dom-b-reset\">Reset</button>";
      html += "</div>";
      html += "<div class=\"dom-detached-zone\"><strong>Detached Staging (Not in DOM yet!):</strong> " + (detachedText !== null ? "<code>&lt;li&gt;" + escapeHtml(detachedText) + "&lt;/li&gt;</code> — waiting for appendChild()" : "None. Create an element first.") + "</div>";
      html += "<div class=\"dom-preview-box\"><strong>Live DOM &lt;ul&gt; (" + ulItems.length + " children):</strong>";
      if (!ulItems.length) {
        html += "<p class=\"muted-text small-text\" style=\"margin:0.4rem 0 0;\">(empty &lt;ul&gt; — appended &lt;li&gt; elements will appear here as last child)</p>";
      } else {
        html += "<ul style=\"margin:0.45rem 0 0;padding-left:1.3rem;\">" + ulItems.map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("") + "</ul>";
      }
      html += "</div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line\">" + escapeHtml(logMsg) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      if (e.target.closest("#dom-b-create")) {
        const inp = mount.querySelector("#dom-b-text");
        detachedText = (inp && inp.value.trim()) ? inp.value.trim() : presets[presetPtr % presets.length];
        logMsg = "Created <li> in memory with textContent = \"" + detachedText + "\". Note (PDF 6 p. 6): Newly created elements are NOT yet added to the DOM!";
        markLabExplored(concept.id);
        renderBuilder();
        return;
      }
      if (e.target.closest("#dom-b-append")) {
        if (detachedText === null) return;
        const inp = mount.querySelector("#dom-b-text");
        const finalText = (inp && inp.value.trim()) ? inp.value.trim() : detachedText;
        ulItems.push(finalText);
        detachedText = null;
        presetPtr += 1;
        logMsg = "ul.appendChild(li) -> inserted <li>" + finalText + "</li> as the last child of <ul>.";
        markLabExplored(concept.id);
        renderBuilder();
        return;
      }
      if (e.target.closest("#dom-b-bad-str")) {
        logMsg = "TypeError! False (Study Guide DOM Q3): appendChild() requires a DOM element node created via document.createElement(), NOT a plain HTML string.";
        markLabExplored(concept.id);
        renderBuilder();
        return;
      }
      if (e.target.closest("#dom-b-reset")) {
        detachedText = null;
        ulItems = [];
        presetPtr = 0;
        logMsg = "Reset builder.";
        renderBuilder();
      }
    };

    renderBuilder();
  }

  function mountDomTraversalLab(mount, concept) {
    const nodes = [
      { id: "body", label: "<body>", parent: null, children: ["header", "section"], depth: 0 },
      { id: "header", label: "<header>Title</header>", parent: "body", children: [], depth: 1 },
      { id: "section", label: "<section>", parent: "body", children: ["p1", "p2", "p3"], depth: 1 },
      { id: "p1", label: "<p>First paragraph</p>", parent: "section", children: [], depth: 2 },
      { id: "p2", label: "<p>Middle paragraph</p>", parent: "section", children: [], depth: 2 },
      { id: "p3", label: "<p>Last paragraph</p>", parent: "section", children: [], depth: 2 }
    ];
    let selectedId = "p2";

    function findNode(id) {
      return nodes.find(function (n) { return n.id === id; }) || null;
    }

    function renderTree() {
      const cur = findNode(selectedId);
      const parentNode = cur && cur.parent ? findNode(cur.parent) : null;
      const sibs = parentNode ? parentNode.children : [];
      const myPos = sibs.indexOf(selectedId);
      const prevSib = myPos > 0 ? sibs[myPos - 1] : null;
      const nextSib = myPos >= 0 && myPos < sibs.length - 1 ? sibs[myPos + 1] : null;
      const firstChild = cur.children.length ? cur.children[0] : null;
      const lastChild = cur.children.length ? cur.children[cur.children.length - 1] : null;

      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive DOM Family Tree</span><h3 class=\"lab-title\">Click Any Node to Inspect Parent, Children &amp; Siblings</h3></div>";
      html += "<span class=\"citation-pill\">PDF 6 · pp. 7–8 · Study Guide DOM Q6–Q7</span></div>";
      html += "<div class=\"dom-tree-grid\">";
      nodes.forEach(function (n) {
        let role = "";
        let tag = "";
        if (n.id === selectedId) { role = " role-self"; tag = "selected"; }
        else if (n.id === cur.parent) { role = " role-parent"; tag = "parentElement"; }
        else if (cur.children.indexOf(n.id) !== -1) {
          role = " role-child";
          tag = n.id === firstChild && n.id === lastChild ? "first & lastElementChild" : n.id === firstChild ? "firstElementChild" : n.id === lastChild ? "lastElementChild" : "children[]";
        } else if (n.id === prevSib) { role = " role-sibling"; tag = "previousElementSibling"; }
        else if (n.id === nextSib) { role = " role-sibling"; tag = "nextElementSibling"; }

        html += "<button type=\"button\" class=\"dom-tree-node" + role + "\" style=\"margin-left:" + (n.depth * 22) + "px;\" data-tree-node=\"" + n.id + "\">";
        html += "<span>" + escapeHtml(n.label) + "</span>";
        if (tag) html += "<span class=\"citation-pill\">" + escapeHtml(tag) + "</span>";
        html += "</button>";
      });
      html += "</div>";
      const readout =
        "selected.parentElement          -> " + (parentNode ? parentNode.label : "null") + "\n" +
        "selected.children               -> HtmlCollection(" + cur.children.length + ")\n" +
        "selected.firstElementChild      -> " + (firstChild ? findNode(firstChild).label : "null") + "\n" +
        "selected.lastElementChild       -> " + (lastChild ? findNode(lastChild).label : "null") + "\n" +
        "selected.previousElementSibling -> " + (prevSib ? findNode(prevSib).label : "null") + "\n" +
        "selected.nextElementSibling     -> " + (nextSib ? findNode(nextSib).label : "null");
      html += "<div class=\"lab-console\"><span class=\"lab-console-line ok\">" + escapeHtml(readout) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const btn = e.target.closest("[data-tree-node]");
      if (btn) {
        selectedId = btn.dataset.treeNode;
        markLabExplored(concept.id);
        renderTree();
      }
    };

    renderTree();
  }

  function mountEventsCompareLab(mount, concept) {
    let mode = "on";
    let handlers = [];
    let logLines = ["Choose on* property or addEventListener(), attach both handlers, then fire the click event."];

    function render() {
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Event Registration Lab</span><h3 class=\"lab-title\">Compare .on* Properties vs. .addEventListener()</h3></div>";
      html += "<span class=\"citation-pill\">PDF 4 · pp. 1, 6 · Study Guide Events Q1</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"filter-chip" + (mode === "on" ? " active" : "") + "\" data-ev-mode=\"on\">btn.onclick = handler (keeps \"on\")</button>";
      html += "<button type=\"button\" class=\"filter-chip" + (mode === "listener" ? " active" : "") + "\" data-ev-mode=\"listener\">btn.addEventListener(\"click\", handler) (omits \"on\")</button>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"ev-add-1\">Attach Handler 1</button>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"ev-add-2\">Attach Handler 2</button>";
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"ev-fire\">Fire Click Event</button>";
      html += "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"ev-clear\">Clear</button>";
      html += "</div>";
      html += "<div class=\"lab-stat-strip\"><span class=\"lab-stat-chip\">Active handlers registered: " + (handlers.length ? handlers.join(", ") : "none") + "</span></div>";
      html += "<div class=\"lab-console\">" + logLines.map(function (l) { return "<span class=\"lab-console-line\">" + escapeHtml(l) + "</span>"; }).join("") + "</div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const mBtn = e.target.closest("[data-ev-mode]");
      if (mBtn) {
        mode = mBtn.dataset.evMode;
        handlers = [];
        logLines = ["Switched to " + (mode === "on" ? "btn.onclick" : "btn.addEventListener(\"click\", ...)") + ". Attach Handler 1 and Handler 2."];
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#ev-add-1")) {
        if (mode === "on") handlers = ["Handler 1"];
        else if (handlers.indexOf("Handler 1") === -1) handlers.push("Handler 1");
        logLines.push(mode === "on" ? "btn.onclick = handler1;" : "btn.addEventListener(\"click\", handler1);");
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#ev-add-2")) {
        if (mode === "on") {
          handlers = ["Handler 2"];
          logLines.push("btn.onclick = handler2; (OVERWROTE Handler 1 — only the last property value handles the event!)");
        } else {
          if (handlers.indexOf("Handler 2") === -1) handlers.push("Handler 2");
          logLines.push("btn.addEventListener(\"click\", handler2); (BOTH handlers remain registered!)");
        }
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#ev-fire")) {
        if (!handlers.length) {
          logLines.push("Click fired -> no handlers registered yet.");
        } else {
          handlers.forEach(function (h) { logLines.push("Executed: " + h + "()"); });
        }
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#ev-clear")) {
        handlers = [];
        logLines = ["Cleared handlers and log."];
        render();
      }
    };

    render();
  }

  function mountEventObjectLab(mount, concept) {
    let preventDefaultOn = true;
    let log = "Click any target below to inspect event.target and see whether event.preventDefault() blocks its default action.";

    function render() {
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Event Object Lab</span><h3 class=\"lab-title\">Inspect event.target &amp; Toggle event.preventDefault()</h3></div>";
      html += "<span class=\"citation-pill\">PDF 4 · pp. 2–3 · Study Guide Events Q2, Q3, Q5</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<label class=\"toggle-chip\"><input type=\"checkbox\" id=\"lab-pd-toggle\"" + (preventDefaultOn ? " checked" : "") + "><span>Call event.preventDefault()</span></label>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"target-btn-a\" data-ev-demo=\"button\">Button A (#target-btn-a)</button>";
      html += "<a href=\"#demo-link\" class=\"btn btn-secondary btn-sm\" id=\"target-anchor\" data-ev-demo=\"anchor\">Anchor Link (&lt;a&gt;)</a>";
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"target-submit\" data-ev-demo=\"submit\">Form Submit Button</button>";
      html += "</div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line ok\">" + escapeHtml(log) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const demo = e.target.closest("[data-ev-demo]");
      if (demo) {
        e.preventDefault();
        const kind = demo.dataset.evDemo;
        const defaultDesc = kind === "anchor"
          ? "Follow link to a new web page"
          : kind === "submit"
            ? "Submit form to the hosting server"
            : "No special navigation default action";
        const outcome = kind === "button"
          ? "Button click handled."
          : preventDefaultOn
            ? "PREVENTED via event.preventDefault() -> blocked: " + defaultDesc
            : "DEFAULT ACTION RAN -> " + defaultDesc;
        log = "event.target -> <" + demo.tagName.toLowerCase() + " id=\"" + demo.id + "\">\nOutcome: " + outcome;
        markLabExplored(concept.id);
        render();
      }
    };

    mount.onchange = function (e) {
      if (e.target.id === "lab-pd-toggle") {
        preventDefaultOn = e.target.checked;
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountEventBubblingTimersLab(mount, concept) {
    let stopProp = false;
    let bubbleLog = ["Click the inner <p> box to watch event bubbling through <p> -> <section> -> <div>."];
    let focusState = "Not focused";
    let lastKey = "(type a key in the box)";
    let countdownVal = 10;
    let countdownRunning = false;
    let countdownText = "Ready (PDF 4 p. 4 Rocket Countdown: 10 to 1 -> Blast off!)";

    function render() {
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Bubbling, Focus/Key &amp; Timer Lab</span><h3 class=\"lab-title\">Test Event Bubbling, event.key &amp; setInterval()</h3></div>";
      html += "<span class=\"citation-pill\">PDF 4 · pp. 3–7 · Study Guide Events Q4, Q8</span></div>";
      html += "<div class=\"lab-two-col\">";

      html += "<div class=\"lab-subpanel\"><h4>Event Bubbling (&lt;div&gt; -&gt; &lt;section&gt; -&gt; &lt;p&gt;)</h4>";
      html += "<div class=\"lab-row\"><label class=\"toggle-chip\"><input type=\"checkbox\" id=\"lab-stop-prop\"" + (stopProp ? " checked" : "") + "><span>Call event.stopPropagation() on &lt;p&gt;</span></label></div>";
      html += "<div id=\"lab-b-div\" class=\"bubble-div\"><code>&lt;div&gt;</code>";
      html += "<div id=\"lab-b-sec\" class=\"bubble-section\"><code>&lt;section&gt;</code>";
      html += "<p id=\"lab-b-p\" class=\"bubble-p\"><code>&lt;p&gt;</code> Click me!</p>";
      html += "</div></div>";
      html += "<div class=\"lab-console\" style=\"margin-top:0.65rem;\">" + bubbleLog.map(function (l) { return "<span class=\"lab-console-line\">" + escapeHtml(l) + "</span>"; }).join("") + "</div>";
      html += "</div>";

      html += "<div class=\"lab-subpanel\"><h4>Focus (onfocus/onblur), KeyBoardEvent &amp; Timers</h4>";
      html += "<input type=\"text\" id=\"lab-key-input\" class=\"text-input\" placeholder=\"Click here and type any key...\" style=\"margin-bottom:0.55rem;\">";
      html += "<div class=\"lab-stat-strip\">";
      html += "<span class=\"lab-stat-chip\" id=\"lab-focus-chip\">Focus: " + escapeHtml(focusState) + "</span>";
      html += "<span class=\"lab-stat-chip\" id=\"lab-key-chip\">event.key: " + escapeHtml(lastKey) + "</span>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"lab-timer-start\"" + (countdownRunning ? " disabled" : "") + ">Start setInterval() Rocket</button>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"lab-timeout-btn\">Run setTimeout (1s)</button>";
      html += "</div>";
      html += "<div class=\"lab-console\" id=\"lab-timer-out\"><span class=\"lab-console-line ok\">" + escapeHtml(countdownText) + "</span></div>";
      html += "</div>";

      html += "</div></div>";
      mount.innerHTML = html;

      const keyInput = mount.querySelector("#lab-key-input");
      if (keyInput) {
        keyInput.onfocus = function () {
          focusState = "onfocus fired!";
          const chip = mount.querySelector("#lab-focus-chip");
          if (chip) chip.textContent = "Focus: " + focusState;
          markLabExplored(concept.id);
        };
        keyInput.onblur = function () {
          focusState = "onblur fired!";
          const chip = mount.querySelector("#lab-focus-chip");
          if (chip) chip.textContent = "Focus: " + focusState;
        };
        keyInput.onkeydown = function (ev) {
          lastKey = "\"" + ev.key + "\"";
          const chip = mount.querySelector("#lab-key-chip");
          if (chip) chip.textContent = "event.key: " + lastKey;
          markLabExplored(concept.id);
        };
      }
    }

    mount.onclick = function (e) {
      if (e.target.closest("#lab-b-p")) {
        bubbleLog = ["1. <p> click handler fired!"];
        if (stopProp) {
          bubbleLog.push("event.stopPropagation() called -> ancestor handlers blocked!");
        } else {
          bubbleLog.push("2. Bubbled up -> <section> click handler fired!");
          bubbleLog.push("3. Bubbled up -> <div> click handler fired!");
        }
        markLabExplored(concept.id);
        render();
        const pEl = mount.querySelector("#lab-b-p");
        const secEl = mount.querySelector("#lab-b-sec");
        const divEl = mount.querySelector("#lab-b-div");
        if (pEl) pEl.classList.add("bubble-flash");
        if (!stopProp) {
          registerLabTimeout(function () { if (secEl) secEl.classList.add("bubble-flash"); }, 180);
          registerLabTimeout(function () { if (divEl) divEl.classList.add("bubble-flash"); }, 360);
        }
        registerLabTimeout(function () {
          if (pEl) pEl.classList.remove("bubble-flash");
          if (secEl) secEl.classList.remove("bubble-flash");
          if (divEl) divEl.classList.remove("bubble-flash");
        }, 780);
        return;
      }
      if (e.target.closest("#lab-b-sec") && !e.target.closest("#lab-b-p")) {
        bubbleLog = ["1. <section> click handler fired!", "2. Bubbled up -> <div> click handler fired!"];
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-b-div") && !e.target.closest("#lab-b-sec")) {
        bubbleLog = ["1. <div> click handler fired (top of demo chain)."];
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-timer-start")) {
        clearLabTimers();
        countdownVal = 10;
        countdownRunning = true;
        countdownText = "setInterval(fn, 350ms): " + countdownVal + "...";
        markLabExplored(concept.id);
        render();
        const id = registerLabInterval(function () {
          countdownVal -= 1;
          const out = mount.querySelector("#lab-timer-out");
          if (countdownVal >= 1) {
            countdownText = "setInterval: " + countdownVal + "...";
            if (out) out.innerHTML = "<span class=\"lab-console-line ok\">" + escapeHtml(countdownText) + "</span>";
          } else {
            clearInterval(id);
            countdownRunning = false;
            countdownText = "Blast off! (setInterval finished countdown from 10 to 1)";
            render();
          }
        }, 350);
        return;
      }
      if (e.target.closest("#lab-timeout-btn")) {
        countdownText = "window.setTimeout(fn, 1000) scheduled — waiting 1000ms...";
        markLabExplored(concept.id);
        render();
        registerLabTimeout(function () {
          countdownText = "window.setTimeout() fired once after 1000 milliseconds!";
          const out = mount.querySelector("#lab-timer-out");
          if (out) out.innerHTML = "<span class=\"lab-console-line ok\">" + escapeHtml(countdownText) + "</span>";
        }, 1000);
      }
    };

    mount.onchange = function (e) {
      if (e.target.id === "lab-stop-prop") {
        stopProp = e.target.checked;
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountAsyncHttpLab(mount, concept) {
    const verbs = {
      GET: { desc: "Requests one or more resources", resp: "HTTP Headers + Page/JSON contents (e.g., list of records)" },
      POST: { desc: "Adds a new resource", resp: "HTTP Headers + Created resource confirmation JSON" },
      "PUT/PATCH": { desc: "Updates an existing resource", resp: "HTTP Headers + Updated resource JSON" },
      DELETE: { desc: "Deletes a resource", resp: "HTTP Headers + Deletion confirmation" }
    };
    let verb = "GET";
    let step = 0;
    const steps = [
      "Step #1 — Identify the location of an API (endpoint URL)",
      "Step #2 — Make an HTTP request to the remote API",
      "Step #3 — Get the response and parse it as JSON text",
      "Step #4 — Do something with the data returned from the API"
    ];

    function render() {
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive HTTP &amp; Fetch Simulator</span><h3 class=\"lab-title\">Browser Inspector -&gt; Network Tab &amp; 4 Fetch API Steps</h3></div>";
      html += "<span class=\"citation-pill\">PDF 3 · pp. 4–5, 8–12 · Study Guide Web APIs Q4–Q5</span></div>";
      html += "<div class=\"lab-row\">";
      Object.keys(verbs).forEach(function (v) {
        html += "<button type=\"button\" class=\"filter-chip" + (verb === v ? " active" : "") + "\" data-http-verb=\"" + v + "\">" + v + "</button>";
      });
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"http-step-btn\">Step Fetch Workflow (" + step + "/4)</button>";
      html += "</div>";
      html += "<div class=\"lab-two-col\">";
      html += "<div class=\"lab-subpanel\"><h4>Simulated HTTP Request</h4>";
      html += "<div class=\"lab-console\">Verb: " + escapeHtml(verb) + " (" + escapeHtml(verbs[verb].desc) + ")\nHeaders: well-formatted sequence telling server what you want to access\nInspect in browser: inspector -> network tab</div></div>";
      html += "<div class=\"lab-subpanel\"><h4>Simulated HTTP Response</h4>";
      html += "<div class=\"lab-console\">" + escapeHtml(step >= 2 ? verbs[verb].resp : "Click Step Fetch Workflow to send the request and inspect the server response.") + "</div></div>";
      html += "</div>";
      html += "<div class=\"lab-console\">";
      steps.forEach(function (s, idx) {
        const cls = idx < step ? "ok" : idx === step ? "warn" : "";
        html += "<span class=\"lab-console-line " + cls + "\">" + (idx < step ? "✓ " : "○ ") + escapeHtml(s) + "</span>";
      });
      html += "</div></div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const vBtn = e.target.closest("[data-http-verb]");
      if (vBtn) {
        verb = vBtn.dataset.httpVerb;
        step = 1;
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#http-step-btn")) {
        step = step >= 4 ? 1 : step + 1;
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountJsonLab(mount, concept) {
    let rawJson = "{\"title\": \"Dune\", \"pages\": 412}";
    let statusOk = true;
    let out = "Click JSON.parse(text) or JSON.stringify(obj) to test conversions.";

    function render() {
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive JSON Workbench</span><h3 class=\"lab-title\">Test JSON.parse() vs. JSON.stringify() &amp; Quoted-Property Rule</h3></div>";
      html += "<span class=\"citation-pill\">PDF 3 · pp. 5–8 · Study Guide Web APIs Q6–Q7</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"filter-chip\" id=\"json-preset-valid\">Valid JSON (Quoted Properties)</button>";
      html += "<button type=\"button\" class=\"filter-chip\" id=\"json-preset-invalid\">Unquoted JS Literal (Invalid JSON!)</button>";
      html += "</div>";
      html += "<textarea id=\"lab-json-input\" class=\"code-textarea\" rows=\"3\" style=\"margin-bottom:0.65rem;\">" + escapeHtml(rawJson) + "</textarea>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"lab-json-parse\">JSON.parse(text) -&gt; JS Object</button>";
      html += "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"lab-json-stringify\">JSON.stringify(obj) -&gt; JSON Text</button>";
      html += "</div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line " + (statusOk ? "ok" : "err") + "\">" + escapeHtml(out) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      if (e.target.closest("#json-preset-valid")) {
        rawJson = "{\"title\": \"Dune\", \"pages\": 412}";
        statusOk = true;
        out = "Loaded valid JSON text. All properties are declared within quotes.";
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#json-preset-invalid")) {
        rawJson = "{title: \"Dune\", pages: 412}";
        statusOk = false;
        out = "Loaded JS object-literal syntax without quotes around property names. Click JSON.parse(text) to see why JSON and JS objects are not the same thing!";
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-json-parse")) {
        const ta = mount.querySelector("#lab-json-input");
        rawJson = ta ? ta.value : rawJson;
        try {
          const obj = JSON.parse(rawJson);
          statusOk = true;
          out = "JSON.parse() succeeded! typeof result === \"" + typeof obj + "\" | Keys: " + Object.keys(obj).join(", ");
        } catch (err) {
          statusOk = false;
          out = "SyntaxError in JSON.parse(): " + err.message + " (PDF 3 p. 6: all properties in JSON must be declared within quotes).";
        }
        markLabExplored(concept.id);
        render();
        return;
      }
      if (e.target.closest("#lab-json-stringify")) {
        const sampleObj = { title: "Dune", pages: 412 };
        rawJson = JSON.stringify(sampleObj);
        statusOk = true;
        out = "JSON.stringify({ title: \"Dune\", pages: 412 }) -> " + rawJson + " (typeof === \"string\")";
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountApiKeyLab(mount, concept) {
    let includeKey = true;
    let useBreed = true;
    let resultText = "Configure the API key and breed_id query parameter, then click Test Endpoint.";

    function render() {
      const endpoint = "https://thecatapi.com/ -> images endpoint" + (useBreed ? "?breed_id=bslo&limit=10" : "?limit=10");
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive API Endpoint &amp; Key Simulator</span><h3 class=\"lab-title\">The Cat API Authentication &amp; Query Parameters</h3></div>";
      html += "<span class=\"citation-pill\">PDF 3 · pp. 13–21 · Study Guide Web APIs Q9</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<label class=\"toggle-chip\"><input type=\"checkbox\" id=\"lab-api-key-chk\"" + (includeKey ? " checked" : "") + "><span>Send Hex API Key (cab8736c-d9ae-381e-8e20-afe581e4cb09)</span></label>";
      html += "<label class=\"toggle-chip\"><input type=\"checkbox\" id=\"lab-api-breed-chk\"" + (useBreed ? " checked" : "") + "><span>Include breed_id=\"bslo\" (British Longhair)</span></label>";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<span class=\"lab-stat-chip\" style=\"flex:1;\">" + escapeHtml(endpoint) + "</span>";
      html += "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"lab-api-test\">Test Endpoint</button>";
      html += "</div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line " + (includeKey ? "ok" : "warn") + "\">" + escapeHtml(resultText) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      if (e.target.closest("#lab-api-test")) {
        resultText =
          "Transport Protocol: HTTP | Data Interchange Format: JSON\n" +
          "Auth: " + (includeKey ? "Authenticated developer with pregenerated hexadecimal API key" : "No API key sent — key identifies you the developer with fetch() calls") + "\n" +
          "Query Result: " + (useBreed ? "Returned 10 British Longhair cat image URLs (breed_id: \"bslo\") ready to insert into an unordered list." : "Returned general cat image records (specify breed_id=\"bslo\" for British Longhair cats).");
        markLabExplored(concept.id);
        render();
      }
    };

    mount.onchange = function (e) {
      if (e.target.id === "lab-api-key-chk") { includeKey = e.target.checked; markLabExplored(concept.id); render(); }
      if (e.target.id === "lab-api-breed-chk") { useBreed = e.target.checked; markLabExplored(concept.id); render(); }
    };

    render();
  }

  function mountFormsReadingLab(mount, concept) {
    let brokenRadios = false;

    function updateReadout() {
      const textVal = (mount.querySelector("#lf-text") || {}).value || "";
      const selectEl = mount.querySelector("#lf-select");
      const selectVal = selectEl ? selectEl.value : "";
      const radios = Array.from(mount.querySelectorAll(".lf-radio"));
      const checkedRadios = radios.filter(function (r) { return r.checked; }).map(function (r) { return r.value; });
      const cbs = Array.from(mount.querySelectorAll(".lf-cb"));
      const cbReport = cbs.map(function (c) { return c.value + ": checked=" + c.checked; }).join(" | ");
      const out = mount.querySelector("#lf-readout");
      if (out) {
        out.textContent =
          "textInput.value -> \"" + textVal + "\"\n" +
          "selectEl.value  -> \"" + selectVal + "\" (uses <option value> if present, else option text!)\n" +
          "radio checked   -> " + (checkedRadios.length ? checkedRadios.join(", ") : "none") + (brokenRadios ? "  [BUG: distinct name attributes allow multiple selection!]" : "  [Grouped by shared name=\"choice\"]") + "\n" +
          "checkboxes      -> " + cbReport;
      }
    }

    function render() {
      const rNames = brokenRadios ? ["fruit1", "fruit2", "fruit3"] : ["choice", "choice", "choice"];
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Form Control Inspector</span><h3 class=\"lab-title\">Inspect Live .value &amp; .checked Properties</h3></div>";
      html += "<span class=\"citation-pill\">PDF 2 · pp. 1–5 · Study Guide Web Forms Q3–Q6</span></div>";
      html += "<div class=\"lab-two-col\">";
      html += "<div class=\"lab-subpanel\"><h4>Text &amp; Dropdown (&lt;select&gt;)</h4>";
      html += "<input type=\"text\" id=\"lf-text\" class=\"text-input\" value=\"SDEV 117\" style=\"margin-bottom:0.55rem;\">";
      html += "<select id=\"lf-select\" class=\"select-input\"><option value=\"wa\">Washington (has value=\"wa\")</option><option>Oregon (no value attribute)</option></select>";
      html += "</div>";
      html += "<div class=\"lab-subpanel\"><h4>Radios &amp; Checkboxes (.checked)</h4>";
      html += "<div class=\"lab-row\" style=\"margin-bottom:0.45rem;\"><label class=\"toggle-chip\"><input type=\"checkbox\" id=\"lf-broken-toggle\"" + (brokenRadios ? " checked" : "") + "><span>Show Study Guide Q3 Bug (fruit1/2/3)</span></label></div>";
      html += "<div style=\"display:flex;gap:0.7rem;flex-wrap:wrap;margin-bottom:0.5rem;font-size:0.84rem;\">";
      html += "<label><input type=\"radio\" class=\"lf-radio\" name=\"" + rNames[0] + "\" value=\"apple\" checked> Apple</label>";
      html += "<label><input type=\"radio\" class=\"lf-radio\" name=\"" + rNames[1] + "\" value=\"banana\"> Banana</label>";
      html += "<label><input type=\"radio\" class=\"lf-radio\" name=\"" + rNames[2] + "\" value=\"cherry\"> Cherry</label>";
      html += "</div>";
      html += "<div style=\"display:flex;gap:0.7rem;flex-wrap:wrap;font-size:0.84rem;\">";
      html += "<label><input type=\"checkbox\" class=\"lf-cb\" value=\"email\" checked> Email</label>";
      html += "<label><input type=\"checkbox\" class=\"lf-cb\" value=\"sms\"> SMS</label>";
      html += "</div></div></div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line ok\" id=\"lf-readout\"></span></div>";
      html += "</div>";
      mount.innerHTML = html;
      updateReadout();
    }

    mount.oninput = function () {
      markLabExplored(concept.id);
      updateReadout();
    };

    mount.onchange = function (e) {
      if (e.target.id === "lf-broken-toggle") {
        brokenRadios = e.target.checked;
        markLabExplored(concept.id);
        render();
        return;
      }
      markLabExplored(concept.id);
      updateReadout();
    };

    render();
  }

  function mountRgbValidationLab(mount, concept) {
    let vals = { r: "100", g: "22", b: "39" };
    let errs = { r: "", g: "", b: "" };
    let log = "Enter numbers in [0, 255] (or try 300 or \"abc\") and click Submit to test custom validation.";
    let validColor = "rgb(100, 22, 39)";

    function render() {
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Custom Validation Lab</span><h3 class=\"lab-title\">RGB [0, 255] Form Practice (PDF 2 pp. 8–9)</h3></div>";
      html += "<span class=\"citation-pill\">PDF 2 · pp. 6–9 · Study Guide Web Forms Q7</span></div>";
      html += "<form id=\"lab-rgb-form\">";
      html += "<div class=\"lab-row\">";
      ["r", "g", "b"].forEach(function (ch) {
        html += "<div style=\"flex:1;min-width:110px;\">";
        html += "<label style=\"font-size:0.78rem;font-weight:700;display:block;margin-bottom:0.2rem;\">" + ch.toUpperCase() + " [0-255]</label>";
        html += "<input type=\"text\" class=\"text-input\" id=\"rgb-" + ch + "\" value=\"" + escapeHtml(vals[ch]) + "\">";
        if (errs[ch]) {
          html += "<span class=\"field-error-msg\">" + escapeHtml(errs[ch]) + "</span>";
        }
        html += "</div>";
      });
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"submit\" class=\"btn btn-primary btn-sm\">Submit Form</button>";
      html += "<button type=\"button\" class=\"btn btn-warning btn-sm\" id=\"rgb-bad-preset\">Test Invalid Input (300, abc, -5)</button>";
      html += "</div></form>";
      if (validColor) {
        html += "<div class=\"rgb-swatch\" style=\"background:" + escapeHtml(validColor) + ";\">" + escapeHtml(validColor) + "</div>";
      }
      html += "<div class=\"lab-console\" style=\"margin-top:0.75rem;\"><span class=\"lab-console-line " + (validColor ? "ok" : "err") + "\">" + escapeHtml(log) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onsubmit = function (e) {
      if (e.target.id === "lab-rgb-form") {
        e.preventDefault();
        let allValid = true;
        errs = { r: "", g: "", b: "" };
        ["r", "g", "b"].forEach(function (ch) {
          const el = mount.querySelector("#rgb-" + ch);
          const raw = el ? el.value.trim() : "";
          vals[ch] = raw;
          const num = Number(raw);
          if (raw === "" || isNaN(num) || num < 0 || num > 255) {
            errs[ch] = "Must be a number in [0, 255]";
            allValid = false;
          }
        });
        if (allValid) {
          validColor = "rgb(" + Number(vals.r) + ", " + Number(vals.g) + ", " + Number(vals.b) + ")";
          log = "1. event.preventDefault() intercepted submission.\n2. All fields verified as numbers in [0, 255].\n3. Ready to submit programmatically via document.forms!";
        } else {
          validColor = "";
          log = "1. event.preventDefault() stopped submission.\n2. Revealed error messages for invalid fields.";
        }
        markLabExplored(concept.id);
        render();
      }
    };

    mount.onclick = function (e) {
      if (e.target.closest("#rgb-bad-preset")) {
        vals = { r: "300", g: "abc", b: "-5" };
        errs = { r: "", g: "", b: "" };
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountRegexLab(mount, concept) {
    const presets = concept.id === "regex-basics-special-chars"
      ? [
        { label: "/abc/ literal", pattern: "abc", sample: "hello abc 123" },
        { label: "Start ^abc", pattern: "^abc", sample: "abcdef" },
        { label: "End 123$", pattern: "123$", sample: "room 123" },
        { label: "Wildcard c.t", pattern: "^c.t$", sample: "cat" }
      ]
      : [
        { label: "Zip (Study Guide Q4)", pattern: "^[0-9]{5}(-[0-9]{4})?$", sample: "98002-1234" },
        { label: "SSN (Study Guide Q4)", pattern: "^[0-9]{3}-[0-9]{2}-[0-9]{4}$", sample: "123-45-6789" },
        { label: "Password 8-13", pattern: "^.{8,13}$", sample: "SecurePass9" },
        { label: "Company Start (Q4)", pattern: "^(Microsoft|Apple|Nvidia|AMD|Google)", sample: "Nvidia builds GPUs." },
        { label: "bat/cat/mat/sat", pattern: "^[bcms]at$", sample: "cat" },
        { label: "aah, aaah, ...", pattern: "^aa+h$", sample: "aaaah" },
        { label: "ISBN (10 or 13)", pattern: "^([0-9]{10}|[0-9]{13})$", sample: "9780134685991" }
      ];

    let patternStr = presets[0].pattern;
    let testStr = presets[0].sample;

    function updateResult() {
      const badgeEl = mount.querySelector("#rx-result-badge");
      const previewEl = mount.querySelector("#rx-match-preview");
      const formsEl = mount.querySelector("#rx-forms-out");
      if (!badgeEl || !previewEl || !formsEl) return;

      formsEl.textContent = "Literal: /" + patternStr + "/   |   Object: new RegExp('" + patternStr.replace(/'/g, "\\'") + "')";
      try {
        const re = new RegExp(patternStr);
        const matched = re.test(testStr);
        badgeEl.className = "status-badge " + (matched ? "learned" : "in-progress");
        badgeEl.textContent = "pattern.test(input) === " + String(matched);
        const m = re.exec(testStr);
        if (m && m[0].length > 0) {
          const before = testStr.slice(0, m.index);
          const hit = m[0];
          const after = testStr.slice(m.index + hit.length);
          previewEl.innerHTML = escapeHtml(before) + "<span class=\"regex-match-hl\">" + escapeHtml(hit) + "</span>" + escapeHtml(after);
        } else {
          previewEl.textContent = testStr || "(empty string)";
        }
      } catch (err) {
        badgeEl.className = "status-badge";
        badgeEl.textContent = "Invalid Regex";
        previewEl.textContent = "Regex syntax error: " + err.message;
      }
    }

    function render() {
      const tokens = ["^", "$", ".", "[0-9]", "[a-zA-Z]", "*", "+", "?", "(...|...)"];
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive RegExp.test() Tester</span><h3 class=\"lab-title\">Test Grounded Patterns Live Against Any String</h3></div>";
      html += "<span id=\"rx-result-badge\" class=\"status-badge learned\">pattern.test(input)</span></div>";
      html += "<div class=\"lab-row\">";
      presets.forEach(function (p, i) {
        html += "<button type=\"button\" class=\"filter-chip\" data-rx-preset=\"" + i + "\">" + escapeHtml(p.label) + "</button>";
      });
      html += "</div>";
      html += "<div class=\"lab-row\">";
      html += "<input type=\"text\" id=\"rx-pattern-in\" class=\"text-input\" value=\"" + escapeHtml(patternStr) + "\" placeholder=\"Regex pattern without / /\" style=\"font-family:var(--font-mono);\">";
      html += "<input type=\"text\" id=\"rx-test-in\" class=\"text-input\" value=\"" + escapeHtml(testStr) + "\" placeholder=\"Test string...\" style=\"font-family:var(--font-mono);\">";
      html += "</div>";
      html += "<div class=\"lab-row\">";
      tokens.forEach(function (tk) {
        html += "<button type=\"button\" class=\"copy-code-btn\" data-rx-token=\"" + escapeHtml(tk) + "\">+ " + escapeHtml(tk) + "</button>";
      });
      html += "</div>";
      html += "<div id=\"rx-match-preview\" class=\"regex-match-preview\"></div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line\" id=\"rx-forms-out\"></span></div>";
      html += "</div>";
      mount.innerHTML = html;
      updateResult();
    }

    mount.oninput = function (e) {
      if (e.target.id === "rx-pattern-in") patternStr = e.target.value;
      if (e.target.id === "rx-test-in") testStr = e.target.value;
      markLabExplored(concept.id);
      updateResult();
    };

    mount.onclick = function (e) {
      const preBtn = e.target.closest("[data-rx-preset]");
      if (preBtn) {
        const p = presets[Number(preBtn.dataset.rxPreset)];
        if (p) {
          patternStr = p.pattern;
          testStr = p.sample;
          markLabExplored(concept.id);
          render();
        }
        return;
      }
      const tkBtn = e.target.closest("[data-rx-token]");
      if (tkBtn) {
        patternStr += tkBtn.dataset.rxToken === "(...|...)" ? "(a|b)" : tkBtn.dataset.rxToken;
        const pIn = mount.querySelector("#rx-pattern-in");
        if (pIn) pIn.value = patternStr;
        markLabExplored(concept.id);
        updateResult();
      }
    };

    render();
  }

  function mountEs6Lab(mount, concept) {
    const versions = [
      { id: "ES1", year: "1997", note: "First ECMAScript specification created by the Ecma standardization body (PDF 1 p. 1)." },
      { id: "ES2", year: "1998", note: "Second version of ECMAScript (PDF 1 p. 1)." },
      { id: "ES3", year: "2000", note: "Third version of ECMAScript (PDF 1 p. 2)." },
      { id: "ES4", year: "2008", note: "Fourth version milestone listed in JS history (PDF 1 p. 2)." },
      { id: "ES5", year: "2009", note: "Fifth version prior to the major ES6 overhaul (PDF 1 p. 2)." },
      { id: "ES6", year: "2015", note: "Major changes: String template literals, Arrow (lambda) functions, Destructuring assignment, let and const, Spread and rest syntax, Classes (PDF 1 pp. 2–4)." },
      { id: "ES6+", year: "Yearly", note: "ECMAScript is now on a yearly update cadence; browsers slowly introduce features for web applications (PDF 1 pp. 4–5)." }
    ];
    let activeVer = "ES6";
    let blockForm = false;

    function render() {
      const vObj = versions.find(function (v) { return v.id === activeVer; }) || versions[5];
      const arrowCode = blockForm
        ? "const square = (v) => {\n    return v ** 2;\n};"
        : "const square = (v) => v ** 2;";
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive ECMAScript Explorer</span><h3 class=\"lab-title\">Version Timeline &amp; Arrow Function Forms</h3></div>";
      html += "<span class=\"citation-pill\">PDF 1 · pp. 1–5</span></div>";
      html += "<div class=\"timeline-strip\">";
      versions.forEach(function (v) {
        html += "<button type=\"button\" class=\"timeline-node" + (v.id === activeVer ? " active" : "") + "\" data-es-ver=\"" + v.id + "\">" + v.id + " (" + v.year + ")</button>";
      });
      html += "</div>";
      html += "<div class=\"lab-console\" style=\"margin-bottom:0.85rem;\"><span class=\"lab-console-line ok\">" + escapeHtml(vObj.id + " (" + vObj.year + "): " + vObj.note) + "</span></div>";
      html += "<div class=\"lab-row\">";
      html += "<button type=\"button\" class=\"filter-chip" + (!blockForm ? " active" : "") + "\" data-arrow-form=\"expr\">Form 1: (params) =&gt; function-body</button>";
      html += "<button type=\"button\" class=\"filter-chip" + (blockForm ? " active" : "") + "\" data-arrow-form=\"block\">Form 2: (params) =&gt; { function-body }</button>";
      html += "</div>";
      html += "<pre><code>" + escapeHtml(arrowCode) + "</code></pre>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const vBtn = e.target.closest("[data-es-ver]");
      if (vBtn) {
        activeVer = vBtn.dataset.esVer;
        markLabExplored(concept.id);
        render();
        return;
      }
      const fBtn = e.target.closest("[data-arrow-form]");
      if (fBtn) {
        blockForm = fBtn.dataset.arrowForm === "block";
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountToolsArchLab(mount, concept) {
    const tools = [
      { name: "React JS", role: "Popular front-end framework (reactjs.org; can open employment opportunities)." },
      { name: "Angular", role: "Another popular front-end framework." },
      { name: "Vue.js", role: "Another popular front-end framework." },
      { name: "jQuery", role: "Popular wrapper for the JavaScript library." },
      { name: "Node.js", role: "JavaScript runtime environment executing JS outside the browser (web servers & desktop apps)." },
      { name: "Express", role: "A web server written for JavaScript." },
      { name: "TypeScript", role: "A strongly typed JavaScript alternative." }
    ];
    const layers = [
      { id: "front", title: "Front-End JS Framework", sub: "React, Angular, Vue", detail: "Modern distributed web applications build the front-end in a modern JavaScript framework (PDF 1 p. 9)." },
      { id: "server", title: "Thin Server-Side Layer", sub: "Data & Server JS (Node/Express)", detail: "A thin server-side layer primarily responsible for data; Node.js lets web servers execute JS outside the browser (PDF 1 pp. 5–6, 9)." },
      { id: "db", title: "Database / Data Records", sub: "Accounts, Ecommerce, Social", detail: "Persists user accounts, ecommerce items/orders/addresses/payment methods, and social media accounts/posts; dynamically inserted into pages & read from forms (PDF 1 pp. 7–8)." }
    ];
    let selectedTool = "Node.js";
    let selectedLayer = "server";

    function render() {
      const tObj = tools.find(function (t) { return t.name === selectedTool; }) || tools[4];
      const lObj = layers.find(function (l) { return l.id === selectedLayer; }) || layers[1];
      let html = "<div class=\"lab-card\">";
      html += "<div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Interactive Ecosystem &amp; Architecture Explorer</span><h3 class=\"lab-title\">JS Tools Directory &amp; Distributed Web App Layers</h3></div>";
      html += "<span class=\"citation-pill\">PDF 1 · pp. 5–9 · Study Guide Node.js Q1–Q3</span></div>";
      html += "<div class=\"lab-row\">";
      tools.forEach(function (t) {
        html += "<button type=\"button\" class=\"filter-chip" + (t.name === selectedTool ? " active" : "") + "\" data-tool-pick=\"" + escapeHtml(t.name) + "\">" + escapeHtml(t.name) + "</button>";
      });
      html += "</div>";
      html += "<div class=\"lab-console\" style=\"margin-bottom:0.9rem;\"><span class=\"lab-console-line ok\">" + escapeHtml(tObj.name + " -> " + tObj.role) + "</span></div>";
      html += "<div class=\"arch-flow\">";
      layers.forEach(function (l) {
        html += "<button type=\"button\" class=\"arch-box" + (l.id === selectedLayer ? " active" : "") + "\" data-arch-layer=\"" + l.id + "\"><strong>" + escapeHtml(l.title) + "</strong><span>" + escapeHtml(l.sub) + "</span></button>";
      });
      html += "</div>";
      html += "<div class=\"lab-console\"><span class=\"lab-console-line\">" + escapeHtml(lObj.title + ": " + lObj.detail) + "</span></div>";
      html += "</div>";
      mount.innerHTML = html;
    }

    mount.onclick = function (e) {
      const tBtn = e.target.closest("[data-tool-pick]");
      if (tBtn) {
        selectedTool = tBtn.dataset.toolPick;
        markLabExplored(concept.id);
        render();
        return;
      }
      const lBtn = e.target.closest("[data-arch-layer]");
      if (lBtn) {
        selectedLayer = lBtn.dataset.archLayer;
        markLabExplored(concept.id);
        render();
      }
    };

    render();
  }

  function mountFallbackLab(mount, concept) {
    mount.innerHTML = "<div class=\"lab-card\"><div class=\"lab-header\"><div class=\"lab-title-group\"><span class=\"lab-kicker\">Self-Check Activity</span><h3 class=\"lab-title\">Active Recall Prompt for Imported Module</h3></div></div><p class=\"lab-desc\">Toggle Recall Mode above to quiz yourself on the terms in this custom module, then click below once reviewed.</p><button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"lab-fallback-done\">Mark Lab Activity Complete</button></div>";
    mount.onclick = function (e) {
      if (e.target.closest("#lab-fallback-done")) {
        markLabExplored(concept.id);
        showToast("Activity marked complete!");
      }
    };
  }

  function renderStudyTopicPicker(catalog) {
    const picker = document.getElementById("study-topic-picker");
    const validIds = catalog.modules.map(function (m) { return m.id; });
    state.studyModuleFilters = state.studyModuleFilters.filter(function (id) {
      return validIds.indexOf(id) !== -1;
    });
    if (state.studyModuleFilters.length >= catalog.modules.length && catalog.modules.length > 0) {
      state.studyModuleFilters = [];
    }

    if (picker) {
      const allActive = state.studyModuleFilters.length === 0;
      const summaryText = allActive
        ? "All " + catalog.modules.length + " topics included"
        : state.studyModuleFilters.length + " of " + catalog.modules.length + " topic" + (state.studyModuleFilters.length === 1 ? "" : "s") + " selected";

      let html = "<div class=\"study-topic-picker-header\">";
      html += "<span>Topics to Review <span class=\"muted-text\" style=\"font-weight:500;\">(click any combination)</span></span>";
      html += "<span class=\"study-topic-summary\">" + escapeHtml(summaryText) + "</span>";
      html += "</div>";
      html += "<div class=\"study-topic-chips\" role=\"group\" aria-label=\"Topic filter checkboxes\">";
      html += "<button type=\"button\" class=\"topic-toggle-chip all-chip" + (allActive ? " active" : "") + "\" data-study-topic=\"all\" aria-pressed=\"" + (allActive ? "true" : "false") + "\">" + (allActive ? "✓ " : "") + "All Topics</button>";
      catalog.modules.forEach(function (mod) {
        const selected = !allActive && state.studyModuleFilters.indexOf(mod.id) !== -1;
        html += "<button type=\"button\" class=\"topic-toggle-chip" + (selected ? " active" : "") + "\" data-study-topic=\"" + escapeHtml(mod.id) + "\" aria-pressed=\"" + (selected ? "true" : "false") + "\">" + (selected ? "✓ " : "") + escapeHtml(mod.order + ". " + mod.title) + "</button>";
      });
      html += "</div>";
      picker.innerHTML = html;
    }

    const learnedToggle = document.getElementById("study-learned-only");
    if (learnedToggle) {
      learnedToggle.checked = Boolean(state.studyLearnedOnly);
    }
  }

  function getScopedFlashcards(catalog) {
    return catalog.flashcards.filter(function (card) {
      if (!matchesStudyModuleFilter(card.moduleId)) return false;
      if (state.studyLearnedOnly && getConceptStatus(card.conceptId) !== "learned") return false;
      const st = getFlashcardStatus(card.id);
      if (ui.fcFilter !== "all" && st !== ui.fcFilter) return false;
      return true;
    });
  }

  function getScopedQuizQuestions(catalog) {
    return catalog.quiz.filter(function (q) {
      if (!matchesStudyModuleFilter(q.moduleId)) return false;
      if (state.studyLearnedOnly && getConceptStatus(q.conceptId) !== "learned") return false;
      if (ui.quizTypeFilter !== "all" && q.type !== ui.quizTypeFilter) return false;
      return true;
    });
  }

  function syncFlashcardDeck(catalog, forceReset) {
    const scoped = getScopedFlashcards(catalog);
    const scopedIds = scoped.map(function (c) { return c.id; });
    if (forceReset || !ui.fcDeckIds.length) {
      ui.fcDeckIds = scopedIds;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      return;
    }
    const filtered = ui.fcDeckIds.filter(function (id) { return scopedIds.indexOf(id) !== -1; });
    scopedIds.forEach(function (id) {
      if (filtered.indexOf(id) === -1) filtered.push(id);
    });
    ui.fcDeckIds = filtered;
    if (ui.fcIndex >= ui.fcDeckIds.length) {
      ui.fcIndex = Math.max(0, ui.fcDeckIds.length - 1);
      ui.fcFlipped = false;
    }
  }

  function syncQuizDeck(catalog, forceReset) {
    const scoped = getScopedQuizQuestions(catalog);
    const scopedIds = scoped.map(function (q) { return q.id; });
    const sameSet = !forceReset && ui.quizIds.length === scopedIds.length && ui.quizIds.every(function (id) {
      return scopedIds.indexOf(id) !== -1;
    });
    if (!sameSet) {
      ui.quizIds = scopedIds;
      ui.quizIndex = 0;
      ui.quizAnswered = false;
      ui.quizLastResult = null;
      ui.quizScore = 0;
      ui.quizCompleted = false;
    }
  }

  function renderStudyView() {
    const catalog = getCatalog();
    renderStudyTopicPicker(catalog);
    updateGlobalProgress();

    const scopedAllFc = catalog.flashcards.filter(function (card) {
      if (!matchesStudyModuleFilter(card.moduleId)) return false;
      if (state.studyLearnedOnly && getConceptStatus(card.conceptId) !== "learned") return false;
      return true;
    });
    const scopedAllQuiz = getScopedQuizQuestions(catalog);
    const reviewQueue = getReviewQueue(catalog, true);

    const fcCountEl = document.getElementById("tab-flashcards-count");
    const quizCountEl = document.getElementById("tab-quiz-count");
    const revCountEl = document.getElementById("tab-review-count");
    if (fcCountEl) fcCountEl.textContent = String(scopedAllFc.length);
    if (quizCountEl) quizCountEl.textContent = String(scopedAllQuiz.length);
    if (revCountEl) revCountEl.textContent = String(reviewQueue.length);

    document.querySelectorAll(".study-tab").forEach(function (btn) {
      const active = btn.dataset.studyTab === state.activeStudyTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".study-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.id === "study-panel-" + state.activeStudyTab);
    });

    if (state.activeStudyTab === "flashcards") {
      syncFlashcardDeck(catalog, false);
      renderFlashcardsPanel(catalog);
    } else if (state.activeStudyTab === "quiz") {
      syncQuizDeck(catalog, false);
      renderQuizPanel(catalog);
    } else if (state.activeStudyTab === "review") {
      renderReviewPanel(catalog);
    }
  }

  function renderFlashcardsPanel(catalog) {
    const stage = document.getElementById("flashcard-stage");
    const counter = document.getElementById("fc-counter");
    const controls = document.getElementById("flashcard-controls");
    if (!stage || !counter || !controls) return;

    document.querySelectorAll("[data-fc-filter]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.fcFilter === ui.fcFilter);
    });

    if (!ui.fcDeckIds.length) {
      counter.textContent = "0 / 0";
      controls.classList.add("hidden");
      const reason = state.studyLearnedOnly
        ? "Mark at least one concept as Learned in Section 1 (Learn), or uncheck \"Learned concepts only\"."
        : "No flashcards match the current module and status filter.";
      stage.innerHTML = "<div class=\"empty-state-card\"><h2>No Flashcards in This Filter</h2><p>" + escapeHtml(reason) + "</p><button type=\"button\" class=\"btn btn-secondary\" id=\"fc-reset-filters-btn\">Show All Flashcards</button></div>";
      return;
    }

    controls.classList.remove("hidden");
    const currentId = ui.fcDeckIds[ui.fcIndex];
    const card = catalog.flashcards.find(function (c) { return c.id === currentId; });
    if (!card) return;

    const mod = getModuleById(catalog, card.moduleId);
    const cardStatus = getFlashcardStatus(card.id);
    const statusLabel = cardStatus === "mastered" ? "Mastered" : cardStatus === "still-learning" ? "Still Learning" : "Unreviewed";
    const statusClass = cardStatus === "mastered" ? "learned" : cardStatus === "still-learning" ? "in-progress" : "not-started";

    counter.textContent = (ui.fcIndex + 1) + " / " + ui.fcDeckIds.length;

    let html = "";
    html += "<div class=\"flashcard-scene\" id=\"active-flashcard-scene\" tabindex=\"0\" role=\"button\" aria-label=\"Flip flashcard\">";
    html += "<div class=\"flashcard-card" + (ui.fcFlipped ? " flipped" : "") + "\">";
    html += "<div class=\"flashcard-face flashcard-front\">";
    html += "<div class=\"fc-face-top\"><span class=\"module-tag\">" + escapeHtml(mod ? mod.title : "Module") + "</span><span class=\"status-badge " + statusClass + "\">" + statusLabel + "</span></div>";
    html += "<div class=\"fc-face-body\"><span class=\"fc-face-label\">Question / Concept</span><p class=\"fc-prompt\">" + escapeHtml(card.front) + "</p></div>";
    html += "<div class=\"fc-face-bottom\"><span>Click card or press Space to reveal answer</span><span class=\"citation-pill\">Source-grounded</span></div>";
    html += "</div>";

    html += "<div class=\"flashcard-face flashcard-back\">";
    html += "<div class=\"fc-face-top\"><span class=\"module-tag\">" + escapeHtml(mod ? mod.title : "Module") + "</span><span class=\"status-badge " + statusClass + "\">" + statusLabel + "</span></div>";
    html += "<div class=\"fc-face-body\"><span class=\"fc-face-label\">Source Answer</span><p class=\"fc-answer\">" + escapeHtml(card.back) + "</p></div>";
    html += "<div class=\"fc-face-bottom\"><span class=\"citation-pill\">Ref: " + escapeHtml(card.citation) + "</span><span>Rate below to update review queue</span></div>";
    html += "</div>";
    html += "</div></div>";

    stage.innerHTML = html;

    const prevBtn = document.getElementById("fc-prev-btn");
    const nextBtn = document.getElementById("fc-next-btn");
    if (prevBtn) prevBtn.disabled = ui.fcIndex <= 0;
    if (nextBtn) nextBtn.disabled = ui.fcIndex >= ui.fcDeckIds.length - 1;
  }

  function rateCurrentFlashcard(newStatus) {
    const catalog = getCatalog();
    const cardId = ui.fcDeckIds[ui.fcIndex];
    if (!cardId) return;

    state.flashcardStatus[cardId] = newStatus;
    saveState();

    if (newStatus === "still-learning") {
      showToast("Marked \"Still Learning\" and added to Missed-Concept Review.");
    } else {
      showToast("Marked \"Mastered\"!");
    }

    const oldLen = ui.fcDeckIds.length;
    syncFlashcardDeck(catalog, false);
    if (ui.fcDeckIds.length === oldLen && ui.fcIndex < ui.fcDeckIds.length - 1) {
      ui.fcIndex += 1;
    }
    ui.fcFlipped = false;
    renderStudyView();
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function normalizeShortAnswer(input) {
    return String(input || "")
      .trim()
      .toLowerCase()
      .replace(/;+$/, "")
      .replace(/\s+/g, " ");
  }

  function isShortAnswerCorrect(question, userInput) {
    const norm = normalizeShortAnswer(userInput);
    if (!norm) return false;
    return (question.acceptedAnswers || []).some(function (ans) {
      return normalizeShortAnswer(ans) === norm;
    });
  }

  function createSandboxDocument(initialMarkup) {
    const sandboxBody = document.createElement("div");
    sandboxBody.innerHTML = initialMarkup || "";
    return {
      body: sandboxBody,
      createElement: function (tag) { return document.createElement(tag); },
      querySelector: function (sel) { return sandboxBody.querySelector(sel); },
      querySelectorAll: function (sel) { return sandboxBody.querySelectorAll(sel); },
      getElementById: function (id) { return sandboxBody.querySelector("#" + id); },
      getElementsByTagName: function (tag) { return sandboxBody.getElementsByTagName(tag); },
      getElementsByClassName: function (cls) { return sandboxBody.getElementsByClassName(cls); }
    };
  }

  function runWithMocks(code, mockConsole, mockDocument) {
    const fn = new Function("console", "document", "\"use strict\";\n" + code);
    return fn(mockConsole, mockDocument);
  }

  function makeMockConsole(logsArr) {
    return {
      log: function () {
        const parts = [];
        for (let i = 0; i < arguments.length; i += 1) {
          parts.push(formatConsoleArg(arguments[i]));
        }
        logsArr.push(parts.join(" "));
      }
    };
  }

  function evaluateCodingQuiz(question, userCode) {
    const src = String(userCode || "");
    const key = question.runnerKey;
    const logs = [];
    const checks = [];
    let error = null;

    try {
      if (key === "code-review-object") {
        const res = runWithMocks(src + "\nreturn typeof review !== 'undefined' ? review : null;", makeMockConsole(logs), createSandboxDocument(""));
        const isObj = Boolean(res && typeof res === "object" && !Array.isArray(res));
        const hasUser = isObj && typeof res.username === "string" && res.username.trim().length > 0;
        const hasRating = isObj && typeof res.rating === "number" && res.rating >= 1 && res.rating <= 5;
        const hasFav = isObj && typeof res.favorited === "boolean";
        const hasText = isObj && Object.keys(res).some(function (k) {
          return k !== "username" && typeof res[k] === "string" && res[k].trim().length > 0;
        });
        checks.push({ label: "Defines a review object literal", passed: isObj });
        checks.push({ label: "Includes string username property", passed: hasUser });
        checks.push({ label: "Includes numeric rating from 1 to 5", passed: hasRating });
        checks.push({ label: "Includes boolean favorited property", passed: hasFav });
        checks.push({ label: "Includes a review text string property", passed: hasText });
      } else if (key === "code-movie-access") {
        const setup = question.code + "\n";
        runWithMocks(setup + src, makeMockConsole(logs), createSandboxDocument(""));
        const joined = logs.join("\n");
        checks.push({ label: "Reads properties from movie object", passed: /movie(\.|\[)/.test(src) });
        checks.push({ label: "Logs movie length (178)", passed: joined.indexOf("178") !== -1 });
        checks.push({ label: "Logs movie genre (Fantasy)", passed: joined.indexOf("Fantasy") !== -1 });
        checks.push({ label: "Logs first actor (Elijah Wood)", passed: joined.indexOf("Elijah Wood") !== -1 });
        checks.push({ label: "Logs director's first and last name (Peter & Jackson)", passed: joined.indexOf("Peter") !== -1 && joined.indexOf("Jackson") !== -1 });
      } else if (key === "code-prices-replace") {
        const setup = question.code + "\n";
        const res = runWithMocks(setup + src + "\nreturn prices;", makeMockConsole(logs), createSandboxDocument(""));
        const okArr = Array.isArray(res);
        checks.push({ label: "Uses prices.length dynamically", passed: /prices\.length/.test(src) });
        checks.push({ label: "Keeps array length at 3 (replaces instead of appending)", passed: okArr && res.length === 3 });
        checks.push({ label: "Last element is now 9.99 while earlier elements remain unchanged", passed: okArr && res[0] === 0.99 && res[1] === 2.59 && res[2] === 9.99 });
      } else if (key === "code-array-loops") {
        const setup = question.code + "\n";
        runWithMocks(setup + src, makeMockConsole(logs), createSandboxDocument(""));
        const countOf = function (word) { return logs.filter(function (l) { return l.indexOf(word) !== -1; }).length; };
        checks.push({ label: "Includes a traditional for loop using items.length", passed: /for\s*\([^)]*items\.length[^)]*\)/.test(src) });
        checks.push({ label: "Includes a for...of loop over items", passed: /for\s*\([^)]*\bof\s+items\s*\)/.test(src) });
        checks.push({ label: "Both loops print all 3 items (Flour, Baking Soda, Sugar)", passed: countOf("Flour") >= 2 && countOf("Baking Soda") >= 2 && countOf("Sugar") >= 2 });
      } else if (key === "code-dom-ul") {
        const mockDoc = createSandboxDocument("");
        runWithMocks(src, makeMockConsole(logs), mockDoc);
        const ul = mockDoc.body.querySelector("ul");
        const lis = ul ? Array.from(ul.querySelectorAll("li")).map(function (el) { return el.textContent.trim(); }) : [];
        checks.push({ label: "Avoids innerHTML", passed: !/innerHTML/.test(src) });
        checks.push({ label: "Uses document.createElement() and appendChild()", passed: /createElement\s*\(/.test(src) && /appendChild\s*\(/.test(src) });
        checks.push({ label: "Appends a <ul> to document.body", passed: Boolean(ul) });
        checks.push({ label: "Contains <li> items: Flour, Baking Soda, Sugar", passed: lis.length === 3 && lis[0] === "Flour" && lis[1] === "Baking Soda" && lis[2] === "Sugar" });
      } else if (key === "code-dom-qsa") {
        const mockDoc = createSandboxDocument("<p>One</p><p>Two</p><span class=\"important\">Alert</span><input type=\"text\">");
        runWithMocks(src, makeMockConsole(logs), mockDoc);
        const ps = Array.from(mockDoc.body.querySelectorAll("p"));
        const imp = mockDoc.body.querySelector(".important");
        const inp = mockDoc.body.querySelector("input");
        checks.push({ label: "Uses querySelectorAll()", passed: /querySelectorAll\s*\(/.test(src) });
        checks.push({ label: "Applies backgroundColor to every <p> element", passed: ps.length === 2 && ps.every(function (p) { return Boolean(p.style.backgroundColor); }) });
        checks.push({ label: "Appends \"!\" to .important element text", passed: Boolean(imp && imp.textContent.trim() === "Alert!") });
        checks.push({ label: "Adds class \"form-element\" to <input>", passed: Boolean(inp && inp.classList.contains("form-element")) });
      } else if (key === "code-event-mousemove") {
        const mockDoc = createSandboxDocument("<textarea></textarea>");
        runWithMocks(src, makeMockConsole(logs), mockDoc);
        const ta = mockDoc.body.querySelector("textarea");
        if (ta) {
          ta.dispatchEvent(new Event("mousemove"));
        }
        checks.push({ label: "Uses addEventListener() with \"mousemove\" (omitting \"on\")", passed: /addEventListener\s*\(\s*["']mousemove["']/.test(src) && !/["']onmousemove["']/.test(src) });
        checks.push({ label: "Handler executes when mousemove fires on <textarea>", passed: logs.length > 0 });
      } else if (key === "code-event-stop") {
        const fnRes = runWithMocks(src + "\nreturn typeof handleClick === 'function' ? handleClick : null;", makeMockConsole(logs), createSandboxDocument(""));
        let pdCalled = false;
        let spCalled = false;
        if (typeof fnRes === "function") {
          fnRes({
            preventDefault: function () { pdCalled = true; },
            stopPropagation: function () { spCalled = true; }
          });
        }
        checks.push({ label: "Defines function handleClick(event)", passed: typeof fnRes === "function" });
        checks.push({ label: "Calls event.preventDefault()", passed: pdCalled });
        checks.push({ label: "Calls event.stopPropagation()", passed: spCalled });
      } else if (key === "code-json-roundtrip") {
        const setup = question.code + "\n";
        const res = runWithMocks(setup + src + "\nreturn { jsonText: typeof jsonText !== 'undefined' ? jsonText : null, parsedBook: typeof parsedBook !== 'undefined' ? parsedBook : null };", makeMockConsole(logs), createSandboxDocument(""));
        checks.push({ label: "Uses JSON.stringify() and JSON.parse()", passed: /JSON\.stringify\s*\(/.test(src) && /JSON\.parse\s*\(/.test(src) });
        checks.push({ label: "jsonText is a JSON string with quoted properties", passed: typeof res.jsonText === "string" && res.jsonText.indexOf("\"title\"") !== -1 });
        checks.push({ label: "parsedBook is a JS object with title \"Dune\" and pages 412", passed: Boolean(res.parsedBook && typeof res.parsedBook === "object" && res.parsedBook.title === "Dune" && res.parsedBook.pages === 412) });
      } else if (key === "code-forms-radios") {
        const mockDoc = createSandboxDocument("<input type=\"radio\" name=\"choice\" value=\"apple\"><input type=\"radio\" name=\"choice\" value=\"banana\" checked><input type=\"radio\" name=\"choice\" value=\"cherry\">");
        runWithMocks(src, makeMockConsole(logs), mockDoc);
        checks.push({ label: "Selects radio buttons with querySelectorAll() for name=\"choice\"", passed: /querySelectorAll\s*\([^)]*choice/.test(src) });
        checks.push({ label: "Checks .checked and reads .value", passed: /\.checked\b/.test(src) && /\.value\b/.test(src) });
        checks.push({ label: "Logs selected radio value (\"banana\") only", passed: logs.indexOf("banana") !== -1 && logs.indexOf("apple") === -1 && logs.indexOf("cherry") === -1 });
      } else if (key === "code-regex-ssn") {
        const validLogs = [];
        const invalidLogs = [];
        runWithMocks("let userInput = \"123-45-6789\";\n" + src, makeMockConsole(validLogs), createSandboxDocument(""));
        runWithMocks("let userInput = \"12-345-6789\";\n" + src, makeMockConsole(invalidLogs), createSandboxDocument(""));
        logs.push("Test \"123-45-6789\" -> " + (validLogs.join(", ") || "(no output)"));
        logs.push("Test \"12-345-6789\" -> " + (invalidLogs.join(", ") || "(no output)"));
        checks.push({ label: "Uses RegExp .test() inside an if statement", passed: /if\s*\([^)]*\.test\s*\(/.test(src) });
        checks.push({ label: "Logs \"Valid\" for \"123-45-6789\"", passed: validLogs.some(function (l) { return l.toLowerCase().indexOf("valid") !== -1 && l.toLowerCase().indexOf("invalid") === -1; }) });
        checks.push({ label: "Logs \"Invalid\" for \"12-345-6789\"", passed: invalidLogs.some(function (l) { return l.toLowerCase().indexOf("invalid") !== -1; }) });
      } else if (key === "code-regex-company") {
        const pat = runWithMocks(src + "\nreturn typeof pattern !== 'undefined' ? pattern : null;", makeMockConsole(logs), createSandboxDocument(""));
        const isRe = pat instanceof RegExp;
        const hitsAll = isRe && ["Microsoft Surface", "Apple Mac", "Nvidia GPU", "AMD Ryzen", "Google Search"].every(function (s) { return pat.test(s); });
        const rejectsMiddle = isRe && !pat.test("I like Apple products");
        checks.push({ label: "Defines a RegExp assigned to pattern", passed: isRe });
        checks.push({ label: "Matches sentences starting with Microsoft, Apple, Nvidia, AMD, or Google", passed: hitsAll });
        checks.push({ label: "Rejects \"I like Apple products\" (anchored at start with ^)", passed: rejectsMiddle });
      } else if (key === "code-es6-arrow") {
        const fnRes = runWithMocks(src + "\nreturn typeof square === 'function' ? square : null;", makeMockConsole(logs), createSandboxDocument(""));
        checks.push({ label: "Uses ES6 arrow function syntax (=>)", passed: /=>/.test(src) });
        checks.push({ label: "square(4) returns 16", passed: typeof fnRes === "function" && fnRes(4) === 16 });
        checks.push({ label: "square(3) returns 9", passed: typeof fnRes === "function" && fnRes(3) === 9 });
      } else {
        const run = runSandboxedJs(src, question.code || "");
        if (!run.ok) error = run.error;
        run.logs.forEach(function (l) { logs.push(l); });
        checks.push({ label: "Code executes without syntax or runtime errors", passed: run.ok && src.trim().length > 0 });
      }
    } catch (err) {
      error = err.name + ": " + err.message;
    }

    const isCorrect = !error && checks.length > 0 && checks.every(function (c) { return c.passed; });
    return { isCorrect: isCorrect, checks: checks, logs: logs, error: error, userText: src };
  }

  function renderCodeChecksHtml(result, solution) {
    let html = "";
    if (result.error || (result.logs && result.logs.length)) {
      html += "<div class=\"lab-console\" style=\"margin-top:0.75rem;\">";
      if (result.error) {
        html += "<span class=\"lab-console-line err\">" + escapeHtml(result.error) + "</span>";
      }
      if (result.logs && result.logs.length) {
        result.logs.forEach(function (line) {
          html += "<span class=\"lab-console-line ok\">&gt; " + escapeHtml(line) + "</span>";
        });
      }
      html += "</div>";
    }
    if (Array.isArray(result.checks) && result.checks.length) {
      html += "<div class=\"code-checks-summary\">";
      result.checks.forEach(function (c) {
        html += "<div class=\"code-check-row " + (c.passed ? "pass" : "fail") + "\"><span>" + (c.passed ? "✓" : "✗") + "</span><span>" + escapeHtml(c.label) + "</span></div>";
      });
      html += "</div>";
    }
    if (solution) {
      html += "<details class=\"code-solution-details\"><summary>Show Sample Solution</summary><div class=\"code-solution-body\"><pre><code>" + escapeHtml(solution) + "</code></pre></div></details>";
    }
    return html;
  }

  function recordQuizOutcome(questionId, isCorrect) {
    const idx = state.missedQuizIds.indexOf(questionId);
    if (isCorrect) {
      if (idx !== -1) {
        state.missedQuizIds.splice(idx, 1);
      }
    } else if (idx === -1) {
      state.missedQuizIds.push(questionId);
    }
    saveState();
    updateGlobalProgress();
  }

  function renderQuizPanel(catalog) {
    const container = document.getElementById("quiz-container");
    const scorePill = document.getElementById("quiz-score-pill");
    if (!container || !scorePill) return;

    document.querySelectorAll("[data-quiz-type]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.quizType === ui.quizTypeFilter);
    });

    const total = ui.quizIds.length;
    const answeredSoFar = ui.quizCompleted ? total : ui.quizIndex + (ui.quizAnswered ? 1 : 0);
    scorePill.textContent = "Score: " + ui.quizScore + " / " + answeredSoFar;

    if (!total) {
      const reason = state.studyLearnedOnly
        ? "Mark at least one concept as Learned in Section 1, or uncheck \"Learned concepts only\"."
        : "No quiz questions match this module and question-type filter.";
      container.innerHTML = "<div class=\"empty-state-card\"><h2>No Quiz Questions Available</h2><p>" + escapeHtml(reason) + "</p><button type=\"button\" class=\"btn btn-secondary\" id=\"quiz-reset-filters-btn\">Show All Questions</button></div>";
      return;
    }

    if (ui.quizCompleted) {
      const pct = Math.round((ui.quizScore / total) * 100);
      const missedCount = getReviewQueue(catalog, false).length;
      let summaryHtml = "<div class=\"quiz-card\">";
      summaryHtml += "<h2>Practice Quiz Complete</h2>";
      summaryHtml += "<p class=\"muted-text\">Every incorrect answer was automatically added to your Missed-Concept Review queue.</p>";
      summaryHtml += "<div class=\"summary-stats-grid\">";
      summaryHtml += "<div class=\"stat-tile\"><span class=\"stat-value\">" + pct + "%</span><span class=\"stat-label\">Accuracy</span></div>";
      summaryHtml += "<div class=\"stat-tile\"><span class=\"stat-value\">" + ui.quizScore + " / " + total + "</span><span class=\"stat-label\">Correct</span></div>";
      summaryHtml += "<div class=\"stat-tile\"><span class=\"stat-value\">" + missedCount + "</span><span class=\"stat-label\">In Review Queue</span></div>";
      summaryHtml += "</div>";
      summaryHtml += "<div class=\"quiz-actions-row\">";
      summaryHtml += "<button type=\"button\" class=\"btn btn-secondary\" id=\"quiz-summary-restart\">Retake Quiz</button>";
      if (missedCount > 0) {
        summaryHtml += "<button type=\"button\" class=\"btn btn-primary\" id=\"quiz-go-review\">Open Missed-Concept Review (" + missedCount + ")</button>";
      }
      summaryHtml += "</div></div>";
      container.innerHTML = summaryHtml;
      return;
    }

    const qId = ui.quizIds[ui.quizIndex];
    const q = catalog.quiz.find(function (item) { return item.id === qId; });
    if (!q) return;

    const mod = getModuleById(catalog, q.moduleId);
    const pct = Math.round(((ui.quizIndex + (ui.quizAnswered ? 1 : 0)) / total) * 100);

    const qTypeLabel = q.type === "mcq" ? "Multiple Choice" : q.type === "code" ? "Coding Problem" : "Short Answer";
    let html = "<div class=\"quiz-card\">";
    html += "<div class=\"quiz-progress-row\">";
    html += "<span class=\"module-tag\">" + escapeHtml(mod ? mod.title : "Module") + " · " + qTypeLabel + "</span>";
    html += "<span class=\"counter-label\">Question " + (ui.quizIndex + 1) + " of " + total + "</span>";
    html += "</div>";
    html += "<div class=\"progress-track\"><div class=\"progress-fill\" style=\"width:" + pct + "%;\"></div></div>";
    html += "<p class=\"quiz-question-text\">" + escapeHtml(q.prompt) + "</p>";

    if (q.code) {
      html += "<pre class=\"quiz-code\"><code>" + escapeHtml(q.code) + "</code></pre>";
    }

    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D", "E"];
      const optOrder = getOptionDisplayOrder(ui.quizOptionOrder, q);
      html += "<div class=\"quiz-options\">";
      optOrder.forEach(function (origIdx, displayPos) {
        const opt = q.options[origIdx];
        let extraClass = "";
        if (ui.quizAnswered && ui.quizLastResult) {
          if (origIdx === q.correctIndex) {
            extraClass = " selected-correct";
          } else if (origIdx === ui.quizLastResult.selectedIndex && !ui.quizLastResult.isCorrect) {
            extraClass = " selected-wrong";
          }
        }
        html += "<button type=\"button\" class=\"quiz-option-btn" + extraClass + "\" data-quiz-option=\"" + origIdx + "\"" + (ui.quizAnswered ? " disabled" : "") + ">";
        html += "<span class=\"option-letter\">" + (letters[displayPos] || displayPos + 1) + "</span>";
        html += "<span>" + escapeHtml(opt) + "</span>";
        html += "</button>";
      });
      html += "</div>";
    } else if (q.type === "code") {
      const prevCode = ui.quizLastResult && ui.quizLastResult.userText ? ui.quizLastResult.userText : "";
      html += "<form id=\"quiz-code-form\">";
      html += "<div class=\"code-editor-shell\">";
      html += "<div class=\"code-editor-bar\"><span>quiz-solution.js (Tab inserts 2 spaces)</span><span>Runs live unit checks</span></div>";
      html += "<textarea id=\"quiz-code-input\" class=\"code-editor-textarea\" spellcheck=\"false\" placeholder=\"" + escapeHtml(q.placeholder || "Write your JavaScript code here...") + "\"" + (ui.quizAnswered ? " disabled" : "") + ">" + escapeHtml(prevCode) + "</textarea>";
      html += "</div>";
      html += "<div class=\"lab-row\" style=\"margin-bottom:0;\">";
      html += "<button type=\"submit\" class=\"btn btn-primary\"" + (ui.quizAnswered ? " disabled" : "") + ">Run &amp; Check Code</button>";
      html += "</div></form>";
    } else {
      const prevVal = ui.quizLastResult && ui.quizLastResult.userText ? ui.quizLastResult.userText : "";
      html += "<form id=\"quiz-short-form\" class=\"short-answer-form\">";
      html += "<input type=\"text\" id=\"quiz-short-input\" class=\"text-input\" placeholder=\"" + escapeHtml(q.placeholder || "Type your answer...") + "\" value=\"" + escapeHtml(prevVal) + "\" autocomplete=\"off\"" + (ui.quizAnswered ? " disabled" : "") + ">";
      html += "<button type=\"submit\" class=\"btn btn-primary\"" + (ui.quizAnswered ? " disabled" : "") + ">Check Answer</button>";
      html += "</form>";
    }

    if (ui.quizAnswered && ui.quizLastResult) {
      const cls = ui.quizLastResult.isCorrect ? "correct" : "incorrect";
      const heading = ui.quizLastResult.isCorrect
        ? "Correct!"
        : "Not quite — added to Missed-Concept Review." + (q.type === "short" ? " Expected: " + q.displayAnswer : "");
      html += "<div class=\"feedback-box " + cls + "\">";
      html += "<div class=\"feedback-title\">" + escapeHtml(heading) + "</div>";
      html += "<p class=\"feedback-body\">" + escapeHtml(q.explanation) + "</p>";
      html += "<span class=\"citation-pill\">Source Reference: " + escapeHtml(q.citation) + "</span>";
      if (q.type === "code") {
        html += renderCodeChecksHtml(ui.quizLastResult, q.solution);
      }
      html += "</div>";
    }

    html += "<div class=\"quiz-actions-row\">";
    html += "<span class=\"muted-text small-text\">Source: " + escapeHtml(q.citation) + "</span>";
    if (ui.quizAnswered) {
      const btnLabel = ui.quizIndex < total - 1 ? "Next Question" : "Finish Quiz";
      html += "<button type=\"button\" class=\"btn btn-primary\" id=\"quiz-next-btn\">" + btnLabel + "</button>";
    }
    html += "</div></div>";

    container.innerHTML = html;

    if (q.type === "short" && !ui.quizAnswered) {
      const shortInput = document.getElementById("quiz-short-input");
      if (shortInput) shortInput.focus();
    }
  }

  function renderReviewPanel(catalog) {
    const container = document.getElementById("review-container");
    if (!container) return;

    const queue = getReviewQueue(catalog, true);
    const totalAllModules = getReviewQueue(catalog, false).length;

    if (!queue.length) {
      let emptyHtml = "<div class=\"empty-state-card\">";
      if (totalAllModules > 0 && state.studyModuleFilters.length > 0) {
        emptyHtml += "<h2>No Missed Items in Selected Topics</h2>";
        emptyHtml += "<p>You have " + totalAllModules + " missed concept(s) waiting in other topics.</p>";
        emptyHtml += "<button type=\"button\" class=\"btn btn-primary\" id=\"review-show-all-modules\">Show All Missed Concepts</button>";
      } else {
        emptyHtml += "<h2>All Clear — Zero Missed Concepts!</h2>";
        emptyHtml += "<p>Any flashcard marked \"Still Learning\" or practice quiz question answered incorrectly will appear here automatically until you master it.</p>";
        emptyHtml += "<div class=\"fc-nav-group\" style=\"justify-content:center;\">";
        emptyHtml += "<button type=\"button\" class=\"btn btn-primary\" data-jump-study-tab=\"quiz\">Take Practice Quiz</button>";
        emptyHtml += "<button type=\"button\" class=\"btn btn-secondary\" data-jump-study-tab=\"flashcards\">Study Flashcards</button>";
        emptyHtml += "</div>";
      }
      emptyHtml += "</div>";
      container.innerHTML = emptyHtml;
      return;
    }

    if (ui.reviewIndex >= queue.length) {
      ui.reviewIndex = 0;
    }

    const fcCount = queue.filter(function (entry) { return entry.kind === "flashcard"; }).length;
    const quizCount = queue.filter(function (entry) { return entry.kind === "quiz"; }).length;
    const active = queue[ui.reviewIndex];
    const mod = getModuleById(catalog, active.item.moduleId);

    let html = "<div class=\"review-header-bar\">";
    html += "<div class=\"review-queue-pills\">";
    html += "<span class=\"status-badge in-progress\">" + fcCount + " Still-Learning Flashcards</span>";
    html += "<span class=\"status-badge\" style=\"background:var(--danger-soft);color:var(--danger);\">" + quizCount + " Missed Quiz Questions</span>";
    html += "</div>";
    html += "<span class=\"counter-label\">Queue Item " + (ui.reviewIndex + 1) + " of " + queue.length + "</span>";
    html += "</div>";

    if (active.kind === "flashcard") {
      const card = active.item;
      html += "<div class=\"flashcard-stage\">";
      html += "<div class=\"flashcard-scene\" id=\"review-flashcard-scene\" tabindex=\"0\" role=\"button\" aria-label=\"Flip missed flashcard\">";
      html += "<div class=\"flashcard-card" + (ui.reviewFlipped ? " flipped" : "") + "\">";
      html += "<div class=\"flashcard-face flashcard-front\">";
      html += "<div class=\"fc-face-top\"><span class=\"module-tag\">Missed Flashcard · " + escapeHtml(mod ? mod.title : "") + "</span><span class=\"status-badge in-progress\">Still Learning</span></div>";
      html += "<div class=\"fc-face-body\"><span class=\"fc-face-label\">Question / Concept</span><p class=\"fc-prompt\">" + escapeHtml(card.front) + "</p></div>";
      html += "<div class=\"fc-face-bottom\"><span>Click card to reveal source answer</span></div>";
      html += "</div>";
      html += "<div class=\"flashcard-face flashcard-back\">";
      html += "<div class=\"fc-face-top\"><span class=\"module-tag\">Missed Flashcard · " + escapeHtml(mod ? mod.title : "") + "</span><span class=\"status-badge in-progress\">Still Learning</span></div>";
      html += "<div class=\"fc-face-body\"><span class=\"fc-face-label\">Source Answer</span><p class=\"fc-answer\">" + escapeHtml(card.back) + "</p></div>";
      html += "<div class=\"fc-face-bottom\"><span class=\"citation-pill\">Ref: " + escapeHtml(card.citation) + "</span></div>";
      html += "</div></div></div></div>";
      html += "<div class=\"flashcard-controls\">";
      html += "<button type=\"button\" class=\"btn btn-ghost\" id=\"review-fc-flip\">Flip Card</button>";
      html += "<div class=\"fc-rating-group\">";
      html += "<button type=\"button\" class=\"btn btn-warning\" id=\"review-fc-keep\">Keep in Queue</button>";
      html += "<button type=\"button\" class=\"btn btn-success\" id=\"review-fc-master\" data-card-id=\"" + escapeHtml(card.id) + "\">Got It — Mark Mastered</button>";
      html += "</div></div>";
    } else {
      const q = active.item;
      html += "<div class=\"review-card\">";
      html += "<div class=\"quiz-progress-row\">";
      html += "<span class=\"module-tag\">Missed Quiz Question · " + escapeHtml(mod ? mod.title : "") + "</span>";
      html += "<span class=\"status-badge\" style=\"background:var(--danger-soft);color:var(--danger);\">Needs Correct Answer</span>";
      html += "</div>";
      html += "<p class=\"quiz-question-text\">" + escapeHtml(q.prompt) + "</p>";
      if (q.code) {
        html += "<pre class=\"quiz-code\"><code>" + escapeHtml(q.code) + "</code></pre>";
      }

      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D", "E"];
        html += "<div class=\"quiz-options\">";
        q.options.forEach(function (opt, idx) {
          let extraClass = "";
          if (ui.reviewQuizAnswered && ui.reviewQuizResult) {
            if (idx === q.correctIndex) extraClass = " selected-correct";
            else if (idx === ui.reviewQuizResult.selectedIndex && !ui.reviewQuizResult.isCorrect) extraClass = " selected-wrong";
          }
          html += "<button type=\"button\" class=\"quiz-option-btn" + extraClass + "\" data-review-option=\"" + idx + "\"" + (ui.reviewQuizAnswered ? " disabled" : "") + ">";
          html += "<span class=\"option-letter\">" + (letters[idx] || idx + 1) + "</span>";
          html += "<span>" + escapeHtml(opt) + "</span>";
          html += "</button>";
        });
        html += "</div>";
      } else if (q.type === "code") {
        const prevCode = ui.reviewQuizResult && ui.reviewQuizResult.userText ? ui.reviewQuizResult.userText : "";
        html += "<form id=\"review-code-form\">";
        html += "<div class=\"code-editor-shell\">";
        html += "<div class=\"code-editor-bar\"><span>review-solution.js (Tab inserts 2 spaces)</span><span>Pass all checks to clear queue</span></div>";
        html += "<textarea id=\"review-code-input\" class=\"code-editor-textarea\" spellcheck=\"false\" placeholder=\"" + escapeHtml(q.placeholder || "Write your JavaScript code here...") + "\"" + (ui.reviewQuizAnswered ? " disabled" : "") + ">" + escapeHtml(prevCode) + "</textarea>";
        html += "</div>";
        html += "<button type=\"submit\" class=\"btn btn-primary\"" + (ui.reviewQuizAnswered ? " disabled" : "") + ">Run &amp; Check Code</button>";
        html += "</form>";
      } else {
        const prevText = ui.reviewQuizResult && ui.reviewQuizResult.userText ? ui.reviewQuizResult.userText : "";
        html += "<form id=\"review-short-form\" class=\"short-answer-form\">";
        html += "<input type=\"text\" id=\"review-short-input\" class=\"text-input\" placeholder=\"" + escapeHtml(q.placeholder || "Type your answer...") + "\" value=\"" + escapeHtml(prevText) + "\" autocomplete=\"off\"" + (ui.reviewQuizAnswered ? " disabled" : "") + ">";
        html += "<button type=\"submit\" class=\"btn btn-primary\"" + (ui.reviewQuizAnswered ? " disabled" : "") + ">Check Answer</button>";
        html += "</form>";
      }

      if (ui.reviewQuizAnswered && ui.reviewQuizResult) {
        const cls = ui.reviewQuizResult.isCorrect ? "correct" : "incorrect";
        const heading = ui.reviewQuizResult.isCorrect
          ? "Resolved! Click Next to clear this concept from your review queue."
          : "Still missed — stays in your review queue." + (q.type === "short" ? " Expected: " + q.displayAnswer : "");
        html += "<div class=\"feedback-box " + cls + "\">";
        html += "<div class=\"feedback-title\">" + escapeHtml(heading) + "</div>";
        html += "<p class=\"feedback-body\">" + escapeHtml(q.explanation) + "</p>";
        html += "<span class=\"citation-pill\">Source Reference: " + escapeHtml(q.citation) + "</span>";
        if (q.type === "code") {
          html += renderCodeChecksHtml(ui.reviewQuizResult, q.solution);
        }
        html += "</div>";
        html += "<div class=\"quiz-actions-row\"><span></span>";
        html += "<button type=\"button\" class=\"btn btn-primary\" id=\"review-quiz-continue\" data-question-id=\"" + escapeHtml(q.id) + "\" data-resolved=\"" + (ui.reviewQuizResult.isCorrect ? "true" : "false") + "\">" + (ui.reviewQuizResult.isCorrect ? "Remove & Continue" : "Try Next Item") + "</button>";
        html += "</div>";
      }
      html += "</div>";
    }

    container.innerHTML = html;
  }

  function renderSourcesView() {
    const catalog = getCatalog();
    const listEl = document.getElementById("source-registry-list");
    const countEl = document.getElementById("source-count-badge");
    const clearCustomBtn = document.getElementById("clear-custom-modules-btn");

    if (countEl) countEl.textContent = String(catalog.sources.length);
    if (clearCustomBtn) clearCustomBtn.classList.toggle("hidden", customBundles.length === 0);

    if (listEl) {
      let html = "";
      catalog.sources.forEach(function (src) {
        html += "<div class=\"source-entry\">";
        html += "<div class=\"source-entry-top\">";
        html += "<span class=\"source-entry-title\">" + escapeHtml(src.shortLabel || src.title) + "</span>";
        html += "<span class=\"citation-pill\">" + escapeHtml(src.type || "Source") + " · " + escapeHtml(src.pages || "") + "</span>";
        html += "</div>";
        html += "<div class=\"source-entry-meta\">" + escapeHtml(src.title);
        if (src.url) {
          html += " — <a href=\"" + escapeHtml(src.url) + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:var(--cyan);\">Open Guide</a>";
        }
        html += "</div>";
        if (src.scope) {
          html += "<p class=\"source-entry-scope\">" + escapeHtml(src.scope) + "</p>";
        }
        html += "</div>";
      });
      listEl.innerHTML = html;
    }

    const notesEl = document.getElementById("source-notes-textarea");
    if (notesEl && !notesEl.value) {
      try {
        notesEl.value = localStorage.getItem(STORAGE_KEYS.notes) || "";
      } catch (err) {
        notesEl.value = "";
      }
    }
  }

  function validateAndImportModule(rawText) {
    const statusEl = document.getElementById("import-status-msg");
    function setStatus(msg, isOk) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = "status-msg " + (isOk ? "ok" : "err");
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      setStatus("Invalid JSON syntax: " + err.message, false);
      return;
    }

    if (!parsed || typeof parsed !== "object" || !parsed.module || !parsed.module.id || !parsed.module.title) {
      setStatus("JSON must include a \"module\" object with \"id\" and \"title\".", false);
      return;
    }
    if (!Array.isArray(parsed.concepts) || !parsed.concepts.length) {
      setStatus("JSON must include a non-empty \"concepts\" array.", false);
      return;
    }

    const catalog = getCatalog();
    if (catalog.modules.some(function (m) { return m.id === parsed.module.id; })) {
      setStatus("Module id \"" + parsed.module.id + "\" already exists. Use a unique id.", false);
      return;
    }

    const nextOrder = catalog.modules.reduce(function (max, m) { return Math.max(max, m.order || 0); }, 0) + 1;
    const bundle = {
      source: parsed.source || {
        id: "src-" + parsed.module.id,
        shortLabel: "Custom: " + parsed.module.title,
        title: parsed.module.title + " (Imported Module)",
        type: "Custom JSON",
        pages: parsed.concepts.length + " concept(s)",
        scope: "User-imported source-grounded module."
      },
      module: Object.assign({ order: nextOrder }, parsed.module),
      concepts: parsed.concepts.map(function (c, i) {
        return Object.assign({
          id: c.id || (parsed.module.id + "-c" + (i + 1)),
          moduleId: parsed.module.id,
          title: c.title || "Untitled Concept",
          summary: c.summary || "",
          citations: Array.isArray(c.citations) ? c.citations : [],
          explanations: Array.isArray(c.explanations) ? c.explanations : [],
          keyTerms: Array.isArray(c.keyTerms) ? c.keyTerms : [],
          examples: Array.isArray(c.examples) ? c.examples : [],
          guidePrompts: Array.isArray(c.guidePrompts) ? c.guidePrompts : []
        }, c, { moduleId: parsed.module.id });
      }),
      flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards.map(function (f, i) {
        return Object.assign({
          id: f.id || (parsed.module.id + "-fc" + (i + 1)),
          moduleId: parsed.module.id,
          conceptId: f.conceptId || parsed.concepts[0].id
        }, f, { moduleId: parsed.module.id });
      }) : [],
      quiz: Array.isArray(parsed.quiz) ? parsed.quiz.map(function (q, i) {
        return Object.assign({
          id: q.id || (parsed.module.id + "-q" + (i + 1)),
          moduleId: parsed.module.id,
          conceptId: q.conceptId || parsed.concepts[0].id
        }, q, { moduleId: parsed.module.id });
      }) : []
    };

    customBundles.push(bundle);
    saveCustomBundles();
    updateGlobalProgress();
    renderSourcesView();
    setStatus("Added module \"" + bundle.module.title + "\" with " + bundle.concepts.length + " concept(s).", true);
    showToast("Module imported and saved locally!");
  }

  function getSchemaTemplateString() {
    const sample = {
      source: {
        id: "src-custom-1",
        shortLabel: "Custom Notes: Module Name",
        title: "Lecture Notes Title",
        type: "Custom Notes",
        pages: "Pages 1-5",
        scope: "Short summary of source scope."
      },
      module: {
        id: "mod-custom-1",
        title: "New Topic Module",
        citation: "Custom Notes · pp. 1-5"
      },
      concepts: [
        {
          id: "custom-concept-1",
          title: "Concept Title From Your Source",
          summary: "One-sentence summary grounded strictly in your source.",
          citations: ["Custom Notes · p. 1"],
          explanations: [
            {
              heading: "Core Rule",
              body: "Explanation written strictly from your notes.",
              bullets: ["Key point 1", "Key point 2"],
              citation: "Custom Notes · p. 1"
            }
          ],
          keyTerms: [
            {
              term: "Exact Term",
              definition: "Exact definition from your notes.",
              syntax: "exactSyntax()",
              citation: "Custom Notes · p. 2"
            }
          ],
          examples: [
            {
              title: "Source Code Example",
              code: "const example = true;",
              note: "Direct reference note.",
              citation: "Custom Notes · p. 2"
            }
          ]
        }
      ],
      flashcards: [
        {
          id: "custom-fc-1",
          conceptId: "custom-concept-1",
          front: "Question from your source?",
          back: "Exact answer from your source.",
          citation: "Custom Notes · p. 1"
        }
      ],
      quiz: [
        {
          id: "custom-q-1",
          conceptId: "custom-concept-1",
          type: "mcq",
          prompt: "Multiple-choice question strictly from your source?",
          options: ["Option A", "Option B", "Option C", "Option D"],
          correctIndex: 0,
          explanation: "Explanation citing your exact source.",
          citation: "Custom Notes · p. 1"
        }
      ]
    };
    return JSON.stringify(sample, null, 2);
  }

  function bindEvents() {
    document.querySelectorAll(".nav-pill[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.dataset.view);
      });
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        applyTheme();
      });
    }

    const sidebarToggle = document.getElementById("sidebar-toggle");
    const sidebarBackdrop = document.getElementById("sidebar-backdrop");
    if (sidebarToggle) {
      sidebarToggle.addEventListener("click", function () {
        if (state.activeView !== "learn") {
          switchView("learn");
        }
        const sidebar = document.getElementById("topic-sidebar");
        if (sidebar && sidebar.classList.contains("open")) {
          closeMobileSidebar();
        } else {
          openMobileSidebar();
        }
      });
    }
    if (sidebarBackdrop) {
      sidebarBackdrop.addEventListener("click", closeMobileSidebar);
    }

    const searchInput = document.getElementById("concept-search");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        ui.conceptSearch = e.target.value;
        renderSidebar(getCatalog());
      });
    }

    document.querySelectorAll("[data-status-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ui.statusFilter = btn.dataset.statusFilter;
        document.querySelectorAll("[data-status-filter]").forEach(function (b) {
          b.classList.toggle("active", b.dataset.statusFilter === ui.statusFilter);
        });
        renderSidebar(getCatalog());
      });
    });

    const sidebarList = document.getElementById("sidebar-module-list");
    if (sidebarList) {
      sidebarList.addEventListener("click", function (e) {
        const item = e.target.closest("[data-concept-id]");
        if (item) {
          selectConcept(item.dataset.conceptId);
        }
      });
    }

    const detailEl = document.getElementById("concept-detail");
    if (detailEl) {
      detailEl.addEventListener("click", function (e) {
        const scrollBtn = e.target.closest("[data-scroll-section]");
        if (scrollBtn) {
          const targetSection = document.getElementById(scrollBtn.dataset.scrollSection);
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          return;
        }

        const modeBtn = e.target.closest("[data-learn-mode]");
        if (modeBtn) {
          state.learnDisplayMode = modeBtn.dataset.learnMode;
          saveState();
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (concept) renderExplanationsBlock(concept);
          return;
        }

        const toggleExp = e.target.closest("[data-toggle-explain]");
        if (toggleExp) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          const idx = Number(toggleExp.dataset.toggleExplain);
          const list = getConceptCheckedIndexes(concept.id).slice();
          const pos = list.indexOf(idx);
          if (pos === -1) {
            list.push(idx);
            if (state.learnDisplayMode !== "all" && idx < concept.explanations.length - 1) {
              ui.explainStepIndex = idx + 1;
            }
          } else {
            list.splice(pos, 1);
          }
          state.conceptChecks[concept.id] = list;
          saveState();
          renderExplanationsBlock(concept);
          updateConceptProgressStrip(catalog, concept);
          return;
        }

        if (e.target.closest("#explain-prev-btn")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (concept && ui.explainStepIndex > 0) {
            ui.explainStepIndex -= 1;
            renderExplanationsBlock(concept);
          }
          return;
        }

        if (e.target.closest("#explain-next-btn")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (concept && ui.explainStepIndex < concept.explanations.length - 1) {
            ui.explainStepIndex += 1;
            renderExplanationsBlock(concept);
          }
          return;
        }

        const stepDot = e.target.closest("[data-explain-step]");
        if (stepDot) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (concept) {
            ui.explainStepIndex = Number(stepDot.dataset.explainStep);
            renderExplanationsBlock(concept);
          }
          return;
        }

        if (e.target.closest("#btn-toggle-term-recall")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          ui.termRecallMode = !ui.termRecallMode;
          ui.revealedTerms = {};
          if (concept) renderTermsBlock(concept);
          return;
        }

        const termKnownBtn = e.target.closest("[data-term-known]");
        if (termKnownBtn) {
          e.stopPropagation();
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          const idx = Number(termKnownBtn.dataset.termKnown);
          ui.knownTerms[idx] = !ui.knownTerms[idx];
          if (ui.knownTerms[idx]) ui.revealedTerms[idx] = true;
          if (concept) renderTermsBlock(concept);
          return;
        }

        const termCard = e.target.closest("[data-term-card]");
        if (termCard && ui.termRecallMode) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          const idx = Number(termCard.dataset.termCard);
          ui.revealedTerms[idx] = !ui.revealedTerms[idx];
          if (concept) renderTermsBlock(concept);
          return;
        }

        const copyBtn = e.target.closest("[data-copy-example]");
        if (copyBtn) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          const exIdx = Number(copyBtn.dataset.copyExample);
          const ex = concept && concept.examples ? concept.examples[exIdx] : null;
          if (ex && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(ex.code).then(function () {
              showToast("Example code copied!");
            }).catch(function () {
              showToast("Could not access clipboard.");
            });
          } else {
            showToast("Copy supported in secure browser context.");
          }
          return;
        }

        const practiceHintBtn = e.target.closest("[data-practice-hint]");
        if (practiceHintBtn) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          const idx = Number(practiceHintBtn.dataset.practiceHint);
          ui.codePracticeHints[idx] = !ui.codePracticeHints[idx];
          if (concept) renderCodePracticeBlock(catalog, concept);
          return;
        }

        if (e.target.closest("#btn-practice-run")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          const exercise = catalog.codePractice ? catalog.codePractice[concept.id] : null;
          if (!exercise) return;
          const editor = document.getElementById("learn-code-input");
          const code = editor ? editor.value : "";
          state.codeDrafts[concept.id] = code;
          ui.codePracticeChecked = true;
          const stepResults = evaluatePracticeSteps(exercise, code);
          const allStepsOk = stepResults.every(Boolean);
          let runRes = { ok: true, logs: [], error: null };
          if (exercise.runnable && code.trim()) {
            runRes = runSandboxedJs(code, exercise.preloadedCode || "");
          }
          const allPassed = allStepsOk && runRes.ok && code.trim().length > 0;
          const missingCount = stepResults.filter(function (v) { return !v; }).length;
          const statusMsg = allPassed
            ? "All " + stepResults.length + " steps completed!"
            : !code.trim()
              ? "Write your code in the blank box following Step 1 above."
              : runRes.error
                ? "Fix the error above and re-run."
                : missingCount + " step(s) still missing — check highlighted items or click Hint.";
          ui.codePracticeOutput = {
            logs: runRes.logs,
            error: runRes.error,
            statusMsg: statusMsg,
            allPassed: allPassed
          };
          if (allPassed) {
            state.codePracticeDone[concept.id] = true;
            showToast("Coding practice complete!");
          }
          saveState();
          renderCodePracticeBlock(catalog, concept);
          updateConceptProgressStrip(catalog, concept);
          return;
        }

        if (e.target.closest("#btn-practice-clear")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          state.codeDrafts[concept.id] = "";
          saveState();
          ui.codePracticeChecked = false;
          ui.codePracticeOutput = null;
          renderCodePracticeBlock(catalog, concept);
          return;
        }

        const scopeBtn = e.target.closest("[data-inline-scope]");
        if (scopeBtn) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          ui.inlineCheckScope = scopeBtn.dataset.inlineScope;
          syncInlineCheckDeck(catalog, concept, true);
          renderInlineCheckBlock(catalog, concept);
          return;
        }

        if (e.target.closest("#btn-inline-shuffle")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          const pool = syncInlineCheckDeck(catalog, concept, false);
          if (!pool.length) return;
          const currentId = ui.inlineCheckIds[ui.inlineCheckIndex];
          if (ui.inlineCheckIds.length > 1) {
            let shuffled = shuffleArray(ui.inlineCheckIds);
            if (shuffled[0] === currentId) {
              shuffled = shuffled.slice(1).concat(shuffled[0]);
            }
            ui.inlineCheckIds = shuffled;
          }
          shuffleOptionOrderMap(ui.inlineOptionOrder, pool);
          ui.inlineCheckIndex = 0;
          ui.inlineCheckAnswered = false;
          ui.inlineCheckResult = null;
          renderInlineCheckBlock(catalog, concept);
          showToast("Check questions shuffled!");
          return;
        }

        const inlineOpt = e.target.closest("[data-inline-option]");
        if (inlineOpt && !ui.inlineCheckAnswered) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          const linked = syncInlineCheckDeck(catalog, concept, false);
          const q = linked[ui.inlineCheckIndex];
          if (!q) return;
          const chosen = Number(inlineOpt.dataset.inlineOption);
          const correct = chosen === q.correctIndex;
          ui.inlineCheckAnswered = true;
          ui.inlineCheckResult = { isCorrect: correct, selectedIndex: chosen };
          recordQuizOutcome(q.id, correct);
          if (correct) {
            state.inlineCheckDone[concept.id] = true;
            saveState();
          }
          renderInlineCheckBlock(catalog, concept);
          updateConceptProgressStrip(catalog, concept);
          return;
        }

        if (e.target.closest("#inline-retry-btn")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          ui.inlineCheckAnswered = false;
          ui.inlineCheckResult = null;
          if (concept) renderInlineCheckBlock(catalog, concept);
          return;
        }

        if (e.target.closest("#inline-next-q-btn")) {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          const linked = syncInlineCheckDeck(catalog, concept, false);
          if (linked.length > 1) {
            ui.inlineCheckIndex = (ui.inlineCheckIndex + 1) % linked.length;
            ui.inlineCheckAnswered = false;
            ui.inlineCheckResult = null;
            renderInlineCheckBlock(catalog, concept);
          }
          return;
        }

        const prevBtn = e.target.closest("#btn-prev-concept");
        if (prevBtn && prevBtn.dataset.targetId) {
          selectConcept(prevBtn.dataset.targetId);
          return;
        }
        const unmarkBtn = e.target.closest("#btn-unmark-learned");
        if (unmarkBtn) {
          state.conceptStatus[unmarkBtn.dataset.conceptId] = "in-progress";
          saveState();
          renderLearnView();
          showToast("Status set back to In Progress.");
          return;
        }
        const practiceBtn = e.target.closest("#btn-study-this-module");
        if (practiceBtn) {
          state.studyModuleFilters = [practiceBtn.dataset.moduleId];
          state.activeStudyTab = "flashcards";
          saveState();
          ui.fcDeckIds = [];
          ui.quizIds = [];
          switchView("study");
          return;
        }
        const learnNextBtn = e.target.closest("#btn-learn-next");
        if (learnNextBtn) {
          state.conceptStatus[learnNextBtn.dataset.conceptId] = "learned";
          saveState();
          showToast("Marked as Learned!");
          selectConcept(learnNextBtn.dataset.nextId);
          return;
        }
        const finishBtn = e.target.closest("#btn-learn-finish");
        if (finishBtn) {
          state.conceptStatus[finishBtn.dataset.conceptId] = "learned";
          saveState();
          updateGlobalProgress();
          showToast("Final concept learned — switching to Study!");
          switchView("study");
        }
      });

      detailEl.addEventListener("input", function (e) {
        if (e.target.id === "learn-code-input") {
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          state.codeDrafts[concept.id] = e.target.value;
          saveState();
          const exercise = catalog.codePractice ? catalog.codePractice[concept.id] : null;
          if (exercise) {
            updateCodePracticeStepsOnly(exercise, e.target.value);
          }
        }
      });

      detailEl.addEventListener("submit", function (e) {
        if (e.target.id === "inline-short-form") {
          e.preventDefault();
          if (ui.inlineCheckAnswered) return;
          const inputEl = document.getElementById("inline-short-input");
          const userVal = inputEl ? inputEl.value : "";
          if (!userVal.trim()) {
            showToast("Type an answer before checking.");
            return;
          }
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          const linked = syncInlineCheckDeck(catalog, concept, false);
          const q = linked[ui.inlineCheckIndex];
          if (!q) return;
          const correct = isShortAnswerCorrect(q, userVal);
          ui.inlineCheckAnswered = true;
          ui.inlineCheckResult = { isCorrect: correct, userText: userVal };
          recordQuizOutcome(q.id, correct);
          if (correct) {
            state.inlineCheckDone[concept.id] = true;
            saveState();
          }
          renderInlineCheckBlock(catalog, concept);
          updateConceptProgressStrip(catalog, concept);
          return;
        }
        if (e.target.id === "inline-code-form") {
          e.preventDefault();
          if (ui.inlineCheckAnswered) return;
          const inputEl = document.getElementById("inline-code-input");
          const userCode = inputEl ? inputEl.value : "";
          if (!userCode.trim()) {
            showToast("Write your code before checking.");
            return;
          }
          const catalog = getCatalog();
          const concept = catalog.concepts.find(function (c) { return c.id === state.selectedConceptId; });
          if (!concept) return;
          const linked = syncInlineCheckDeck(catalog, concept, false);
          const q = linked[ui.inlineCheckIndex];
          if (!q) return;
          const result = evaluateCodingQuiz(q, userCode);
          ui.inlineCheckAnswered = true;
          ui.inlineCheckResult = result;
          recordQuizOutcome(q.id, result.isCorrect);
          if (result.isCorrect) {
            state.inlineCheckDone[concept.id] = true;
            saveState();
          }
          renderInlineCheckBlock(catalog, concept);
          updateConceptProgressStrip(catalog, concept);
        }
      });
    }

    document.querySelectorAll(".study-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeStudyTab = btn.dataset.studyTab;
        saveState();
        ui.reviewFlipped = false;
        ui.reviewQuizAnswered = false;
        ui.reviewQuizResult = null;
        renderStudyView();
      });
    });

    const studyTopicPicker = document.getElementById("study-topic-picker");
    if (studyTopicPicker) {
      studyTopicPicker.addEventListener("click", function (e) {
        const chip = e.target.closest("[data-study-topic]");
        if (!chip) return;
        const topicId = chip.dataset.studyTopic;
        const catalog = getCatalog();
        if (topicId === "all") {
          state.studyModuleFilters = [];
        } else {
          const next = state.studyModuleFilters.slice();
          const idx = next.indexOf(topicId);
          if (idx === -1) {
            next.push(topicId);
          } else {
            next.splice(idx, 1);
          }
          state.studyModuleFilters = next.length >= catalog.modules.length ? [] : next;
        }
        saveState();
        ui.fcDeckIds = [];
        ui.quizIds = [];
        ui.reviewIndex = 0;
        ui.reviewFlipped = false;
        ui.reviewQuizAnswered = false;
        ui.reviewQuizResult = null;
        renderStudyView();
      });
    }

    const learnedOnlyCheckbox = document.getElementById("study-learned-only");
    if (learnedOnlyCheckbox) {
      learnedOnlyCheckbox.addEventListener("change", function (e) {
        state.studyLearnedOnly = e.target.checked;
        saveState();
        ui.fcDeckIds = [];
        ui.quizIds = [];
        renderStudyView();
      });
    }

    document.querySelectorAll("[data-fc-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ui.fcFilter = btn.dataset.fcFilter;
        syncFlashcardDeck(getCatalog(), true);
        renderFlashcardsPanel(getCatalog());
      });
    });

    const shuffleBtn = document.getElementById("fc-shuffle-btn");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", function () {
        ui.fcDeckIds = shuffleArray(ui.fcDeckIds);
        ui.fcIndex = 0;
        ui.fcFlipped = false;
        renderFlashcardsPanel(getCatalog());
        showToast("Flashcards shuffled.");
      });
    }

    const fcStage = document.getElementById("flashcard-stage");
    if (fcStage) {
      fcStage.addEventListener("click", function (e) {
        if (e.target.closest("#fc-reset-filters-btn")) {
          ui.fcFilter = "all";
          state.studyModuleFilters = [];
          state.studyLearnedOnly = false;
          saveState();
          syncFlashcardDeck(getCatalog(), true);
          renderStudyView();
          return;
        }
        const scene = e.target.closest("#active-flashcard-scene");
        if (scene) {
          ui.fcFlipped = !ui.fcFlipped;
          const cardEl = scene.querySelector(".flashcard-card");
          if (cardEl) {
            cardEl.classList.toggle("flipped", ui.fcFlipped);
          } else {
            renderFlashcardsPanel(getCatalog());
          }
        }
      });
    }

    const fcPrev = document.getElementById("fc-prev-btn");
    const fcNext = document.getElementById("fc-next-btn");
    const fcFlip = document.getElementById("fc-flip-btn");
    const fcStill = document.getElementById("fc-still-learning-btn");
    const fcMastered = document.getElementById("fc-mastered-btn");

    if (fcPrev) {
      fcPrev.addEventListener("click", function () {
        if (ui.fcIndex > 0) {
          ui.fcIndex -= 1;
          ui.fcFlipped = false;
          renderFlashcardsPanel(getCatalog());
        }
      });
    }
    if (fcNext) {
      fcNext.addEventListener("click", function () {
        if (ui.fcIndex < ui.fcDeckIds.length - 1) {
          ui.fcIndex += 1;
          ui.fcFlipped = false;
          renderFlashcardsPanel(getCatalog());
        }
      });
    }
    if (fcFlip) {
      fcFlip.addEventListener("click", function () {
        ui.fcFlipped = !ui.fcFlipped;
        const cardEl = document.querySelector("#active-flashcard-scene .flashcard-card");
        if (cardEl) {
          cardEl.classList.toggle("flipped", ui.fcFlipped);
        } else {
          renderFlashcardsPanel(getCatalog());
        }
      });
    }
    if (fcStill) {
      fcStill.addEventListener("click", function () {
        rateCurrentFlashcard("still-learning");
      });
    }
    if (fcMastered) {
      fcMastered.addEventListener("click", function () {
        rateCurrentFlashcard("mastered");
      });
    }

    document.querySelectorAll("[data-quiz-type]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ui.quizTypeFilter = btn.dataset.quizType;
        syncQuizDeck(getCatalog(), true);
        renderStudyView();
      });
    });

    const quizShuffle = document.getElementById("quiz-shuffle-btn");
    if (quizShuffle) {
      quizShuffle.addEventListener("click", function () {
        const catalog = getCatalog();
        const currentId = ui.quizIds[ui.quizIndex];
        syncQuizDeck(catalog, true);
        if (ui.quizIds.length > 1) {
          let shuffled = shuffleArray(ui.quizIds);
          if (shuffled[0] === currentId) {
            shuffled = shuffled.slice(1).concat(shuffled[0]);
          }
          ui.quizIds = shuffled;
        }
        const scopedQs = ui.quizIds
          .map(function (id) { return catalog.quiz.find(function (q) { return q.id === id; }); })
          .filter(Boolean);
        shuffleOptionOrderMap(ui.quizOptionOrder, scopedQs);
        renderStudyView();
        showToast("Quiz questions shuffled!");
      });
    }

    const quizRestart = document.getElementById("quiz-restart-btn");
    if (quizRestart) {
      quizRestart.addEventListener("click", function () {
        const catalog = getCatalog();
        syncQuizDeck(catalog, true);
        ui.quizIds = shuffleArray(ui.quizIds);
        const scopedQs = ui.quizIds
          .map(function (id) { return catalog.quiz.find(function (q) { return q.id === id; }); })
          .filter(Boolean);
        shuffleOptionOrderMap(ui.quizOptionOrder, scopedQs);
        renderStudyView();
        showToast("Quiz restarted.");
      });
    }

    const quizContainer = document.getElementById("quiz-container");
    if (quizContainer) {
      quizContainer.addEventListener("click", function (e) {
        const optBtn = e.target.closest("[data-quiz-option]");
        if (optBtn && !ui.quizAnswered) {
          const catalog = getCatalog();
          const q = catalog.quiz.find(function (item) { return item.id === ui.quizIds[ui.quizIndex]; });
          if (!q) return;
          const chosen = Number(optBtn.dataset.quizOption);
          const correct = chosen === q.correctIndex;
          ui.quizAnswered = true;
          ui.quizLastResult = { isCorrect: correct, selectedIndex: chosen };
          if (correct) ui.quizScore += 1;
          recordQuizOutcome(q.id, correct);
          renderStudyView();
          return;
        }
        if (e.target.closest("#quiz-next-btn")) {
          if (ui.quizIndex < ui.quizIds.length - 1) {
            ui.quizIndex += 1;
            ui.quizAnswered = false;
            ui.quizLastResult = null;
          } else {
            ui.quizCompleted = true;
          }
          renderStudyView();
          return;
        }
        if (e.target.closest("#quiz-summary-restart")) {
          syncQuizDeck(getCatalog(), true);
          ui.quizIds = shuffleArray(ui.quizIds);
          renderStudyView();
          return;
        }
        if (e.target.closest("#quiz-go-review")) {
          state.activeStudyTab = "review";
          saveState();
          renderStudyView();
          return;
        }
        if (e.target.closest("#quiz-reset-filters-btn")) {
          ui.quizTypeFilter = "all";
          state.studyModuleFilters = [];
          state.studyLearnedOnly = false;
          saveState();
          syncQuizDeck(getCatalog(), true);
          renderStudyView();
        }
      });

      quizContainer.addEventListener("submit", function (e) {
        if (e.target.id === "quiz-short-form") {
          e.preventDefault();
          if (ui.quizAnswered) return;
          const inputEl = document.getElementById("quiz-short-input");
          const userVal = inputEl ? inputEl.value : "";
          if (!userVal.trim()) {
            showToast("Type an answer before checking.");
            return;
          }
          const catalog = getCatalog();
          const q = catalog.quiz.find(function (item) { return item.id === ui.quizIds[ui.quizIndex]; });
          if (!q) return;
          const correct = isShortAnswerCorrect(q, userVal);
          ui.quizAnswered = true;
          ui.quizLastResult = { isCorrect: correct, userText: userVal };
          if (correct) ui.quizScore += 1;
          recordQuizOutcome(q.id, correct);
          renderStudyView();
          return;
        }
        if (e.target.id === "quiz-code-form") {
          e.preventDefault();
          if (ui.quizAnswered) return;
          const inputEl = document.getElementById("quiz-code-input");
          const userCode = inputEl ? inputEl.value : "";
          if (!userCode.trim()) {
            showToast("Write your code before checking.");
            return;
          }
          const catalog = getCatalog();
          const q = catalog.quiz.find(function (item) { return item.id === ui.quizIds[ui.quizIndex]; });
          if (!q) return;
          const result = evaluateCodingQuiz(q, userCode);
          ui.quizAnswered = true;
          ui.quizLastResult = result;
          if (result.isCorrect) ui.quizScore += 1;
          recordQuizOutcome(q.id, result.isCorrect);
          renderStudyView();
        }
      });
    }

    const reviewContainer = document.getElementById("review-container");
    if (reviewContainer) {
      reviewContainer.addEventListener("click", function (e) {
        if (e.target.closest("#review-show-all-modules")) {
          state.studyModuleFilters = [];
          saveState();
          ui.reviewIndex = 0;
          renderStudyView();
          return;
        }
        const jumpBtn = e.target.closest("[data-jump-study-tab]");
        if (jumpBtn) {
          state.activeStudyTab = jumpBtn.dataset.jumpStudyTab;
          saveState();
          renderStudyView();
          return;
        }
        if (e.target.closest("#review-flashcard-scene") || e.target.closest("#review-fc-flip")) {
          ui.reviewFlipped = !ui.reviewFlipped;
          const revCardEl = document.querySelector("#review-flashcard-scene .flashcard-card");
          if (revCardEl) {
            revCardEl.classList.toggle("flipped", ui.reviewFlipped);
          } else {
            renderReviewPanel(getCatalog());
          }
          return;
        }
        if (e.target.closest("#review-fc-keep")) {
          const queue = getReviewQueue(getCatalog(), true);
          ui.reviewIndex = queue.length > 1 ? (ui.reviewIndex + 1) % queue.length : 0;
          ui.reviewFlipped = false;
          renderReviewPanel(getCatalog());
          return;
        }
        const masterBtn = e.target.closest("#review-fc-master");
        if (masterBtn) {
          state.flashcardStatus[masterBtn.dataset.cardId] = "mastered";
          saveState();
          ui.reviewFlipped = false;
          showToast("Flashcard mastered and removed from queue!");
          renderStudyView();
          return;
        }
        const revOpt = e.target.closest("[data-review-option]");
        if (revOpt && !ui.reviewQuizAnswered) {
          const catalog = getCatalog();
          const queue = getReviewQueue(catalog, true);
          const entry = queue[ui.reviewIndex];
          if (!entry || entry.kind !== "quiz") return;
          const chosen = Number(revOpt.dataset.reviewOption);
          const correct = chosen === entry.item.correctIndex;
          ui.reviewQuizAnswered = true;
          ui.reviewQuizResult = { isCorrect: correct, selectedIndex: chosen };
          renderReviewPanel(catalog);
          return;
        }
        const continueBtn = e.target.closest("#review-quiz-continue");
        if (continueBtn) {
          const qId = continueBtn.dataset.questionId;
          const resolved = continueBtn.dataset.resolved === "true";
          if (resolved) {
            recordQuizOutcome(qId, true);
            showToast("Concept resolved and removed from queue!");
          } else {
            const queue = getReviewQueue(getCatalog(), true);
            ui.reviewIndex = queue.length > 1 ? (ui.reviewIndex + 1) % queue.length : 0;
          }
          ui.reviewQuizAnswered = false;
          ui.reviewQuizResult = null;
          renderStudyView();
        }
      });

      reviewContainer.addEventListener("submit", function (e) {
        if (e.target.id === "review-short-form") {
          e.preventDefault();
          if (ui.reviewQuizAnswered) return;
          const inputEl = document.getElementById("review-short-input");
          const userVal = inputEl ? inputEl.value : "";
          if (!userVal.trim()) {
            showToast("Type an answer before checking.");
            return;
          }
          const catalog = getCatalog();
          const queue = getReviewQueue(catalog, true);
          const entry = queue[ui.reviewIndex];
          if (!entry || entry.kind !== "quiz") return;
          const correct = isShortAnswerCorrect(entry.item, userVal);
          ui.reviewQuizAnswered = true;
          ui.reviewQuizResult = { isCorrect: correct, userText: userVal };
          renderReviewPanel(catalog);
          return;
        }
        if (e.target.id === "review-code-form") {
          e.preventDefault();
          if (ui.reviewQuizAnswered) return;
          const inputEl = document.getElementById("review-code-input");
          const userCode = inputEl ? inputEl.value : "";
          if (!userCode.trim()) {
            showToast("Write your code before checking.");
            return;
          }
          const catalog = getCatalog();
          const queue = getReviewQueue(catalog, true);
          const entry = queue[ui.reviewIndex];
          if (!entry || entry.kind !== "quiz") return;
          const result = evaluateCodingQuiz(entry.item, userCode);
          ui.reviewQuizAnswered = true;
          ui.reviewQuizResult = result;
          renderReviewPanel(catalog);
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && e.target && e.target.classList && e.target.classList.contains("code-editor-textarea")) {
        e.preventDefault();
        const ta = e.target;
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        ta.value = ta.value.substring(0, start) + "  " + ta.value.substring(end);
        ta.selectionStart = ta.selectionEnd = start + 2;
        ta.dispatchEvent(new Event("input", { bubbles: true }));
        return;
      }
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (state.activeView !== "study") return;

      if (state.activeStudyTab === "review" && e.code === "Space") {
        const revCardEl = document.querySelector("#review-flashcard-scene .flashcard-card");
        if (revCardEl) {
          e.preventDefault();
          ui.reviewFlipped = !ui.reviewFlipped;
          revCardEl.classList.toggle("flipped", ui.reviewFlipped);
        }
        return;
      }

      if (state.activeStudyTab !== "flashcards" || !ui.fcDeckIds.length) return;

      if (e.code === "Space") {
        e.preventDefault();
        ui.fcFlipped = !ui.fcFlipped;
        const cardEl = document.querySelector("#active-flashcard-scene .flashcard-card");
        if (cardEl) {
          cardEl.classList.toggle("flipped", ui.fcFlipped);
        } else {
          renderFlashcardsPanel(getCatalog());
        }
      } else if (e.key === "ArrowRight") {
        if (ui.fcIndex < ui.fcDeckIds.length - 1) {
          ui.fcIndex += 1;
          ui.fcFlipped = false;
          renderFlashcardsPanel(getCatalog());
        }
      } else if (e.key === "ArrowLeft") {
        if (ui.fcIndex > 0) {
          ui.fcIndex -= 1;
          ui.fcFlipped = false;
          renderFlashcardsPanel(getCatalog());
        }
      } else if (e.key === "1") {
        rateCurrentFlashcard("still-learning");
      } else if (e.key === "2") {
        rateCurrentFlashcard("mastered");
      }
    });

    const loadSchemaBtn = document.getElementById("load-schema-btn");
    const moduleTextarea = document.getElementById("module-json-input");
    const importModuleBtn = document.getElementById("import-module-btn");
    const moduleFileInput = document.getElementById("module-file-input");
    const clearCustomBtn = document.getElementById("clear-custom-modules-btn");

    if (loadSchemaBtn && moduleTextarea) {
      loadSchemaBtn.addEventListener("click", function () {
        moduleTextarea.value = getSchemaTemplateString();
        showToast("Inserted JSON module template.");
      });
    }
    if (importModuleBtn && moduleTextarea) {
      importModuleBtn.addEventListener("click", function () {
        validateAndImportModule(moduleTextarea.value);
      });
    }
    if (moduleFileInput && moduleTextarea) {
      moduleFileInput.addEventListener("change", function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          moduleTextarea.value = String(reader.result || "");
          validateAndImportModule(moduleTextarea.value);
        };
        reader.readAsText(file);
        moduleFileInput.value = "";
      });
    }
    if (clearCustomBtn) {
      clearCustomBtn.addEventListener("click", function () {
        if (!window.confirm("Remove all custom imported JSON modules? Built-in SDEV 117 sources will remain.")) return;
        customBundles = [];
        saveCustomBundles();
        ui.fcDeckIds = [];
        ui.quizIds = [];
        updateGlobalProgress();
        renderSourcesView();
        showToast("Custom modules removed.");
      });
    }

    const notesTextarea = document.getElementById("source-notes-textarea");
    const notesFileInput = document.getElementById("notes-file-input");
    const clearNotesBtn = document.getElementById("clear-notes-btn");
    const notesStatus = document.getElementById("notes-save-status");

    if (notesTextarea) {
      notesTextarea.addEventListener("input", function () {
        try {
          localStorage.setItem(STORAGE_KEYS.notes, notesTextarea.value);
          if (notesStatus) notesStatus.textContent = "Saved locally";
        } catch (err) {
          if (notesStatus) notesStatus.textContent = "Storage full";
        }
      });
    }
    if (notesFileInput && notesTextarea) {
      notesFileInput.addEventListener("change", function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          notesTextarea.value = String(reader.result || "");
          localStorage.setItem(STORAGE_KEYS.notes, notesTextarea.value);
          showToast("Notes loaded and saved locally.");
        };
        reader.readAsText(file);
        notesFileInput.value = "";
      });
    }
    if (clearNotesBtn && notesTextarea) {
      clearNotesBtn.addEventListener("click", function () {
        notesTextarea.value = "";
        localStorage.removeItem(STORAGE_KEYS.notes);
        showToast("Saved notes cleared.");
      });
    }

    const exportBtn = document.getElementById("export-progress-btn");
    const importProgressInput = document.getElementById("import-progress-input");
    const resetProgressBtn = document.getElementById("reset-progress-btn");

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        const payload = JSON.stringify({ state: state, customBundles: customBundles }, null, 2);
        const blob = new Blob([payload], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sdev117-study-progress.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Progress exported.");
      });
    }
    if (importProgressInput) {
      importProgressInput.addEventListener("change", function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const parsed = JSON.parse(String(reader.result || ""));
            if (parsed.state && typeof parsed.state === "object") {
              state = Object.assign(cloneObject(DEFAULT_STATE), parsed.state);
              saveState();
            }
            if (Array.isArray(parsed.customBundles)) {
              customBundles = parsed.customBundles;
              saveCustomBundles();
            }
            applyTheme();
            updateGlobalProgress();
            switchView(state.activeView || "learn");
            showToast("Progress restored!");
          } catch (err) {
            showToast("Invalid progress JSON file.");
          }
        };
        reader.readAsText(file);
        importProgressInput.value = "";
      });
    }
    if (resetProgressBtn) {
      resetProgressBtn.addEventListener("click", function () {
        if (!window.confirm("Reset all learned statuses, flashcard ratings, and missed-concept review history?")) return;
        const currentTheme = state.theme;
        state = cloneObject(DEFAULT_STATE);
        state.theme = currentTheme;
        state.activeView = "sources";
        saveState();
        ui.fcDeckIds = [];
        ui.quizIds = [];
        ui.reviewIndex = 0;
        updateGlobalProgress();
        renderSourcesView();
        showToast("Study progress reset.");
      });
    }
  }

  function init() {
    applyTheme();
    bindEvents();
    const catalog = getCatalog();
    ensureValidSelectedConcept(catalog);
    updateGlobalProgress();
    switchView(state.activeView || "learn");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
