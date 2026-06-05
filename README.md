# SQA Final Exam Studio

An offline, no-install study website for the **Software Quality Assurance (INF 426)** final exam.
It turns lectures 3-8 and the recent exams into an active study + practice tool.

## How to open

Just double-click **`index.html`** (it opens in your browser). No server, no installation, no internet needed.

> Tip: For the best experience use Chrome, Edge, or Firefox. Your progress is saved automatically in the browser (localStorage) on the same machine/browser.

## What's inside

| Mode | What it does |
|------|--------------|
| **Dashboard** | Progress per lecture, exam-format reminder, and the "high-yield hit list" of predicted questions. |
| **Study (Lec 3-8)** | Concise overviews + key points, "Important" callouts (Lecture 5 is flagged), and flip-card quick checks to memorise each part. |
| **Practice** | Quizzes per lecture or mixed: MCQ, true/false, fill-in (scientific term), matching, and scenario / short-answer with model answers. |
| **Exams** | The two real past papers (Mainstream 2024-2025 & Summer 24) with model answers, plus timed mock exams in the real 4-essay + objective format. |
| **Review** | Auto-collected questions you missed, questions you flagged as important, and targeted drills (create test cases from a form, name-the-test, EP/BVA, decision tables). |

## Exam format (from the student notes)

- 4 questions, mostly essay-style using the keywords: **Compare, List, Give example, Figure (draw)**.
- Question types seen on real papers: MCQ, True/False, fill-in / "replace with scientific term", matching, and scenario-based (write test cases / name the test).
- **Lecture 9 is not included.** Focus is lectures 3-8 (a few foundational QA terms from earlier lectures appear in the answer keys for completeness).

## High-yield topics to nail

- Inspection / formal review **steps** and roles (Lec 3)
- What you do in **each test type & test level** (Lec 3)
- **STLC phases + the deliverable of each** (Lec 4)
- **PERT** effort-estimation equation `(O + 4M + P) / 6` (Lec 4)
- Creating **test cases from a form/scenario** (Lec 4 & 5)
- **Test-case design techniques** - especially **EP vs BVA (when to use)**, decision table, state transition, use case (Lec 5 - VERY IMPORTANT)
- What's in a **bug report** but not a **test-case report** (Lec 5)
- **Test procedures** = ordered sequence of test cases (Lec 5)
- Kanban **lead time vs cycle time** (Lec 7)
- **Acceptance criteria vs Definition of Done** (Lec 8)

## Files

```
index.html            app shell
css/styles.css        styling (light/dark)
js/app.js             routing, quiz/exam engines, progress
js/data/lectures.js   study content (overviews, key points, flip cards)
js/data/questions.js  practice question banks
js/data/exams.js      real + mock exams with model answers
```

## Reset progress

Open the Dashboard and use **Reset progress**, or clear your browser's site data for this page.
