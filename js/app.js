/* ============================================================
   SQA Final Exam Studio - app.js
   Routing + views (dashboard / study / practice / exam / review)
   + quiz & exam engines + localStorage progress.
   Pure vanilla JS, works from file://
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- tiny DOM helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const app = () => document.getElementById("app");
  function h(tag, attrs, children) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (k === "class") e.className = attrs[k];
        else if (k === "html") e.innerHTML = attrs[k];
        else if (k === "text") e.textContent = attrs[k];
        else if (k.startsWith("on") && typeof attrs[k] === "function") e.addEventListener(k.slice(2), attrs[k]);
        else if (k === "style") e.setAttribute("style", attrs[k]);
        else if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
      }
    }
    if (children != null) {
      (Array.isArray(children) ? children : [children]).forEach((c) => {
        if (c == null) return;
        e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return e;
  }
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
  function norm(s) { return String(s || "").toLowerCase().trim().replace(/\s+/g, " ").replace(/[.\u2019']/g, "").replace(/[-_]/g, " ").trim(); }

  /* ---------------- abbreviation glossary (hover tooltips) ---------------- */
  // Case-sensitive: only the exact uppercase tokens below get a hover bubble.
  const GLOSS = {
    "SQA": "Software Quality Assurance",
    "QA": "Quality Assurance",
    "QC": "Quality Control",
    "SRS": "Software Requirements Specification",
    "RTM": "Requirements Traceability Matrix",
    "SDLC": "Software Development Life Cycle",
    "STLC": "Software Testing Life Cycle",
    "PERT": "Program Evaluation and Review Technique",
    "WBS": "Work Breakdown Structure",
    "UAT": "User Acceptance Testing",
    "OAT": "Operational Acceptance Testing",
    "COTS": "Commercial Off-The-Shelf (software)",
    "KPI": "Key Performance Indicator",
    "MBT": "Model-Based Testing",
    "TDD": "Test-Driven Development",
    "BDD": "Behaviour-Driven Development",
    "ATDD": "Acceptance Test-Driven Development",
    "MVP": "Minimum Viable Product",
    "XP": "Extreme Programming",
    "INVEST": "Independent, Negotiable, Valuable, Estimable, Small, Testable",
    "WIP": "Work In Progress",
    "DoD": "Definition of Done",
    "AC": "Acceptance Criteria",
    "CI": "Continuous Integration",
    "UX": "User Experience",
    "UI": "User Interface",
    "GUI": "Graphical User Interface",
    "API": "Application Programming Interface",
    "SUT": "System Under Test",
    "AUT": "Application Under Test",
    "ERD": "Entity-Relationship Diagram",
    "UML": "Unified Modeling Language",
    "RUP": "Rational Unified Process",
    "PDCA": "Plan-Do-Check-Act",
    "CMMI": "Capability Maturity Model Integration",
    "FMEA": "Failure Mode and Effects Analysis",
    "RPN": "Risk Priority Number",
    "KLOC": "Thousand (Kilo) Lines Of Code",
    "LOC": "Lines Of Code",
    "SQL": "Structured Query Language",
    "ISTQB": "International Software Testing Qualifications Board",
    "CTFL-AT": "Certified Tester Foundation Level - Agile Tester",
    "CTFL": "Certified Tester Foundation Level",
    "EP": "Equivalence Partitioning",
    "BVA": "Boundary Value Analysis"
  };
  let GLOSS_RE = null;
  function glossRe() {
    if (!GLOSS_RE) {
      const keys = Object.keys(GLOSS)
        .sort((a, b) => b.length - a.length) // longest first so CTFL-AT beats CTFL
        .map((k) => k.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&"));
      GLOSS_RE = new RegExp("\\b(" + keys.join("|") + ")\\b", "g");
    }
    return GLOSS_RE;
  }
  // tags whose text must NOT be touched (form controls + code + already-wrapped)
  const GLOSS_SKIP = { ABBR: 1, CODE: 1, PRE: 1, SCRIPT: 1, STYLE: 1, INPUT: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1 };
  function glossify(root) {
    if (!root) return;
    const re = glossRe();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let cur;
    while ((cur = walker.nextNode())) nodes.push(cur);
    nodes.forEach((node) => {
      const txt = node.nodeValue;
      if (!txt || txt.length < 2) return;
      re.lastIndex = 0;
      if (!re.test(txt)) return;
      // bail if any ancestor is a skip tag
      let p = node.parentNode;
      while (p && p !== root) { if (p.nodeType === 1 && GLOSS_SKIP[p.tagName]) return; p = p.parentNode; }
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0, m;
      while ((m = re.exec(txt))) {
        const term = m[0];
        const full = GLOSS[term];
        if (full == null) continue;
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        const ab = document.createElement("abbr");
        ab.className = "gloss";
        ab.setAttribute("data-full", full);
        ab.setAttribute("aria-label", term + " — " + full);
        ab.textContent = term;
        frag.appendChild(ab);
        last = m.index + term.length;
      }
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  const LECTURES = window.LECTURES || [];
  const QUESTIONS = window.QUESTIONS || [];
  const EXAMS = window.EXAMS || [];

  // Real past-exam questions, copied & tagged, so they can be REUSED inside each lecture's practice.
  const EXAM_QS = [];
  EXAMS.forEach((ex) => ex.questions.forEach((q) =>
    EXAM_QS.push(Object.assign({}, q, { fromExam: true, examId: ex.id, examTitle: ex.title, source: ex.source }))));
  const realExamQs = EXAM_QS.filter((q) => q.source === "real");
  const ALLQ = QUESTIONS.concat(EXAM_QS); // index for lookups (review, summaries)
  // practice for a lecture = my question bank + the real past-exam questions tagged to that lecture
  function practiceForLecture(lecId) {
    return QUESTIONS.filter((q) => q.lecture === lecId).concat(realExamQs.filter((q) => q.lecture === lecId));
  }
  const allPractice = QUESTIONS.concat(realExamQs); // every practice item including real exam questions

  const lectureById = (id) => LECTURES.find((l) => l.id === id);
  const questionById = (id) => ALLQ.find((q) => q.id === id);
  const lectureName = (id) => { const l = lectureById(id); return l ? "Lec " + l.num : id; };

  /* ---------------- progress store ---------------- */
  const KEY = "sqa_studio_v1";
  const defaultState = () => ({ missed: {}, important: {}, seen: {}, studyDone: {}, examScores: [], quiz: {} });
  let state = load();
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); return s && typeof s === "object" ? Object.assign(defaultState(), s) : defaultState(); }
    catch (e) { return defaultState(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function recordAnswer(q, correct) {
    state.seen[q.id] = true;
    const lec = q.lecture || "exam";
    state.quiz[lec] = state.quiz[lec] || { correct: 0, total: 0 };
    state.quiz[lec].total++;
    if (correct) { state.quiz[lec].correct++; delete state.missed[q.id]; }
    else { state.missed[q.id] = true; }
    save();
  }
  function toggleImportant(id) { if (state.important[id]) delete state.important[id]; else state.important[id] = true; save(); }
  function isImportant(id) { return !!state.important[id]; }

  function lectureMastery(lecId) {
    const qs = practiceForLecture(lecId);
    const total = qs.length || 1;
    const correct = qs.filter((q) => state.seen[q.id] && !state.missed[q.id]).length;
    return Math.round((correct / total) * 100);
  }
  function studyProgress(lec) {
    const total = lec.sections.length || 1;
    const done = lec.sections.filter((s) => state.studyDone[s.id]).length;
    return Math.round((done / total) * 100);
  }

  /* ---------------- theme + nav chrome ---------------- */
  function initChrome() {
    const t = localStorage.getItem("sqa_theme") || "dark";
    document.documentElement.setAttribute("data-theme", t);
    const tt = document.getElementById("themeToggle");
    if (tt) tt.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("sqa_theme", next);
    });
    const mt = document.getElementById("menuToggle");
    if (mt) mt.addEventListener("click", () => document.getElementById("topnav").classList.toggle("open"));
  }
  function setActiveNav(route) {
    document.querySelectorAll(".topnav a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("data-route") === route);
    });
    const nav = document.getElementById("topnav");
    if (nav) nav.classList.remove("open");
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function router() {
    const hash = location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);
    const route = parts[0] || "dashboard";
    setActiveNav(route);
    window.scrollTo(0, 0);
    // pause exam timer when leaving the exam runner (prevents background auto-submit hijacking another view)
    if (route !== "exam" && examRun && examRun.timerId) { clearInterval(examRun.timerId); examRun.timerId = null; }
    switch (route) {
      case "dashboard": return viewDashboard();
      case "study": return parts[1] ? viewStudyLecture(parts[1]) : viewStudyList();
      case "practice": return viewPracticeChooser();
      case "exam": return parts[1] ? viewExamRunner(parts[1]) : viewExamList();
      case "review": return viewReview();
      default: return viewDashboard();
    }
  }

  function mount(node) { const a = app(); a.innerHTML = ""; a.appendChild(node); glossify(a); }

  /* ============================================================
     DASHBOARD
     ============================================================ */
  function viewDashboard() {
    const totalQ = allPractice.length;
    const answered = allPractice.filter((q) => state.seen[q.id]).length;
    const missedCount = Object.keys(state.missed).filter((id) => questionById(id)).length;
    const importantCount = Object.keys(state.important).length;
    const bestExam = state.examScores.length ? Math.max.apply(null, state.examScores.map((e) => e.pct)) : null;

    const wrap = h("div");

    const hero = h("div", { class: "hero" }, [
      h("div", { class: "eyebrow", text: "Software Quality Assurance · INF 426" }),
      h("h1", { text: "Final Exam Studio" }),
      h("p", { text: "Study lectures 3-8, drill the high-yield topics, and sit timed mock + real exams. Everything is built from your slides and the recent papers. Progress saves automatically in this browser." }),
      h("div", { class: "stat-row" }, [
        stat(answered + "/" + totalQ, "questions attempted"),
        stat(missedCount, "to review"),
        stat(importantCount, "flagged important"),
        stat(bestExam != null ? bestExam + "%" : "—", "best exam score"),
      ]),
      h("div", { class: "btn-row", style: "margin-top:18px" }, [
        linkBtn("#/study", "Start studying", "primary"),
        linkBtn("#/exam", "Take an exam", ""),
        linkBtn("#/review", "Review weak spots", ""),
      ]),
    ]);
    wrap.appendChild(hero);

    // Exam format card + high-yield
    const grid = h("div", { class: "grid grid-2" });
    grid.appendChild(h("div", { class: "card" }, [
      h("h2", { text: "Exam format (from your notes)" }),
      h("p", { class: "muted", text: "4 questions, mostly essay-style using these keywords:" }),
      h("div", { class: "chips", style: "margin:10px 0" }, ["Compare", "List", "Give example", "Figure / Draw"].map((c) => h("span", { class: "chip active", text: c }))),
      h("ul", { class: "clean muted" }, [
        liHTML("Objective parts seen on real papers: <b>MCQ</b>, <b>True/False</b>, <b>fill-in / replace with the scientific term</b>, <b>matching</b>, and <b>scenarios</b> (write test cases / name the test)."),
        liHTML("<b>Lecture 9 is not included.</b> Focus is lectures 3-8."),
        liHTML("Duration <b>2 hours</b>, total <b>50 marks</b>."),
      ]),
    ]));

    const hy = h("div", { class: "card" }, [
      h("h2", { text: "High-yield hit list" }),
      h("p", { class: "muted", text: "Predicted / repeated questions - master these first." }),
    ]);
    const hyItems = [
      ["Inspection / formal review 6 steps", "#/study/lec3"],
      ["What we do in each test type & level", "#/study/lec3"],
      ["STLC phases + deliverable of each", "#/study/lec4"],
      ["PERT effort equation (O+4M+P)/6", "#/study/lec4"],
      ["Create test cases from a form/scenario", "#/review"],
      ["EP vs BVA - when to use each", "#/study/lec5"],
      ["Bug report vs test-case report contents", "#/study/lec5"],
      ["Test procedure = sequence of test cases", "#/study/lec5"],
      ["Kanban lead time vs cycle time", "#/study/lec7"],
      ["Acceptance criteria vs Definition of Done", "#/study/lec8"],
    ];
    const ul = h("ul", { class: "clean" });
    hyItems.forEach(([t, href]) => ul.appendChild(h("li", {}, [h("a", { href, text: t })])));
    hy.appendChild(ul);
    grid.appendChild(hy);
    wrap.appendChild(grid);

    // Lectures progress
    wrap.appendChild(sectionTitle("Lectures 3-8"));
    const lg = h("div", { class: "grid grid-3" });
    LECTURES.forEach((lec) => lg.appendChild(lectureCard(lec)));
    wrap.appendChild(lg);

    // Reset
    wrap.appendChild(h("div", { style: "margin-top:26px;text-align:center" }, [
      h("button", { class: "btn ghost sm", onclick: () => { if (confirm("Reset all progress (answers, flags, exam scores)?")) { state = defaultState(); save(); router(); } }, text: "Reset progress" }),
    ]));

    mount(wrap);
  }

  function stat(num, lbl) { return h("div", { class: "stat" }, [h("div", { class: "num", text: String(num) }), h("div", { class: "lbl", text: lbl })]); }
  function linkBtn(href, text, cls) { return h("a", { href, class: "btn " + (cls || "") }, text); }
  function liHTML(html) { const li = document.createElement("li"); li.innerHTML = html; return li; }
  function sectionTitle(t) { return h("div", { class: "section-title" }, [h("span", { text: t }), h("span", { class: "line" })]); }

  function lectureCard(lec) {
    const mastery = lectureMastery(lec.id);
    const sp = studyProgress(lec);
    return h("div", { class: "card lecture-card" }, [
      h("div", { class: "lc-top" }, [
        h("div", {}, [
          h("h3", {}, [lec.title]),
          h("div", { class: "faint", style: "font-size:12.5px;margin-top:2px", text: lec.subtitle }),
        ]),
        h("span", { class: "lc-num", text: "LEC " + lec.num }),
      ]),
      lec.important ? h("span", { class: "tag important", text: "VERY IMPORTANT" }) : null,
      h("div", {}, [
        h("div", { class: "faint", style: "font-size:12px;display:flex;justify-content:space-between", html: "<span>Study</span><span>" + sp + "%</span>" }),
        bar(sp),
        h("div", { class: "faint", style: "font-size:12px;display:flex;justify-content:space-between;margin-top:8px", html: "<span>Quiz mastery</span><span>" + mastery + "%</span>" }),
        bar(mastery, mastery >= 80),
      ]),
      h("div", { class: "lc-actions" }, [
        linkBtn("#/study/" + lec.id, "Study", "sm"),
        h("button", { class: "btn sm primary", onclick: () => startQuiz(practiceForLecture(lec.id), "Lecture " + lec.num + " practice", "practice", true), text: "Practice" }),
      ]),
    ]);
  }
  function bar(pct, good) { return h("div", { class: "bar" + (good ? " good" : "") }, [h("span", { style: "width:" + pct + "%" })]); }

  /* ============================================================
     STUDY
     ============================================================ */
  function viewStudyList() {
    const wrap = h("div");
    wrap.appendChild(h("div", { class: "page-head" }, [h("h1", { text: "Study by Lecture" }), h("p", { text: "Concise overviews, key points, and flip-card quick checks. Tap a card to reveal the answer." })]));
    const g = h("div", { class: "grid grid-2" });
    LECTURES.forEach((lec) => {
      g.appendChild(h("a", { href: "#/study/" + lec.id, class: "card", style: "display:block;color:inherit" }, [
        h("div", { style: "display:flex;justify-content:space-between;align-items:center" }, [
          h("h2", {}, ["Lecture " + lec.num]),
          lec.important ? h("span", { class: "tag important", text: "VERY IMPORTANT" }) : h("span", { class: "tag", text: lec.sections.length + " topics" }),
        ]),
        h("div", { style: "font-weight:600;margin:2px 0", text: lec.title }),
        h("p", { class: "muted", style: "margin:6px 0 0", text: lec.blurb }),
        bar(studyProgress(lec)),
      ]));
    });
    wrap.appendChild(g);
    mount(wrap);
  }

  function viewStudyLecture(lecId) {
    const lec = lectureById(lecId);
    if (!lec) return viewStudyList();
    const wrap = h("div");
    wrap.appendChild(h("div", { class: "page-head" }, [
      h("div", { class: "eyebrow", text: "Lecture " + lec.num + (lec.important ? " · VERY IMPORTANT" : "") }),
      h("h1", { text: lec.title }),
      h("p", { text: lec.blurb }),
    ]));

    const layout = h("div", { class: "study-layout" });
    const side = h("nav", { class: "study-side" });
    lec.sections.forEach((s, i) => {
      side.appendChild(h("a", { href: "#sec-" + s.id, "data-sec": s.id, onclick: (e) => { e.preventDefault(); document.getElementById("sec-" + s.id).scrollIntoView({ behavior: "smooth" }); } }, [
        (i + 1) + ". " + s.title + " ", s.important ? h("span", { class: "dot", text: "★" }) : null,
      ]));
    });
    // lecture-level actions
    side.appendChild(h("div", { style: "padding:8px;margin-top:6px;border-top:1px solid var(--border)" }, [
      h("button", { class: "btn sm primary block", onclick: () => startQuiz(practiceForLecture(lec.id), "Lecture " + lec.num + " practice", "practice", true), text: "Practice this lecture" }),
    ]));
    layout.appendChild(side);

    const content = h("div");
    lec.sections.forEach((s, i) => content.appendChild(topicBlock(lec, s, i)));

    // lecture nav prev/next
    const idx = LECTURES.indexOf(lec);
    const navRow = h("div", { class: "btn-row", style: "margin-top:18px;justify-content:space-between" }, [
      idx > 0 ? linkBtn("#/study/" + LECTURES[idx - 1].id, "← Lec " + LECTURES[idx - 1].num, "") : h("span"),
      idx < LECTURES.length - 1 ? linkBtn("#/study/" + LECTURES[idx + 1].id, "Lec " + LECTURES[idx + 1].num + " →", "") : h("span"),
    ]);
    content.appendChild(navRow);
    layout.appendChild(content);
    wrap.appendChild(layout);
    mount(wrap);
  }

  function topicBlock(lec, s, i) {
    const block = h("div", { class: "topic card", id: "sec-" + s.id });
    block.appendChild(h("h2", {}, [
      (i + 1) + ". " + s.title,
      s.important ? h("span", { class: "tag important", text: "Important" }) : null,
    ]));
    const ul = h("ul", { class: "clean" });
    s.overview.forEach((pt) => ul.appendChild(liHTML(pt)));
    block.appendChild(ul);

    if (s.cards && s.cards.length) {
      block.appendChild(h("div", { class: "eyebrow", style: "margin-top:14px", text: "Quick checks - tap to flip" }));
      const strip = h("div", { class: "cards-strip" });
      s.cards.forEach((c) => {
        const flip = h("div", { class: "flip" }, [
          h("div", { class: "flip-inner" }, [
            h("div", { class: "flip-face front", html: esc(c.front) + '<span class="hint">tap</span>' }),
            h("div", { class: "flip-face back", html: esc(c.back) }),
          ]),
        ]);
        flip.addEventListener("click", () => flip.classList.toggle("flipped"));
        strip.appendChild(flip);
      });
      block.appendChild(strip);
    }

    const done = !!state.studyDone[s.id];
    const btn = h("button", { class: "btn sm " + (done ? "" : "primary"), text: done ? "✓ Marked as studied" : "Mark as studied" });
    btn.addEventListener("click", () => {
      if (state.studyDone[s.id]) delete state.studyDone[s.id]; else state.studyDone[s.id] = true;
      save();
      btn.className = "btn sm " + (state.studyDone[s.id] ? "" : "primary");
      btn.textContent = state.studyDone[s.id] ? "✓ Marked as studied" : "Mark as studied";
    });
    block.appendChild(h("div", { style: "margin-top:14px" }, [btn]));
    return block;
  }

  /* ============================================================
     PRACTICE CHOOSER
     ============================================================ */
  function viewPracticeChooser() {
    const wrap = h("div");
    wrap.appendChild(h("div", { class: "page-head" }, [h("h1", { text: "Practice" }), h("p", { text: "Pick a lecture or a mixed set. You get immediate feedback and explanations; anything you miss is sent to Review." })]));

    const g = h("div", { class: "grid grid-3" });
    LECTURES.forEach((lec) => {
      const qs = practiceForLecture(lec.id);
      const examCount = realExamQs.filter((q) => q.lecture === lec.id).length;
      g.appendChild(h("div", { class: "card" }, [
        h("div", { style: "display:flex;justify-content:space-between;align-items:center" }, [
          h("h3", {}, ["Lecture " + lec.num]),
          h("span", { class: "tag", text: qs.length + " Q" }),
        ]),
        h("div", { class: "muted", style: "font-size:13px;margin:4px 0 6px", text: lec.title }),
        examCount ? h("div", { class: "faint", style: "font-size:12px;margin-bottom:8px", text: "includes " + examCount + " real past-exam Q" }) : null,
        bar(lectureMastery(lec.id), lectureMastery(lec.id) >= 80),
        h("button", { class: "btn primary block sm", style: "margin-top:12px", onclick: () => startQuiz(qs, "Lecture " + lec.num + " practice", "practice", true), text: "Start" }),
      ]));
    });
    wrap.appendChild(g);

    wrap.appendChild(sectionTitle("Mixed sets"));
    wrap.appendChild(h("div", { class: "grid grid-3" }, [
      mixedCard("All lectures (3-8)", "Every practice question + real past-exam questions, shuffled.", () => startQuiz(allPractice, "All lectures", "practice", true)),
      mixedCard("Real past-exam questions", "Only the questions that appeared in past exams.", () => startQuiz(realExamQs, "Real past-exam questions", "practice", true)),
      mixedCard("High-yield only", "Just the questions flagged as high-yield.", () => startQuiz(QUESTIONS.filter((q) => q.important), "High-yield set", "practice", true)),
      mixedCard("Quick 10", "A random 10-question warm-up.", () => startQuiz(shuffle(allPractice).slice(0, 10), "Quick 10", "practice")),
    ]));
    mount(wrap);
  }
  function mixedCard(title, desc, onclick) {
    return h("div", { class: "card" }, [h("h3", { text: title }), h("p", { class: "muted", style: "font-size:13px", text: desc }), h("button", { class: "btn block sm", onclick, text: "Start" })]);
  }

  /* ============================================================
     QUIZ ENGINE (practice + review + drills)
     ============================================================ */
  let quiz = null;
  function startQuiz(questions, title, mode, doShuffle) {
    if (!questions || !questions.length) { alert("No questions available for this set yet."); return; }
    quiz = {
      title: title || "Practice",
      mode: mode || "practice",
      list: doShuffle ? shuffle(questions) : questions.slice(),
      i: 0,
      results: [],
    };
    renderQuiz();
  }
  function renderQuiz() {
    const q = quiz.list[quiz.i];
    const wrap = h("div", { class: "quiz-wrap" });
    wrap.appendChild(h("div", { class: "q-meta" }, [
      h("div", {}, [h("a", { href: "javascript:void(0)", onclick: () => { quiz = null; router(); }, text: "← " + quiz.title })]),
      h("div", { text: "Question " + (quiz.i + 1) + " of " + quiz.list.length }),
    ]));
    wrap.appendChild(quizProgressBar());
    wrap.appendChild(questionCard(q, { onResolved: nextAfterQuiz }));
    mount(wrap);
  }
  function quizProgressBar() {
    const pct = Math.round((quiz.i / quiz.list.length) * 100);
    return h("div", { class: "bar", style: "margin-bottom:14px" }, [h("span", { style: "width:" + pct + "%" })]);
  }
  function nextAfterQuiz(correct, q) {
    quiz.results.push({ id: q.id, correct: correct });
    if (quiz.i < quiz.list.length - 1) { quiz.i++; renderQuiz(); }
    else renderQuizSummary();
  }
  function renderQuizSummary() {
    const correct = quiz.results.filter((r) => r.correct).length;
    const total = quiz.results.length;
    const pct = Math.round((correct / total) * 100);
    const wrap = h("div", { class: "quiz-wrap" });
    wrap.appendChild(h("div", { class: "card result-hero" }, [
      ring(pct),
      h("h2", { text: correct + " / " + total + " correct" }),
      h("p", { class: "muted", text: pct >= 80 ? "Great recall - keep it up." : pct >= 50 ? "Solid. Review the misses below." : "Keep going - revisit the lecture and try again." }),
    ]));
    const missed = quiz.results.filter((r) => !r.correct).map((r) => questionById(r.id)).filter(Boolean);
    if (missed.length) {
      wrap.appendChild(h("div", { class: "card", style: "margin-top:14px" }, [
        h("h3", { text: "Sent to Review (" + missed.length + ")" }),
        h("ul", { class: "clean muted" }, missed.map((q) => h("li", { text: questionStem(q) }))),
      ]));
    }
    wrap.appendChild(h("div", { class: "btn-row", style: "margin-top:16px;justify-content:center" }, [
      h("button", { class: "btn primary", onclick: () => { quiz.i = 0; quiz.results = []; quiz.list = shuffle(quiz.list); renderQuiz(); }, text: "Retry" }),
      missed.length ? h("button", { class: "btn", onclick: () => startQuiz(missed, "Retry missed", "practice"), text: "Drill the misses" }) : null,
      linkBtn("#/practice", "Back to Practice", ""),
    ]));
    mount(wrap);
  }
  function ring(pct) {
    return h("div", { class: "ring", style: "--p:" + pct }, [h("div", { class: "inner" }, [h("div", { style: "font-size:26px;font-weight:800", text: pct + "%" })])]);
  }
  function questionStem(q) { return (q.q || "").slice(0, 110); }

  /* ---------------- single question card (shared) ----------------
     opts.onResolved(correct, q)  -> advance
     opts.examMode (bool) -> just collect answer, no immediate grade
  -----------------------------------------------------------------*/
  function questionCard(q, opts) {
    opts = opts || {};
    const card = h("div", { class: "q-card" });
    const head = h("div", { style: "display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap" }, [
      h("div", { class: "q-type", text: typeLabel(q) + (q.lecture ? " · " + lectureName(q.lecture) : "") + (q.marks ? " · " + q.marks + (q.marks > 1 ? " marks" : " mark") : "") }),
      h("div", { style: "display:flex;gap:6px;align-items:center" }, [
        q.fromExam ? h("span", { class: "tag important", title: q.examTitle, text: "PAST EXAM" }) : null,
        starBtn(q.id),
      ]),
    ]);
    card.appendChild(head);
    card.appendChild(h("div", { class: "q-text", html: esc(q.q) }));
    if (q.scenario) card.appendChild(h("div", { class: "q-scenario", text: q.scenario }));

    const body = h("div");
    card.appendChild(body);
    const foot = h("div", { class: "q-foot" });
    card.appendChild(foot);

    const ctrl = buildAnswerUI(q, body, foot, opts);
    return card;
  }
  function typeLabel(q) {
    return { mcq: "Multiple choice", tf: "True / False", fill: "Fill in", match: "Matching", short: "Short answer" }[q.type] || q.type;
  }
  function starBtn(id) {
    const b = h("button", { class: "btn sm ghost", title: "Flag as important", text: (isImportant(id) ? "★ Important" : "☆ Flag") });
    b.addEventListener("click", () => { toggleImportant(id); b.textContent = isImportant(id) ? "★ Important" : "☆ Flag"; });
    return b;
  }

  function buildAnswerUI(q, body, foot, opts) {
    const examMode = !!opts.examMode;
    let answered = false;

    function finish(correct) {
      if (answered) return; answered = true;
      if (!examMode) recordAnswer(q, correct);
      if (opts.onResolved) {
        const next = h("button", { class: "btn primary", onclick: () => opts.onResolved(correct, q), text: "Next →" });
        foot.innerHTML = ""; foot.appendChild(h("span")); foot.appendChild(next);
      }
    }

    if (q.type === "mcq" || q.type === "tf") {
      const optsArr = q.type === "tf" ? ["True", "False"] : q.options;
      const correctIdx = q.type === "tf" ? (q.answer ? 0 : 1) : q.answer;
      const optsBox = h("div", { class: "options" });
      let chosen = null;
      optsArr.forEach((label, idx) => {
        const opt = h("div", { class: "option", "data-i": idx }, [h("div", { class: "mark", text: String.fromCharCode(65 + idx) }), h("div", { text: label })]);
        opt.addEventListener("click", () => {
          if (examMode) { optsBox.querySelectorAll(".option").forEach((o) => o.classList.remove("selected")); opt.classList.add("selected"); chosen = idx; if (opts.onChange) opts.onChange(idx); return; }
          if (answered) return;
          chosen = idx;
          optsBox.querySelectorAll(".option").forEach((o, j) => {
            if (j === correctIdx) o.classList.add("correct");
            if (j === idx && j !== correctIdx) o.classList.add("wrong");
          });
          const ok = idx === correctIdx;
          body.appendChild(feedback(ok, q.explanation || (ok ? "Correct." : "Not quite.")));
          finish(ok);
        });
        if (examMode && opts.preset === idx) { opt.classList.add("selected"); chosen = idx; }
        optsBox.appendChild(opt);
      });
      body.appendChild(optsBox);
      return { grade: () => chosen === correctIdx, getAnswer: () => chosen };
    }

    if (q.type === "fill") {
      const input = h("input", { class: "text-input", type: "text", placeholder: "Type your answer…", value: examMode && opts.preset ? opts.preset : "" });
      body.appendChild(input);
      const accepted = (q.accept && q.accept.length ? q.accept : [q.answer]).map(norm);
      const check = () => {
        if (answered) return; const ok = accepted.indexOf(norm(input.value)) !== -1;
        input.style.borderColor = ok ? "var(--good)" : "var(--bad)";
        body.appendChild(feedback(ok, (ok ? "Correct. " : "Answer: <b>" + esc(q.answer) + "</b>. ") + (q.explanation || "")));
        finish(ok);
      };
      if (examMode) { input.addEventListener("input", () => opts.onChange && opts.onChange(input.value)); return { grade: () => accepted.indexOf(norm(input.value)) !== -1, getAnswer: () => input.value }; }
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      foot.appendChild(h("span"));
      foot.appendChild(h("button", { class: "btn primary", onclick: check, text: "Check" }));
      return {};
    }

    if (q.type === "match") {
      const rights = shuffle(q.pairs.map((p) => p.right));
      const selects = [];
      const grid = h("div", { class: "match-grid" });
      q.pairs.forEach((p, idx) => {
        const sel = h("select", { class: "match-select" }, [h("option", { value: "", text: "— choose —" })].concat(rights.map((r) => h("option", { value: r, text: r }))));
        if (examMode && opts.preset && opts.preset[idx]) sel.value = opts.preset[idx];
        selects.push(sel);
        grid.appendChild(h("div", { class: "match-row", "data-i": idx }, [h("div", { class: "ml", text: p.left }), sel]));
      });
      body.appendChild(grid);
      const gradeFn = () => q.pairs.every((p, idx) => norm(selects[idx].value) === norm(p.right));
      if (examMode) { selects.forEach((s) => s.addEventListener("change", () => opts.onChange && opts.onChange(selects.map((x) => x.value)))); return { grade: gradeFn, getAnswer: () => selects.map((s) => s.value) }; }
      const check = () => {
        if (answered) return; let all = true;
        q.pairs.forEach((p, idx) => {
          const row = grid.querySelectorAll(".match-row")[idx];
          const ok = norm(selects[idx].value) === norm(p.right);
          row.classList.add(ok ? "correct" : "wrong"); if (!ok) all = false;
        });
        body.appendChild(feedback(all, all ? "All matched correctly." : "Correct pairs: " + q.pairs.map((p) => "<b>" + esc(p.left) + "</b> → " + esc(p.right)).join("; ")));
        finish(all);
      };
      foot.appendChild(h("span"));
      foot.appendChild(h("button", { class: "btn primary", onclick: check, text: "Check" }));
      return {};
    }

    if (q.type === "short") {
      const ta = h("textarea", { class: "textarea", placeholder: "Write your answer, then reveal the model answer to self-grade…" });
      if (examMode && opts.preset) ta.value = opts.preset;
      body.appendChild(ta);
      if (q.keywords && q.keywords.length) {
        body.appendChild(h("div", { class: "faint", style: "font-size:12px;margin-top:6px", html: "Hint - aim to mention: " + q.keywords.map((k) => "<span class='tag'>" + esc(k) + "</span>").join(" ") }));
      }
      if (examMode) { ta.addEventListener("input", () => opts.onChange && opts.onChange(ta.value)); return { grade: () => null, getAnswer: () => ta.value, model: q.model }; }
      const reveal = () => {
        const ma = h("div", { class: "model-answer" }, [h("div", { class: "ma-head", text: "Model answer" }), h("div", { html: esc(q.model).replace(/\n/g, "<br>") })]);
        body.appendChild(ma);
        const sg = h("div", { class: "selfgrade" }, [
          h("span", { class: "muted", style: "align-self:center", text: "How did you do?" }),
          h("button", { class: "btn sm primary", onclick: () => finish(true), text: "Got it" }),
          h("button", { class: "btn sm", onclick: () => finish(false), text: "Missed it" }),
        ]);
        body.appendChild(sg);
        foot.innerHTML = "";
      };
      foot.appendChild(h("span"));
      foot.appendChild(h("button", { class: "btn primary", onclick: reveal, text: "Reveal model answer" }));
      return {};
    }
    return {};
  }
  function feedback(ok, html) {
    return h("div", { class: "feedback " + (ok ? "ok" : "no") }, [h("div", { class: "lead", text: ok ? "Correct" : "Review this" }), h("div", { html: html })]);
  }

  /* ============================================================
     EXAM LIST + RUNNER
     ============================================================ */
  function viewExamList() {
    const wrap = h("div");
    wrap.appendChild(h("div", { class: "page-head" }, [h("h1", { text: "Exam Simulator" }), h("p", { text: "Timed papers in the real format. Objective questions are auto-graded; essays are self-graded against a model answer at the end." })]));

    wrap.appendChild(sectionTitle("Real past papers"));
    const realG = h("div", { class: "grid grid-2" });
    EXAMS.filter((e) => e.source === "real").forEach((e) => realG.appendChild(examCard(e)));
    wrap.appendChild(realG);

    wrap.appendChild(sectionTitle("Mock exams"));
    const mockG = h("div", { class: "grid grid-2" });
    EXAMS.filter((e) => e.source === "mock").forEach((e) => mockG.appendChild(examCard(e)));
    wrap.appendChild(mockG);

    if (state.examScores.length) {
      wrap.appendChild(sectionTitle("Your attempts"));
      const list = h("div", { class: "card" });
      state.examScores.slice().reverse().slice(0, 12).forEach((s) => {
        const ex = EXAMS.find((e) => e.id === s.examId);
        list.appendChild(h("div", { style: "display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--border)" }, [
          h("span", { text: (ex ? ex.title : s.examId) }),
          h("span", { class: "tag " + (s.pct >= 60 ? "good" : "bad"), text: s.pct + "% (" + s.marks + "/" + s.outOf + ")" }),
        ]));
      });
      wrap.appendChild(list);
    }
    mount(wrap);
  }
  function examCard(e) {
    const attempts = state.examScores.filter((s) => s.examId === e.id);
    const best = attempts.length ? Math.max.apply(null, attempts.map((a) => a.pct)) : null;
    return h("div", { class: "card" }, [
      h("div", { style: "display:flex;justify-content:space-between;align-items:flex-start;gap:8px" }, [
        h("h3", {}, [e.title]),
        h("span", { class: "tag " + (e.source === "real" ? "important" : "accent"), text: e.source === "real" ? "REAL" : "MOCK" }),
      ]),
      h("p", { class: "muted", style: "font-size:13px", text: e.intro }),
      h("div", { class: "chips", style: "margin:8px 0" }, [
        h("span", { class: "tag", text: e.questions.length + " items" }),
        h("span", { class: "tag", text: e.marks + " marks" }),
        h("span", { class: "tag", text: e.duration + " min" }),
        best != null ? h("span", { class: "tag good", text: "best " + best + "%" }) : null,
      ]),
      h("button", { class: "btn primary block", onclick: () => { location.hash = "#/exam/" + e.id; }, text: "Start exam" }),
    ]);
  }

  let examRun = null;
  function viewExamRunner(examId) {
    const exam = EXAMS.find((e) => e.id === examId);
    if (!exam) return viewExamList();
    if (!examRun || examRun.exam.id !== examId || examRun.submitted) {
      examRun = { exam, i: 0, answers: {}, remaining: exam.duration * 60, timerId: null, submitted: false, grades: {}, _scoreIdx: null };
    }
    if (!examRun.timerId && !examRun.submitted) startExamTimer(); // (re)start / resume timer
    renderExamQuestion();
  }
  function startExamTimer() {
    if (examRun.timerId) clearInterval(examRun.timerId);
    examRun.timerId = setInterval(() => {
      examRun.remaining--;
      const t = document.getElementById("examTimer");
      if (t) { t.textContent = fmtTime(examRun.remaining); t.classList.toggle("low", examRun.remaining < 300); }
      if (examRun.remaining <= 0) { clearInterval(examRun.timerId); submitExam(); }
    }, 1000);
  }
  function fmtTime(s) { s = Math.max(0, s); const m = Math.floor(s / 60), ss = s % 60; return (m < 10 ? "0" : "") + m + ":" + (ss < 10 ? "0" : "") + ss; }

  function renderExamQuestion() {
    const exam = examRun.exam;
    const q = exam.questions[examRun.i];
    const wrap = h("div");
    // exam bar
    const bar = h("div", { class: "exam-bar" }, [
      h("div", {}, [h("div", { style: "font-weight:700", text: exam.title }), h("div", { class: "faint", style: "font-size:12px", text: "Item " + (examRun.i + 1) + " of " + exam.questions.length })]),
      h("div", { id: "examTimer", class: "timer" + (examRun.remaining < 300 ? " low" : ""), text: fmtTime(examRun.remaining) }),
      h("button", { class: "btn primary sm", onclick: () => { if (confirm("Submit the exam now?")) submitExam(); }, text: "Submit" }),
    ]);
    wrap.appendChild(bar);

    // qnav
    const qnav = h("div", { class: "qnav" });
    exam.questions.forEach((qq, idx) => {
      const done = examRun.answers[qq.id] !== undefined && examRun.answers[qq.id] !== "" && examRun.answers[qq.id] !== null;
      const b = h("button", { class: (idx === examRun.i ? "current " : "") + (done ? "done" : ""), text: String(idx + 1), onclick: () => { examRun.i = idx; renderExamQuestion(); } });
      qnav.appendChild(b);
    });
    wrap.appendChild(h("div", { class: "card", style: "margin-bottom:14px" }, [qnav]));

    // question (exam mode collects answer)
    const card = questionCard(q, {
      examMode: true,
      preset: examRun.answers[q.id],
      onChange: (val) => { examRun.answers[q.id] = val; refreshQnav(); },
    });
    wrap.appendChild(h("div", { class: "quiz-wrap" }, [card]));

    // nav
    wrap.appendChild(h("div", { class: "quiz-wrap" }, [
      h("div", { class: "btn-row", style: "justify-content:space-between;margin-top:14px" }, [
        h("button", { class: "btn", disabled: examRun.i === 0 ? "true" : null, onclick: () => { if (examRun.i > 0) { examRun.i--; renderExamQuestion(); } }, text: "← Prev" }),
        examRun.i < exam.questions.length - 1
          ? h("button", { class: "btn primary", onclick: () => { examRun.i++; renderExamQuestion(); }, text: "Next →" })
          : h("button", { class: "btn primary", onclick: () => { if (confirm("Submit the exam now?")) submitExam(); }, text: "Finish & submit" }),
      ]),
    ]));
    mount(wrap);
  }
  function refreshQnav() {
    const exam = examRun.exam;
    document.querySelectorAll(".qnav button").forEach((b, idx) => {
      const qq = exam.questions[idx];
      const done = examRun.answers[qq.id] !== undefined && examRun.answers[qq.id] !== "" && examRun.answers[qq.id] !== null && !(Array.isArray(examRun.answers[qq.id]) && examRun.answers[qq.id].every((x) => !x));
      b.classList.toggle("done", done && idx !== examRun.i);
    });
  }

  function gradeObjective(q, ans) {
    if (q.type === "mcq") return ans === q.answer;
    if (q.type === "tf") { const correctIdx = q.answer ? 0 : 1; return ans === correctIdx; }
    if (q.type === "fill") { const accepted = (q.accept && q.accept.length ? q.accept : [q.answer]).map(norm); return accepted.indexOf(norm(ans)) !== -1; }
    if (q.type === "match") return q.pairs.every((p, idx) => ans && norm(ans[idx]) === norm(p.right));
    return null; // short = manual
  }

  function submitExam() {
    if (examRun.timerId) clearInterval(examRun.timerId);
    examRun.submitted = true;
    renderExamResults();
  }

  function renderExamResults() {
    const exam = examRun.exam;
    // auto-grade objective; init essay self-grades
    let autoMarks = 0, autoOut = 0;
    exam.questions.forEach((q) => {
      const ans = examRun.answers[q.id];
      if (q.type === "short") { if (!(q.id in examRun.grades)) examRun.grades[q.id] = 0; }
      else {
        const ok = gradeObjective(q, ans);
        examRun.grades[q.id] = ok ? (q.marks || 1) : 0;
        autoMarks += examRun.grades[q.id]; autoOut += (q.marks || 1);
        // feed review system
        if (q.lecture) { state.seen[q.id] = true; if (ok) delete state.missed[q.id]; else state.missed[q.id] = true; }
      }
    });
    save();

    const render = () => {
      const totalOut = exam.questions.reduce((s, q) => s + (q.marks || 1), 0);
      const totalMarks = exam.questions.reduce((s, q) => s + (examRun.grades[q.id] || 0), 0);
      const pct = Math.round((totalMarks / totalOut) * 100);

      const wrap = h("div");
      wrap.appendChild(h("div", { class: "card result-hero" }, [
        ring(pct),
        h("h2", { text: totalMarks + " / " + totalOut + " marks" }),
        h("p", { class: "muted", text: "Objective auto-graded. Self-grade your essays below to update the score." }),
      ]));

      // per question review
      exam.questions.forEach((q, idx) => {
        const ans = examRun.answers[q.id];
        const block = h("div", { class: "card", style: "margin-top:12px" });
        block.appendChild(h("div", { style: "display:flex;justify-content:space-between;gap:8px" }, [
          h("div", { class: "q-type", text: "Item " + (idx + 1) + " · " + typeLabel(q) + " · " + (q.marks || 1) + "m" + (q.lecture ? " · " + lectureName(q.lecture) : "") }),
          starBtn(q.id),
        ]));
        block.appendChild(h("div", { class: "q-text", style: "font-size:15px", html: esc(q.q) }));
        if (q.scenario) block.appendChild(h("div", { class: "q-scenario", text: q.scenario }));

        if (q.type === "short") {
          block.appendChild(h("div", { class: "faint", style: "font-size:12px;margin:4px 0", text: "Your answer:" }));
          block.appendChild(h("div", { class: "q-scenario", text: ans && String(ans).trim() ? ans : "(left blank)" }));
          block.appendChild(h("div", { class: "model-answer" }, [h("div", { class: "ma-head", text: "Model answer" }), h("div", { html: esc(q.model).replace(/\n/g, "<br>") })]));
          const cur = examRun.grades[q.id] || 0;
          const sg = h("div", { class: "selfgrade" });
          const opts = [["None", 0], ["Half", Math.round((q.marks || 1) / 2 * 10) / 10], ["Full", q.marks || 1]];
          opts.forEach(([lbl, val]) => {
            const b = h("button", { class: "btn sm " + (cur === val ? "primary" : ""), text: lbl + " (" + val + "m)" });
            b.addEventListener("click", () => {
              examRun.grades[q.id] = val;
              if (val < (q.marks || 1) && q.lecture) state.missed[q.id] = true; else if (q.lecture) delete state.missed[q.id];
              if (q.lecture) state.seen[q.id] = true;
              save(); persistExamScore(); render();
            });
            sg.appendChild(b);
          });
          block.appendChild(sg);
        } else {
          const ok = (examRun.grades[q.id] || 0) > 0;
          block.appendChild(yourAnswerLine(q, ans, ok));
          block.appendChild(feedback(ok, correctText(q) + (q.explanation ? " " + esc(q.explanation) : "")));
        }
        wrap.appendChild(block);
      });

      wrap.appendChild(h("div", { class: "btn-row", style: "justify-content:center;margin-top:18px" }, [
        h("button", { class: "btn primary", onclick: () => { location.hash = "#/exam/" + exam.id; examRun = null; router(); }, text: "Retake" }),
        h("button", { class: "btn", onclick: () => { const wrong = exam.questions.filter((q) => q.lecture && (examRun.grades[q.id] || 0) < (q.marks || 1)); if (wrong.length) startQuiz(wrong.filter((q) => q.type !== "short" || q.model), "Exam follow-up", "practice"); else alert("Nothing flagged - nice!"); }, text: "Drill what you missed" }),
        linkBtn("#/exam", "Back to exams", ""),
      ]));
      mount(wrap);
    };
    persistExamScore();
    render();
  }
  function persistExamScore() {
    const exam = examRun.exam;
    const totalOut = exam.questions.reduce((s, q) => s + (q.marks || 1), 0);
    const totalMarks = exam.questions.reduce((s, q) => s + (examRun.grades[q.id] || 0), 0);
    const pct = Math.round((totalMarks / totalOut) * 100);
    // replace last entry for this run instead of stacking on every self-grade click
    if (examRun._scoreIdx == null) {
      examRun._scoreIdx = state.examScores.length;
      state.examScores.push({ examId: exam.id, marks: round1(totalMarks), outOf: totalOut, pct: pct, date: Date.now() });
    } else {
      state.examScores[examRun._scoreIdx] = { examId: exam.id, marks: round1(totalMarks), outOf: totalOut, pct: pct, date: Date.now() };
    }
    save();
  }
  function round1(n) { return Math.round(n * 10) / 10; }
  function yourAnswerLine(q, ans, ok) {
    let txt;
    if (q.type === "mcq") txt = ans != null && q.options[ans] != null ? q.options[ans] : "(blank)";
    else if (q.type === "tf") txt = ans === 0 ? "True" : ans === 1 ? "False" : "(blank)";
    else if (q.type === "fill") txt = ans && String(ans).trim() ? ans : "(blank)";
    else if (q.type === "match") txt = Array.isArray(ans) ? ans.map((x) => x || "—").join(", ") : "(blank)";
    else txt = ans || "(blank)";
    return h("div", { class: "faint", style: "font-size:13px;margin:6px 0", html: "Your answer: <b style='color:" + (ok ? "var(--good)" : "var(--bad)") + "'>" + esc(txt) + "</b>" });
  }
  function correctText(q) {
    if (q.type === "mcq") return "Correct answer: <b>" + esc(q.options[q.answer]) + "</b>.";
    if (q.type === "tf") return "Correct answer: <b>" + (q.answer ? "True" : "False") + "</b>.";
    if (q.type === "fill") return "Correct answer: <b>" + esc(q.answer) + "</b>.";
    if (q.type === "match") return "Correct pairs: " + q.pairs.map((p) => "<b>" + esc(p.left) + "</b> → " + esc(p.right)).join("; ") + ".";
    return "";
  }

  /* ============================================================
     REVIEW
     ============================================================ */
  function viewReview() {
    const wrap = h("div");
    wrap.appendChild(h("div", { class: "page-head" }, [h("h1", { text: "Review" }), h("p", { text: "Re-drill the questions you missed, the ones you flagged as important, and targeted exam-style drills." })]));

    const missed = Object.keys(state.missed).map(questionById).filter(Boolean);
    const important = Object.keys(state.important).map(questionById).filter(Boolean);
    const highYield = QUESTIONS.filter((q) => q.important);

    const g = h("div", { class: "grid grid-3" });
    g.appendChild(reviewCard("Missed questions", missed.length, "Everything you got wrong (practice + exams).", missed, "Drill misses"));
    g.appendChild(reviewCard("Flagged important", important.length, "Questions you starred while studying.", important, "Drill flagged"));
    g.appendChild(reviewCard("High-yield set", highYield.length, "The predicted / repeated exam questions.", highYield, "Drill high-yield"));
    wrap.appendChild(g);

    // targeted drills
    wrap.appendChild(sectionTitle("Targeted drills"));
    const scenarioQs = QUESTIONS.filter((q) => q.scenario || (q.type === "short" && /test case|negative|positive/i.test(q.q)));
    const epbvaQs = QUESTIONS.filter((q) => /equivalence|partition|boundary|bva|\bep\b/i.test(q.q + " " + (q.model || "") + " " + (q.explanation || "")));
    const decisionQs = QUESTIONS.filter((q) => /decision table|state transition|use case|combination of conditions/i.test(q.q + " " + (q.model || "")));
    const dg = h("div", { class: "grid grid-2" });
    dg.appendChild(drillCard("Create test cases from a form / scenario", "Practice writing positive & negative test cases for a given scenario.", scenarioQs));
    dg.appendChild(drillCard("Name the test (type / technique)", "Given a description, name the test type or technique.", NAME_THE_TEST));
    dg.appendChild(drillCard("EP vs BVA", "When to use equivalence partitioning vs boundary value analysis.", epbvaQs));
    dg.appendChild(drillCard("Decision table / state / use case", "Spec-based combination techniques.", decisionQs));
    wrap.appendChild(dg);

    mount(wrap);
  }
  function reviewCard(title, count, desc, qs, btn) {
    return h("div", { class: "card" }, [
      h("div", { style: "display:flex;justify-content:space-between;align-items:center" }, [h("h3", { text: title }), h("span", { class: "tag " + (count ? "accent" : ""), text: String(count) })]),
      h("p", { class: "muted", style: "font-size:13px", text: desc }),
      count ? h("button", { class: "btn primary block sm", onclick: () => startQuiz(qs, title, "review", true), text: btn }) : h("div", { class: "faint", style: "font-size:13px", text: "Nothing here yet." }),
    ]);
  }
  function drillCard(title, desc, qs) {
    return h("div", { class: "card" }, [
      h("h3", { text: title }),
      h("p", { class: "muted", style: "font-size:13px", text: desc }),
      h("div", { class: "btn-row" }, [
        h("button", { class: "btn primary sm", onclick: () => qs.length ? startQuiz(qs, title, "review", true) : alert("No items."), text: "Start (" + qs.length + ")" }),
      ]),
    ]);
  }

  // Inline mini-bank for the "Name the test" drill
  const NAME_THE_TEST = [
    { id: "ntt-1", type: "fill", lecture: "lec3", q: "Name the test: pushing the system beyond its design limits to observe failure behaviour.", answer: "stress testing", accept: ["stress", "stress testing"], explanation: "Stress testing." },
    { id: "ntt-2", type: "fill", lecture: "lec3", q: "Name the test: increasing load until performance becomes unacceptable.", answer: "load testing", accept: ["load", "load testing"], explanation: "Load testing." },
    { id: "ntt-3", type: "fill", lecture: "lec3", q: "Name the test: re-running tests to ensure a change didn't break previously working code.", answer: "regression testing", accept: ["regression", "regression testing"], explanation: "Regression testing." },
    { id: "ntt-4", type: "fill", lecture: "lec3", q: "Name the test: re-running the previously failed tests after a fix to confirm the defect is gone.", answer: "confirmation testing", accept: ["confirmation", "confirmation testing", "re-test", "retesting"], explanation: "Confirmation (re-testing)." },
    { id: "ntt-5", type: "fill", lecture: "lec3", q: "Name the test: by users in their own environment after alpha, for COTS software.", answer: "beta testing", accept: ["beta", "beta testing"], explanation: "Beta testing." },
    { id: "ntt-6", type: "fill", lecture: "lec5", q: "Name the technique: tests how different combinations of conditions produce different outcomes.", answer: "decision table testing", accept: ["decision table", "decision table testing"], explanation: "Decision table testing." },
    { id: "ntt-7", type: "fill", lecture: "lec5", q: "Name the technique: views software as states, transitions and triggering events.", answer: "state transition testing", accept: ["state transition", "state transition testing"], explanation: "State transition testing." },
    { id: "ntt-8", type: "fill", lecture: "lec5", q: "Name the technique: best for acceptance tests with customer participation (preconditions/postconditions).", answer: "use case testing", accept: ["use case", "use case testing", "use-case testing"], explanation: "Use case testing." },
    { id: "ntt-9", type: "fill", lecture: "lec5", q: "Name the technique: testers anticipate likely defects and design tests to attack them.", answer: "error guessing", accept: ["error guessing"], explanation: "Error guessing (fault attack)." },
    { id: "ntt-10", type: "fill", lecture: "lec3", q: "Name the test: acceptance testing by operations/admin staff in a production-like environment.", answer: "operational acceptance testing", accept: ["operational acceptance testing", "oat", "operational acceptance"], explanation: "Operational Acceptance Testing (OAT)." },
    { id: "ntt-11", type: "fill", lecture: "lec3", q: "Name the test: large amounts of data are manipulated to observe behaviour vs data volume.", answer: "volume testing", accept: ["volume", "volume testing"], explanation: "Volume testing." },
    { id: "ntt-12", type: "fill", lecture: "lec5", q: "Name the technique: informal tests designed & executed at the same time, guided by a charter in a time-box.", answer: "exploratory testing", accept: ["exploratory", "exploratory testing"], explanation: "Exploratory testing." },
  ];

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() { initChrome(); if (!location.hash) location.hash = "#/dashboard"; router(); }
  window.addEventListener("hashchange", router);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
