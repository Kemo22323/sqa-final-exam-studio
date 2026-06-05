/* ============================================================
   SQA Final Exam Studio - LECTURE STUDY CONTENT (Lec 3-8)
   Extracted & condensed from the course PowerPoints.
   Structure:
   LECTURES = [{ id, num, title, subtitle, important, blurb, sections:[
       { id, title, important, overview:[..bullets..], cards:[{front, back}] }
   ]}]
   ============================================================ */
window.LECTURES = [
  /* ============================ LECTURE 3 ============================ */
  {
    id: "lec3",
    num: 3,
    title: "Why Testing & Static + Dynamic Testing",
    subtitle: "Principles, reviews/inspection, test levels & test types",
    important: false,
    blurb: "Foundations: why we test, the 7 principles, static testing (reviews & inspection), and the test levels / test types with what we do in each.",
    sections: [
      {
        id: "l3-basics",
        title: "Error, Defect, Failure & Why Testing",
        overview: [
          "An <b>Error (mistake)</b> made by a human produces a <b>Defect (bug/fault)</b> in the code, which when executed leads to a <b>Failure</b>.",
          "Error = human action producing an incorrect result → may result in a Defect → can manifest as a Failure.",
          "Defects occur because: humans are imperfect, time pressure, complex code, infrastructure complexity.",
          "Faulty software can cause: loss of money, loss of time, loss of business reputation, injury or death.",
          "Testing objectives: evaluate work products, verify requirements fulfilled, build confidence, prevent & find defects, give stakeholders info for informed decisions, reduce risk, comply with standards/contracts."
        ],
        cards: [
          { front: "Error vs Defect vs Failure", back: "Error = human action that produces an incorrect result. Defect = flaw in component/system that can cause it to fail. Failure = deviation of the component/system from its expected result." },
          { front: "Why do defects occur?", back: "Humans are imperfect, time pressure, complex code, infrastructure complexity." }
        ]
      },
      {
        id: "l3-principles",
        title: "The 7 Testing Principles",
        important: true,
        overview: [
          "<b>1. Testing shows presence of defects</b> - can show defects exist, cannot prove there are none.",
          "<b>2. Exhaustive testing is impossible</b> - test everything is infeasible; use risk & priorities to focus.",
          "<b>3. Defect clustering</b> - a small number of modules contains most defects (focus effort on them).",
          "<b>4. Early testing</b> - start test activities as early as possible in the SDLC to find defects early.",
          "<b>5. Pesticide paradox (defects wear out)</b> - repeating the same tests stops finding new defects; review & revise tests.",
          "<b>6. Testing is context dependent</b> - safety-critical software is tested differently from e-commerce.",
          "<b>7. Absence-of-errors fallacy</b> - a bug-free system is useless if it doesn't meet users' needs/expectations."
        ],
        cards: [
          { front: "Principle: same tests stop finding bugs", back: "Pesticide paradox (defects wear out) - regularly review and revise test cases; write new/different tests." },
          { front: "Principle: bug-free but unusable system", back: "Absence-of-errors fallacy - finding/fixing defects doesn't help if the system doesn't fulfil users' needs." },
          { front: "Principle: focus where bugs cluster", back: "Defect clustering - a small number of modules contains most of the defects." }
        ]
      },
      {
        id: "l3-psych",
        title: "Psychology of Testing",
        overview: [
          "Reporting defects can be seen as criticism of the product/author.",
          "<b>Confirmation bias</b> = human tendency that makes it hard to accept information disagreeing with currently held beliefs.",
          "Communicate defects/failures in a <b>constructive way</b> to reduce tension (static & dynamic testing).",
          "Testers need good interpersonal skills to communicate about defects, results, progress, risks and build positive relationships."
        ],
        cards: [
          { front: "Hard to accept info that disagrees with beliefs", back: "Confirmation bias." }
        ]
      },
      {
        id: "l3-static",
        title: "Static Testing & Reviews",
        important: true,
        overview: [
          "<b>Static testing</b> = manual examination (reviews) or tool-driven evaluation of work products <b>without executing</b> the code.",
          "Finds most <b>maintainability defects</b> (poor modularization, poor reusability, hard-to-modify code) and enables <b>early</b> defect detection.",
          "Reviews range from <b>informal</b> (no defined process, no documented output) to <b>formal</b> (team participation, documented results & procedures).",
          "<b>Static testing types:</b> Peer review, Walkthrough, Technical review, Inspection.",
          "Static review objectives: finding defects, gaining understanding, educating participants, discussing.",
          "Static analysis by tools finds: undefined variables, inconsistent interfaces, unused/improperly declared variables, dead (unreachable) code, standards violations, security vulnerabilities, syntax violations.",
          "<b>Limits of static testing:</b> can check conformance to a spec but not to the customer's real requirements; cannot check non-functional characteristics (performance, usability...)."
        ],
        cards: [
          { front: "The 4 static testing (review) types", back: "Peer review, Walkthrough, Technical review, Inspection." },
          { front: "Does static testing execute the code?", back: "No - it examines work products without executing them." },
          { front: "Two limitations of static testing", back: "(1) Checks conformance to spec, not to the customer's real requirements. (2) Cannot check non-functional characteristics (performance, usability...)." }
        ]
      },
      {
        id: "l3-inspection",
        title: "Inspection & Formal Review (STEPS + Roles)",
        important: true,
        overview: [
          "<b>Inspection = most formal</b> review type. Led by a trained <b>moderator</b>, has pre-meeting preparation, specified entry & exit criteria, defects logged in an issue log, and a formal follow-up.",
          "<b>Formal review / inspection activities (the steps):</b>",
          "1. <b>Planning</b> - define scope, effort & timeframe, roles, entry/exit criteria; check entry criteria.",
          "2. <b>Initiate review (kick-off)</b> - distribute work product & material, explain scope/objectives/process/roles.",
          "3. <b>Individual review (individual preparation)</b> - reviewers note potential defects, recommendations, questions.",
          "4. <b>Issue communication & analysis (review meeting)</b> - communicate & analyze defects, assign ownership/status, evaluate quality, make a decision vs exit criteria.",
          "5. <b>Fixing & reporting</b> - create defect reports, author fixes defects, record updated status.",
          "6. <b>Follow-up</b> - check defects addressed, gather metrics, check exit criteria.",
          "<b>Roles:</b> Manager (decides execution, allocates time), Moderator/Facilitator (leads/plans/runs the review), Author (wrote the document), Reviewers (find & describe defects), Scribe (documents issues during the meeting)."
        ],
        cards: [
          { front: "The 6 formal review / inspection steps (in order)", back: "1) Planning 2) Initiate review (kick-off) 3) Individual review (preparation) 4) Issue communication & analysis (meeting) 5) Fixing & reporting 6) Follow-up." },
          { front: "Who leads/plans/runs the review?", back: "Moderator / Facilitator." },
          { front: "Who documents issues during the meeting?", back: "Scribe." },
          { front: "Most formal review type?", back: "Inspection (trained moderator, prep, entry/exit criteria, issue log, formal follow-up)." }
        ]
      },
      {
        id: "l3-reviewtech",
        title: "Review Techniques",
        overview: [
          "<b>Ad hoc</b> - little/no guidance; read sequentially; depends on reviewer skill.",
          "<b>Checklist-based</b> - systematic; detect issues using a checklist of questions from experience (also look beyond the checklist).",
          "<b>Scenario-based / dry runs</b> - structured guidelines; reviewers perform dry runs based on expected usage.",
          "<b>Perspective-based reading</b> - reviewers take different stakeholder viewpoints (end user, marketing, designer, tester, operations). Empirically the <b>most effective</b> general technique for reviewing requirements & technical work products."
        ],
        cards: [
          { front: "Most effective general review technique", back: "Perspective-based reading." },
          { front: "Review technique: reviewers use a set of questions from experience", back: "Checklist-based review." }
        ]
      },
      {
        id: "l3-levels",
        title: "Test Levels",
        important: true,
        overview: [
          "<b>Component (unit) testing</b> - tests components in isolation; done by developers; defects = incorrect functionality, data flow problems, incorrect code/logic.",
          "<b>Integration testing</b> - tests interfaces & interactions. <b>Component integration</b> (between components, often automated, developers) and <b>System integration</b> (between systems/packages, testers). Defects = wrong sequencing/timing of calls, interface mismatch, communication failures, wrong assumptions about data.",
          "<b>System testing</b> - validates the complete, fully integrated product; end-to-end tasks + non-functional behaviour; production-like environment; independent testers.",
          "<b>Acceptance testing</b> - validation & readiness for deployment; ideally by intended users. Forms: User (UAT), Operational (OAT), Contractual & regulatory, Alpha & beta.",
          "<b>Driver</b> calls the component to be tested; <b>Stub</b> is called by the component to be tested (used when a component isn't finished yet)."
        ],
        cards: [
          { front: "Driver vs Stub", back: "Driver CALLS the component under test. Stub IS CALLED BY the component under test. Use them when a needed component isn't ready." },
          { front: "Who does component testing?", back: "Developers, in their development environment." },
          { front: "Defect found: 'incorrect sequencing or timing of interface calls'", back: "Integration testing." },
          { front: "Defect found: 'fails to work in the production environment'", back: "System testing." }
        ]
      },
      {
        id: "l3-acceptance",
        title: "Acceptance Testing Forms",
        overview: [
          "<b>User Acceptance Testing (UAT)</b> - users build confidence they can meet their needs; users have a different perspective & working environment than developers.",
          "<b>Operational Acceptance Testing (OAT)</b> - by operations/admin staff in a (simulated) production environment: backup/restore, install/uninstall/upgrade, disaster recovery, user management, maintenance.",
          "<b>Contractual</b> acceptance testing - against a contract's acceptance criteria. <b>Regulatory</b> - against government/legal/safety regulations.",
          "<b>Alpha testing</b> - by the production team in a lab at the developer's site. <b>Beta testing</b> - by users in their own environment (after alpha). Both used for COTS software to get user feedback before release."
        ],
        cards: [
          { front: "Acceptance test by admin/operations staff in a production-like env", back: "Operational Acceptance Testing (OAT)." },
          { front: "Alpha vs Beta testing", back: "Alpha = production team tests in a lab at the developer's site. Beta = users test in their own environment after alpha. Both for COTS, to get feedback before market release." }
        ]
      },
      {
        id: "l3-types",
        title: "Test Types (What we do in each)",
        important: true,
        overview: [
          "<b>1. Functional / Dynamic testing</b> - tests functions the system <b>should perform</b> (what it does).",
          "<b>2. Non-functional testing</b> - tests <b>how well</b> the system behaves: performance, load, stress, volume, endurance/soak, usability, reliability, efficiency, maintainability, portability, security, compatibility, recovery, localization...",
          "<b>3. Structural / White-box testing</b> - based on internal structure (code, architecture, workflows, data flows); can be done at ALL levels.",
          "<b>4. Change-related testing</b> - <b>Confirmation (re-testing)</b>: re-run failed tests after a fix to confirm the defect is gone. <b>Regression</b>: re-run tests to ensure changes didn't break previously working code (unintended side effects).",
          "Performance terms: <b>Load</b> = increase load until performance becomes unacceptable; <b>Stress</b> = push beyond design limits to see failure behaviour; <b>Volume</b> = large data amounts; <b>Endurance/Soak</b> = typical load over long duration. <b>Operational profile</b> = test mix reflecting real work.",
          "<b>Debugging</b> is a development activity (find & fix the source of a defect), NOT a testing activity.",
          "<b>Maintenance testing</b> - after deployment; tests changes + unaffected parts that might be affected. Triggers: <b>modification, migration, retirement</b>. Planned releases & unplanned releases (hot fixes)."
        ],
        cards: [
          { front: "Confirmation vs Regression testing", back: "Confirmation (re-test) = re-run the previously failed tests to confirm a fixed defect is gone. Regression = re-run tests to check changes didn't break previously working code. Both at ALL test levels." },
          { front: "Load vs Stress testing", back: "Load = increase load until performance becomes unacceptable. Stress = push beyond design limits to test failure behaviour & reveal defects under full load." },
          { front: "Is debugging a testing activity?", back: "No - debugging is a DEVELOPMENT activity (find & fix the source of the defect)." },
          { front: "3 triggers for maintenance testing", back: "Modification, Migration, Retirement." }
        ]
      }
    ]
  },

  /* ============================ LECTURE 4 ============================ */
  {
    id: "lec4",
    num: 4,
    title: "STLC, Estimation, Test Plan & Test Cases",
    subtitle: "Phases + deliverables, PERT, strategy vs plan, test cases",
    important: false,
    blurb: "The Software Testing Life Cycle and the deliverable of every phase, estimation (PERT), metrics, entry/exit criteria, test strategy vs plan, and writing test scenarios/cases.",
    sections: [
      {
        id: "l4-stlc",
        title: "STLC - Phases & Deliverables",
        important: true,
        overview: [
          "<b>1. Requirement Analysis</b> - analyze SRS for testability, build RTM, pick test types/techniques, automation feasibility. <b>Deliverables: RTM, Automation Feasibility Report.</b>",
          "<b>2. Test Planning</b> - test lead estimates effort/cost, prepares Test Plan ('what to test?'). <b>Deliverables: Test plan/strategy document, Effort estimation document.</b>",
          "<b>3. Test Case Development</b> - create/verify/rework test cases & scripts, create test data. <b>Deliverables: Test cases/scripts, Test data.</b>",
          "<b>4. Environment Setup</b> - decide HW/SW conditions; can run in parallel with test-case dev; run smoke test on build. <b>Deliverables: Environment ready with test data, Smoke test results.</b>",
          "<b>5. Test Execution</b> - execute tests, log defects, map defects to test cases in RTM, retest fixes. <b>Deliverables: Completed RTM with status, updated test cases, Defect reports.</b>",
          "<b>6. Test Cycle Closure</b> - evaluate completion criteria, prepare metrics, capture lessons learned. <b>Deliverables: Test Closure report, Test metrics.</b>"
        ],
        cards: [
          { front: "Deliverable of Requirement Analysis", back: "RTM (Requirement Traceability Matrix) + Automation Feasibility Report." },
          { front: "Deliverable of Test Planning", back: "Test plan/strategy document + Effort estimation document." },
          { front: "Deliverable of Test Case Development", back: "Test cases/scripts + Test data." },
          { front: "Deliverable of Environment Setup", back: "Environment ready with test data + Smoke test results." },
          { front: "Deliverable of Test Execution", back: "Completed RTM with execution status, updated test cases, Defect reports." },
          { front: "Deliverable of Test Cycle Closure", back: "Test Closure report + Test metrics." }
        ]
      },
      {
        id: "l4-estimation",
        title: "Test Estimation (PERT & others)",
        important: true,
        overview: [
          "Estimation approximates how long a task takes. Two common bases: <b>Metrics-based</b> (from past similar projects) and <b>Expert-based</b> (from owners' experience).",
          "<b>PERT (3-point) equation:</b> <code>Estimate = (O + 4M + P) / 6</code> where O = Optimistic, M = Most likely, P = Pessimistic.",
          "Example: O=6, M=10, P=26 → (6 + 4×10 + 26)/6 = 72/6 = <b>12 hours</b>.",
          "<b>WBS</b> - break the project into modules → sub-modules → functionalities → tasks; estimate each task's effort/duration.",
          "<b>Wideband Delphi</b> - WBS given to a team of 3-7 members to re-estimate; final estimate from team agreement (experience-based, group iteration).",
          "<b>Percentage distribution</b> - assign % effort to each SDLC phase (testing ≈ 27%, coding ≈ 26%) based on past data.",
          "<b>Experience-based</b> - use metrics from similar past projects + subject-matter experts."
        ],
        cards: [
          { front: "PERT three-point estimation equation", back: "Estimate = (O + 4M + P) / 6  (O=optimistic, M=most likely, P=pessimistic)." },
          { front: "PERT: O=5, M=7, P=10. Estimate?", back: "(5 + 4×7 + 10)/6 = 43/6 ≈ 7.17 hours." },
          { front: "Estimation done by a team of 3-7 re-estimating until agreement", back: "Wideband Delphi technique." }
        ]
      },
      {
        id: "l4-metrics",
        title: "Test Metrics & Entry/Exit Criteria",
        overview: [
          "Test metrics = 'standards of measurement'; show progress vs schedule/budget, current quality, and effectiveness.",
          "<b>Schedule slippage</b> = (actual end − estimated end) / (planned end − planned start) × 100.",
          "<b>Fixed Defects %</b> = (defects fixed / defects reported) × 100.",
          "<b>% test cases executed</b> = (executed / total written) × 100.",
          "<b>Requirement creep</b> = (requirements added / initial requirements) × 100.",
          "<b>Entry criteria (Definition of Ready)</b> = minimum conditions to <b>start</b> testing (env ready, tools ready, testable code, test data validated).",
          "<b>Exit criteria (Definition of Done)</b> = minimum conditions to <b>stop</b> testing."
        ],
        cards: [
          { front: "Entry vs Exit criteria", back: "Entry (Definition of Ready) = minimum conditions to START testing. Exit (Definition of Done) = minimum conditions to STOP testing." },
          { front: "Fixed Defects % formula", back: "(defects fixed / defects reported) × 100." }
        ]
      },
      {
        id: "l4-strategy",
        title: "Test Strategy vs Test Plan",
        overview: [
          "<b>Test Strategy</b> = high-level approach: scope/overview, approach, tools, standards, deliverables, metrics, RTM, risk & mitigation, reporting.",
          "<b>Test Plan</b> = detailed: identifier, references, test items, features in/out of scope, levels & types, pass/fail & suspension criteria, deliverables, tasks, environment, responsibilities, staffing/training, schedule, risks & contingencies.",
          "A <b>master test plan</b> is developed in the analysis phase; planning is a continuous activity throughout the lifecycle. Plan answers: What, When, How to test and Who tests.",
          "<b>Strategy types:</b> Process/standard-compliant, Directed/consultative, Regression-averse, Reactive (e.g., exploratory), Analytical (e.g., risk-based), Model-based."
        ],
        cards: [
          { front: "Test Strategy vs Test Plan (in one line)", back: "Strategy = high-level approach/principles. Plan = detailed document (what/when/how to test & who), per level/type." },
          { front: "Strategy type: tests designed & run in response to prior results, not pre-planned", back: "Reactive (e.g., exploratory testing)." },
          { front: "Strategy type: reuse existing test ware & automate regression suites", back: "Regression-averse." }
        ]
      },
      {
        id: "l4-cases",
        title: "Test Scenarios & Test Cases",
        important: true,
        overview: [
          "<b>Test Scenario</b> = high-level idea of what to test (like a high-level test case).",
          "<b>Test Case</b> = positive & negative executable steps with pre-conditions, test data, expected result, post-conditions, actual result.",
          "Gmail login example test cases: valid/valid, valid/invalid, invalid/valid, invalid/invalid.",
          "<b>Logical (high-level)</b> test case = describes WHAT is tested, not how. <b>Physical (low-level)</b> = fills in concrete values/settings → HOW it is done.",
          "<b>Positive test case</b> = valid data, appropriate actions work. <b>Negative test case</b> = try to break the software with invalid/unacceptable data or actions."
        ],
        cards: [
          { front: "Logical vs Physical test case", back: "Logical (high-level) = what is tested, not how. Physical (low-level) = concrete input values/settings = how it's done." },
          { front: "Positive vs Negative test case", back: "Positive = valid data, ensure correct actions work. Negative = invalid/unacceptable data/actions to try to 'break' the software." }
        ]
      }
    ]
  },

  /* ============================ LECTURE 5 ============================ */
  {
    id: "lec5",
    num: 5,
    title: "Test Case Design Techniques",
    subtitle: "VERY IMPORTANT - EP, BVA, decision table, state transition, use case, white-box",
    important: true,
    blurb: "The most important lecture. Defect reports (severity vs priority), bug life cycle, RTM, and ALL test-case design techniques: black-box, white-box and experience-based.",
    sections: [
      {
        id: "l5-defect",
        title: "Defect Report: Severity vs Priority",
        important: true,
        overview: [
          "A <b>defect report</b> states the problem clearly so developers can replicate & fix it.",
          "<b>Severity</b> = impact/effect of the bug on the application (Showstopper/Critical/High/Medium/Low).",
          "<b>Priority</b> = impact on the customer's business → how soon/urgent to fix (High/Medium/Low).",
          "Severity & priority can differ: e.g., a misspelled company name on the homepage = <b>High priority, Low severity</b>; a crash in a feature shipping in a few releases = <b>Low priority, High severity</b>.",
          "Defect report may include: identifier, title/summary, date/author, test item & environment, description to reproduce (logs, screenshots), expected & actual results, severity, priority, conclusions/recommendations, global issues, references (the test case that found it)."
        ],
        cards: [
          { front: "Severity vs Priority", back: "Severity = impact on the application/system. Priority = urgency to fix (impact on the business / how soon)." },
          { front: "Spelling mistake in company name on homepage", back: "High Priority & Low Severity." },
          { front: "Crash in a feature shipping after a couple of releases", back: "Low Priority & High Severity." },
          { front: "Submit button broken, users can't log in", back: "High Priority & High Severity." }
        ]
      },
      {
        id: "l5-buglife",
        title: "Bug Life Cycle",
        overview: [
          "Life a bug goes through from discovery to fix.",
          "<b>New</b> → logged for the first time. <b>Assigned</b> → test lead confirms it's genuine and assigns it to developers. <b>Open</b> → developer analyzing/working on the fix.",
          "From Open it may become <b>Duplicate</b>, <b>Deferred</b>, or <b>Not a Bug / Rejected</b>.",
          "<b>Fixed</b> → developer fixed it. <b>Retest</b> → tester re-tests. <b>Closed</b> → verified fixed (or <b>Reopened</b> if it still fails).",
          "<b>Defect Age</b> = time gap between date of detection and date of closure.",
          "<b>Not a bug</b> vs <b>Rejected</b>: 'Not a bug' = behaviour is correct/by design (no defect). 'Rejected' = developer rejects the report (e.g., cannot reproduce, invalid, duplicate)."
        ],
        cards: [
          { front: "Defect Age", back: "Time gap between the date of detection and the date of closure of a bug." },
          { front: "States a developer can move a bug to if it's not appropriate", back: "Duplicate, Deferred, or Not a Bug." }
        ]
      },
      {
        id: "l5-procedure",
        title: "Test Procedure, Schedule, RTM & Closure",
        important: true,
        overview: [
          "<b>Test Procedure</b> = specifies the <b>sequence/order of actions</b> for a test, i.e. one or more test cases. Identifies constraints, dependencies, preconditions and post-execution activities.",
          "<b>Test Execution Schedule</b> = the order in which test suites are run, considering prioritization & dependencies. Highest priority first - but if a high-priority case depends on a lower-priority case, the lower one runs first.",
          "<b>RTM (Requirements Traceability Matrix)</b> = connects requirements to test cases. Answers: which test cases are affected by a change? how much coverage? are any requirements too complex (too many test cases)?",
          "Traceability supports: impact analysis of changes, auditability, IT governance, clearer progress/summary reports.",
          "<b>Test Closure Report</b> = created when testing completes & exit criteria met; summarizes tests, bugs removed, errors found, known issues. Created by test lead, reviewed by stakeholders, approved by client."
        ],
        cards: [
          { front: "What is a test procedure?", back: "A specification of the sequence/order of actions for a test = one or more test cases, with constraints, dependencies, preconditions and post-execution activities." },
          { front: "What does an RTM connect?", back: "Requirements ↔ test cases (for coverage, impact analysis, finding overly complex requirements)." }
        ]
      },
      {
        id: "l5-ep",
        title: "Black-box 1: Equivalence Partitioning (EP)",
        important: true,
        overview: [
          "Divide data into <b>partitions</b> where all members are processed the same way. There are <b>valid</b> (should be accepted) and <b>invalid</b> (should be rejected) partitions.",
          "Each value belongs to <b>one and only one</b> partition.",
          "For <b>100% coverage</b>: cover all partitions using <b>one value from each partition</b>.",
          "Invalid partitions are tested <b>individually</b> (not combined) so failures aren't masked.",
          "Example: value ≥ 1 and ≤ 100 → Invalid(≤0), Valid(1..100), Invalid(≥101) → only 3 test cases (one from each)."
        ],
        cards: [
          { front: "EP: how many test cases for 100% coverage?", back: "One value from EACH partition (valid + invalid)." },
          { front: "Why test invalid partitions individually?", back: "So that failures are not masked by combining multiple invalid values." },
          { front: "Range 1..100 inclusive - EP test cases?", back: "3: one invalid (≤0), one valid (1..100), one invalid (≥101)." }
        ]
      },
      {
        id: "l5-bva",
        title: "Black-box 2: Boundary Value Analysis (BVA)",
        important: true,
        overview: [
          "BVA is an <b>extension of EP</b>. Use it <b>ONLY when</b> the partition is <b>ordered</b> and consists of <b>numeric or sequential data</b>.",
          "Test the <b>boundaries</b> of partitions - both valid boundaries and invalid boundaries.",
          "Field > 10 and < 20 → take 9, 10, 11, 19, 20, 21 (i.e., boundary−1, boundary, boundary+1).",
          "Applies to numeric values and dates. <b>Boolean values are a problem</b> for BVA (not ordered).",
          "<b>EP vs BVA - when to use:</b> EP whenever you can group inputs into equivalence classes. BVA additionally when those classes are ordered numeric/sequential ranges (errors cluster at boundaries)."
        ],
        cards: [
          { front: "When can BVA be used?", back: "ONLY when the partition is ordered AND consists of numeric or sequential data (e.g., numbers, dates). Booleans are a problem." },
          { front: "BVA values for a field 10..20 (exclusive >10 and <20)", back: "9, 10, 11, 19, 20, 21 (boundary−1, boundary, boundary+1)." },
          { front: "EP vs BVA - which to use?", back: "EP = group inputs into classes, one value each. BVA = use on top of EP when classes are ordered numeric/sequential ranges; test the edges." }
        ]
      },
      {
        id: "l5-decision",
        title: "Black-box 3: Decision Table Testing",
        important: true,
        overview: [
          "Useful when different <b>combinations of conditions</b> produce different outcomes; records complex business rules.",
          "Tester identifies <b>conditions</b> (inputs, top rows) and <b>actions</b> (outputs, bottom rows).",
          "Each <b>column = a decision rule</b> = a unique combination of conditions and its resulting actions. Values shown as T/F or discrete values.",
          "<b>Minimum coverage</b> = at least one test case per decision rule (column).",
          "Strength: creates combinations of conditions that might not otherwise be tested."
        ],
        cards: [
          { front: "Decision table: minimum coverage standard", back: "At least one test case per decision rule (column)." },
          { front: "When is decision table testing useful?", back: "When different combinations of conditions lead to different outcomes (complex business rules)." }
        ]
      },
      {
        id: "l5-state",
        title: "Black-box 4 & 5: State Transition & Use Case",
        overview: [
          "<b>State Transition</b> testing views software as <b>states</b>, <b>transitions</b>, the <b>inputs/events</b> that trigger transitions, and resulting <b>actions</b>. A <b>state table</b> shows states vs inputs and highlights invalid transitions (shown as '−').",
          "<b>Use Case</b> testing exercises basic, exceptional and error behaviours between actors and the system. Each use case has <b>preconditions</b> and ends with <b>postconditions</b>.",
          "Use cases are very useful for designing <b>acceptance tests</b> with customer participation; can combine with other techniques."
        ],
        cards: [
          { front: "How are invalid transitions shown in a state table?", back: "As '−' (dash, often in red)." },
          { front: "Technique best for acceptance tests with customer participation", back: "Use case testing." }
        ]
      },
      {
        id: "l5-whitebox",
        title: "White-box: Statement & Decision Coverage",
        important: true,
        overview: [
          "White-box techniques use code structure; statement & decision testing are most common at the <b>component</b> level (usable at all levels).",
          "<b>Statement coverage</b> = executable statements executed / total executable statements × 100. Find shortest paths covering all nodes.",
          "<b>Decision coverage</b> = decision outcomes executed / total decision outcomes × 100. Tests true AND false of every decision (even an IF with no else).",
          "<b>Decision coverage is stronger than statement coverage.</b> 100% decision ⇒ 100% statement, but NOT vice versa.",
          "Statement test cases ≤ decision test cases for a code segment."
        ],
        cards: [
          { front: "Which is stronger: statement or decision coverage?", back: "Decision coverage. 100% decision coverage guarantees 100% statement coverage, but not the reverse." },
          { front: "Statement coverage formula", back: "(executable statements executed / total executable statements) × 100." }
        ]
      },
      {
        id: "l5-experience",
        title: "Experience-based Techniques",
        overview: [
          "Tests derived from the tester's skill, insight and experience; useful to <b>supplement</b> systematic techniques; effectiveness varies with experience.",
          "<b>Error guessing</b> - anticipate defects from experience; structured = list possible defects & design tests to attack them (fault attack).",
          "<b>Exploratory testing</b> - informal tests designed, executed, logged & evaluated <b>dynamically at the same time</b>; guided by a <b>test charter</b> in a time-box (session-based). Best when specs are few/inadequate, under severe time pressure, or to complement formal testing.",
          "<b>Checklist-based testing</b> - design/execute tests to cover conditions in a checklist (functional & non-functional)."
        ],
        cards: [
          { front: "When is exploratory testing most appropriate?", back: "Few/inadequate specifications, severe time pressure, or to augment/complement other formal testing types." },
          { front: "Experience technique: enumerate likely defects and attack them", back: "Error guessing (fault attack)." }
        ]
      }
    ]
  },

  /* ============================ LECTURE 6 ============================ */
  {
    id: "lec6",
    num: 6,
    title: "Configuration & Risk Management, Defects & Tools",
    subtitle: "Risk-based testing, tester role/independence, test tools",
    important: false,
    blurb: "Configuration management, risk management (project vs product risk), the tester role & independence, defect management, and test tools (benefits/risks & approaches).",
    sections: [
      {
        id: "l6-config",
        title: "Configuration Management",
        overview: [
          "Purpose: establish & maintain the <b>INTEGRITY</b> of work products (components, data, documentation) through the whole life cycle.",
          "For the tester: lets you uniquely identify and reproduce the tested item, test documents, tests and test harnesses.",
          "Procedures & tools should be chosen, documented and implemented during <b>test planning</b>."
        ],
        cards: [
          { front: "Purpose of configuration management", back: "Establish & maintain the integrity of work products (components, data, documentation) throughout the life cycle, so tested items can be uniquely identified & reproduced." }
        ]
      },
      {
        id: "l6-risk",
        title: "Risk Management & Risk-based Testing",
        important: true,
        overview: [
          "Risk = chance of an event/threat occurring with undesirable consequences. <b>Risk level = Likelihood × Impact</b>.",
          "Activities: <b>Risk analysis</b> (identification + assessment) and <b>Risk control</b> (mitigation + monitoring).",
          "<b>Risk-based testing</b> = select, prioritize & manage test activities based on risk; decide where/when to start & what needs more attention.",
          "<b>Risk identification</b> - brainstorming, workshops, interviews, cause-effect diagrams. <b>Risk assessment</b> - categorize, determine likelihood/impact/level, prioritize. Quantitative (level = likelihood × impact) or qualitative (risk matrix).",
          "<b>Risk control</b> = mitigation (act to reduce risk) + monitoring (ensure mitigation works)."
        ],
        cards: [
          { front: "Risk level is determined by...", back: "Likelihood (probability) of the event × Impact (harm) it causes." },
          { front: "Two main risk management activities", back: "Risk analysis (identification + assessment) and Risk control (mitigation + monitoring)." }
        ]
      },
      {
        id: "l6-risktypes",
        title: "Project Risks vs Product Risks",
        important: true,
        overview: [
          "<b>Project risks</b> = threaten the project's ability to meet objectives (managed by the test manager). Categories: <b>Organizational/people</b> (delays, bad estimates, staff shortage, conflicts, poor attitude toward testing), <b>Technical</b> (requirements creep, env not ready, poor tool support, low quality of design/code/data), <b>Supplier</b> (third-party failure, contractual issues, bankruptcy).",
          "<b>Product risks</b> = the work product may fail to satisfy users' legitimate needs: wrong functionality vs spec or stakeholder needs, architecture not supporting a non-functional requirement, wrong computation, inadequate response time, poor UX.",
          "Product risk analysis = identification + assessment; control = mitigation + monitoring."
        ],
        cards: [
          { front: "'Test environment not ready on time' - which risk type?", back: "Project risk (technical issue)." },
          { front: "'Contractual issues / supplier bankruptcy' - which risk type?", back: "Project risk (supplier issue)." },
          { front: "'Software does not perform intended functions per spec' - which risk type?", back: "Product risk." }
        ]
      },
      {
        id: "l6-tester",
        title: "Tester Role & Independence",
        overview: [
          "Who tests at each level: <b>Component & component integration</b> → developers. <b>System & system integration</b> → independent test team. <b>Operational acceptance</b> → operations/admin staff. <b>User acceptance</b> → business analysts, subject-matter experts, users.",
          "<b>Benefits of independent testers:</b> unbiased; see different defects; verify assumptions made during specification/implementation.",
          "<b>Drawbacks:</b> isolation from the dev team; developers may lose a sense of responsibility for quality; testers may be seen as a bottleneck or blamed for delays."
        ],
        cards: [
          { front: "Who usually does operational acceptance testing?", back: "Operations / system administration staff." },
          { front: "One benefit & one drawback of independent testers", back: "Benefit: unbiased, see different defects. Drawback: isolation / developers lose responsibility for quality / seen as a bottleneck." }
        ]
      },
      {
        id: "l6-defectmgmt",
        title: "Defect Management",
        overview: [
          "Discrepancies between actual & expected outcomes are logged as <b>incidents</b>; an incident is investigated and may turn out to be a <b>defect</b>.",
          "Defects are tracked from discovery & classification to correction & confirmation.",
          "Establish a defect management process & classification rules agreed with designers, developers, testers, product owners.",
          "Defects may be raised during development, review, testing or use."
        ],
        cards: [
          { front: "Incident vs Defect", back: "An incident is a logged discrepancy between actual & expected results; after investigation it MAY turn out to be a defect." }
        ]
      },
      {
        id: "l6-tools",
        title: "Test Tools (benefits, risks, approaches)",
        important: true,
        overview: [
          "Uses: automate repetitive tasks (regression), do things impossible manually (large-scale performance), increase reliability, improve consistency & defect reproducibility.",
          "<b>Benefits:</b> less repetitive manual work, greater consistency/repeatability, more objective assessment (coverage), easier access to testing info (stats/graphs).",
          "<b>Risks:</b> unrealistic expectations, underestimated time/cost/effort to introduce & maintain, over-reliance on the tool, neglected version control, poor vendor support, unsupported new platform.",
          "<b>Execution tool approaches:</b> <b>Data-driven</b> (separate data from the test script; same script, many inputs), <b>Keyword-driven</b> (actions described by keywords in an external file), <b>Model-Based Testing (MBT)</b> (generate tests from a model, e.g., UML).",
          "<b>Tool selection</b> then a <b>proof-of-concept</b>, then introduce via a <b>pilot project</b> (learn strengths/weaknesses, fit with processes, standard usage, assess benefits/cost, decide metrics)."
        ],
        cards: [
          { front: "Data-driven vs Keyword-driven testing", back: "Data-driven = separate the data set from the test script (same script, many inputs). Keyword-driven = actions described by keywords (openbrowser, click...) in an external file processed by a generic script." },
          { front: "Why start tool introduction with a pilot project?", back: "Learn the tool's strengths/weaknesses, see how it fits existing processes, define standard usage, assess benefits vs cost, and decide which metrics to collect." },
          { front: "MBT tools", back: "Model-Based Testing - generate test cases from a model of the system (e.g., UML/activity diagram)." }
        ]
      }
    ]
  },

  /* ============================ LECTURE 7 ============================ */
  {
    id: "lec7",
    num: 7,
    title: "Agile Fundamentals (Scrum, XP, Kanban)",
    subtitle: "Whole-team, user stories, CI, TDD",
    important: false,
    blurb: "Agile testing fundamentals: whole-team approach, early feedback, Scrum/XP/Kanban, user stories (INVEST & 3Cs), retrospectives and continuous integration.",
    sections: [
      {
        id: "l7-fundamentals",
        title: "Agile Fundamentals & Whole-Team",
        overview: [
          "Testers on Agile projects work differently; they're an integral part of a <b>whole-team approach</b> with developers and business reps.",
          "<b>Whole-team:</b> small team (3-9), ideally co-located, daily stand-ups; the <b>whole team is responsible for quality</b>.",
          "<b>Early & frequent feedback:</b> short iterations give continuous feedback - avoids requirements misunderstandings, clarifies features early, finds quality problems early, shows team productivity."
        ],
        cards: [
          { front: "Who is responsible for quality in Agile?", back: "The whole team." },
          { front: "Typical Agile team size", back: "Small - 3 to 9 members." }
        ]
      },
      {
        id: "l7-scrum",
        title: "Scrum",
        overview: [
          "<b>Sprint</b> duration = 2-4 weeks; deliverable = a <b>potentially shippable product increment</b>.",
          "<b>Velocity</b> = amount of backlog items the team finishes in one sprint (measures team performance).",
          "<b>Story points</b> = the unit of effort to complete a user story."
        ],
        cards: [
          { front: "Scrum: velocity", back: "The amount of backlog items a team can finish during one sprint." },
          { front: "Scrum: unit of effort for a user story", back: "Story points." }
        ]
      },
      {
        id: "l7-xp",
        title: "Extreme Programming (XP)",
        overview: [
          "<b>Planning game</b>: release planning + iteration planning; each has exploration, commitment, steering.",
          "<b>Release planning</b> = high-level, looks ahead to the release; defines/re-defines the product backlog; basis for the test approach. <b>Iteration planning</b> = looks at a single iteration's backlog; select, elaborate, risk-analyze & estimate user stories.",
          "<b>Simple design & refactoring</b>; a <b>Spike</b> = a small test using the simplest program to explore a solution.",
          "<b>MVP</b> (Minimum Viable Product) released frequently; <b>System metaphor</b> = shared naming convention; <b>Pair programming</b> (pilot writes code, navigator reviews; swap roles); <b>Collective code ownership</b>; <b>Slack time</b> = buffer to handle uncertainty / pay down technical debt.",
          "Testers add value in planning: detailed risk analysis, testability, acceptance tests, breaking stories into testing tasks, estimating test effort, identifying functional/non-functional aspects, supporting automation."
        ],
        cards: [
          { front: "XP pair programming roles", back: "Pilot = writes clean code, compiles & runs. Navigator = reviews for improvement/refactoring & big picture. They swap roles periodically." },
          { front: "What is a Spike in XP?", back: "A small test using the simplest possible program to explore potential solutions / validate a hypothesis & estimate." },
          { front: "Release vs Iteration planning", back: "Release planning = high-level, ahead to the release, defines product backlog. Iteration planning = single iteration's backlog: select/elaborate/risk/estimate stories." }
        ]
      },
      {
        id: "l7-kanban",
        title: "Kanban",
        important: true,
        overview: [
          "Goal: <b>visualize</b> and <b>optimize</b> the flow of work in a value-added chain. Good when work arrives unpredictably / deploy as soon as ready.",
          "<b>Kanban board</b> = columns (stations) with tickets moving left → right.",
          "<b>WIP limit</b> = strictly limit parallel active tasks (max tickets per station/board); pull a ticket when there's free capacity.",
          "<b>Lead time</b> = time between a request being made and the task being released (total wait for the customer) - used to evaluate customer satisfaction.",
          "<b>Cycle time</b> = actual work-in-progress time (how long a task stays in process stages) - measures team performance; low = efficient, high = bottlenecks."
        ],
        cards: [
          { front: "Kanban: Lead time vs Cycle time", back: "Lead time = request made → task released (total customer wait; gauges satisfaction). Cycle time = actual work-in-progress time (gauges team performance; low = efficient)." },
          { front: "Kanban WIP limit", back: "A strict limit on the number of parallel active tasks (max tickets per station/board)." }
        ]
      },
      {
        id: "l7-stories",
        title: "User Stories (INVEST & 3Cs)",
        important: true,
        overview: [
          "User stories = the Agile form of requirements; describe behaviour for a single coherent feature small enough for one iteration. Big ones = <b>epics</b>.",
          "Created collaboratively (developers, testers, business) via frequent informal reviews; must cover functional AND non-functional, each with acceptance criteria.",
          "<b>INVEST</b> = Independent, Negotiable, Valuable, Estimable, Small, Testable.",
          "<b>3Cs</b> = <b>Card</b> (the media describing the story + acceptance criteria), <b>Conversation</b> (how the software will be used, documented or verbal), <b>Confirmation</b> (the acceptance criteria used to confirm the story is done; positive & negative tests)."
        ],
        cards: [
          { front: "INVEST stands for...", back: "Independent, Negotiable, Valuable, Estimable, Small, Testable." },
          { front: "The 3Cs of a user story", back: "Card (media + acceptance criteria), Conversation (how it'll be used), Confirmation (acceptance criteria confirm it's done)." },
          { front: "Large collection of related stories", back: "An epic." }
        ]
      },
      {
        id: "l7-ci",
        title: "Retrospectives & Continuous Integration",
        overview: [
          "<b>Retrospective</b> = meeting at the end of each iteration: what went well, what to improve, how to keep successes. Topics: process, people, organization, relationships, tools.",
          "<b>Continuous Integration (CI)</b> = merge & integrate all changes regularly (at least daily); config management, compile, build, deploy & test in one automated repeatable process → defects detected faster.",
          "CI automated activities: static code analysis, compile, unit test (+coverage), deploy to test env, integration test, report (dashboard).",
          "CI challenges: tools to introduce/maintain, define the process, automation needs resources, thorough coverage essential, teams sometimes over-rely on unit tests."
        ],
        cards: [
          { front: "When is a retrospective held?", back: "At the end of each iteration." },
          { front: "CI automated activities (order)", back: "Static analysis → Compile → Unit test (coverage) → Deploy → Integration test → Report (dashboard)." }
        ]
      }
    ]
  },

  /* ============================ LECTURE 8 ============================ */
  {
    id: "lec8",
    num: 8,
    title: "Agile Testing Methods & Tools",
    subtitle: "TDD/BDD/ATDD, test pyramid, DoD vs acceptance criteria",
    important: false,
    blurb: "Agile test activities in an iteration, managing regression risk, TDD/BDD/ATDD, the test automation pyramid, Definition of Done per level, and DoD vs acceptance criteria.",
    sections: [
      {
        id: "l8-principles",
        title: "Agile Principles & Iteration Test Activities",
        overview: [
          "<b>Stabilization iterations</b> resolve remaining defects / technical debt periodically. <b>'Fix bugs first'</b> = address previous iteration's defects at the start of the next.",
          "Heavy test automation at all levels → more manual testing is experience-based. Developers focus on <b>unit tests</b>; testers focus on automated <b>integration, system & system-integration</b> tests.",
          "<b>Test activities in an iteration (per user story):</b> Unit testing (developer) → Feature acceptance testing = Feature <b>verification</b> (often automated, vs acceptance criteria) + Feature <b>validation</b> (manual, fit for use / business feedback); plus parallel regression testing, and possibly a system test level."
        ],
        cards: [
          { front: "'Fix bugs first'", back: "Address defects remaining from the previous iteration at the beginning of the next iteration." },
          { front: "Feature verification vs validation testing", back: "Verification = automated, tests against the user story's acceptance criteria. Validation = manual, is the feature fit for use (real business feedback)." }
        ]
      },
      {
        id: "l8-regression",
        title: "Managing Regression Risk & Documentation",
        overview: [
          "Regression risk is high in Agile due to extensive <b>code churn</b>; invest in <b>test automation at all levels</b> early to maintain velocity.",
          "Keep all test assets up to date in a <b>configuration management tool</b> (version control). Review old test cases each iteration: select regression candidates, retire irrelevant ones, consider automation.",
          "<b>Automated acceptance tests</b> run at least daily against a full build (not on every check-in - too slow); give feedback on regression since the last build.",
          "Agile docs: avoid vast documentation; focus on working software + automated tests. Reduce only documentation that doesn't deliver customer value; decide needed docs during <b>release planning</b>.",
          "Track progress with <b>burndown charts</b> (work left vs time) and <b>Agile task boards</b> (story/task cards move to 'Done')."
        ],
        cards: [
          { front: "Why is regression risk high in Agile?", back: "Extensive code churn across iterations. Mitigate with test automation at all levels + keeping test assets in version control." },
          { front: "Burndown chart shows...", back: "The amount of work left to be done against the time allocated to the release/iteration." }
        ]
      },
      {
        id: "l8-tdd",
        title: "TDD, BDD & ATDD",
        important: true,
        overview: [
          "<b>TDD (Test-Driven Development)</b> - write the test <b>before</b> the code (mainly unit level). Cycle: add a test → run (it fails) → write code until it passes → refactor → repeat.",
          "TDD benefits: code coverage (every segment has a test), incremental regression suite, simplified debugging, tests act as documentation. Problems: programmers may take short cuts / write incomplete tests; some tests hard to write incrementally.",
          "<b>BDD (Behaviour-Driven Development)</b> - concerned with how a feature <b>behaves</b> ('is the thing behaving as expected?'); primarily acceptance tests.",
          "<b>ATDD (Acceptance Test-Driven Development)</b> - define the requirements/acceptance tests from the <b>user story before development</b>; success = meeting client needs; focuses on the application as a whole.",
          "Suitability: TDD for parts without end users (APIs/servers); BDD for e-commerce; ATDD for app development. They can be combined."
        ],
        cards: [
          { front: "TDD cycle", back: "Add a failing test → run (fails, no code) → write code until it passes → refactor → repeat for next piece." },
          { front: "BDD vs ATDD", back: "BDD = focuses on how a feature behaves ('behaving as expected?'). ATDD = defines requirements/acceptance tests from the user story before development; success = meeting client needs." },
          { front: "Which is concerned mainly with unit testing: TDD/BDD/ATDD?", back: "TDD." }
        ]
      },
      {
        id: "l8-pyramid",
        title: "Test Automation Pyramid & API Tests",
        overview: [
          "The pyramid shows tests of different <b>granularity</b>: many low-level tests at the bottom, fewer high-level tests at the top.",
          "Bottom (<b>unit & integration</b>) → automated with <b>API-based tools</b>. Top (<b>system & acceptance</b>, end-to-end) → automated with <b>GUI-based tools</b>; slower, so only a few are needed.",
          "Automating <b>API tests</b> checks data flow & integration points, is faster than driving the UI, and helps run non-functional tests (e.g., Postman, SoapUI)."
        ],
        cards: [
          { front: "Test pyramid: which tools at the bottom vs top?", back: "Bottom (unit/integration) = API-based tools; many tests. Top (system/acceptance, end-to-end) = GUI-based tools; few tests." }
        ]
      },
      {
        id: "l8-dod",
        title: "Definition of Done vs Acceptance Criteria",
        important: true,
        overview: [
          "Each test level has its own <b>Definition of Done (DoD)</b>:",
          "<b>Unit:</b> 100% decision coverage where possible, static analysis done, no major defects, no unacceptable technical debt, all code/tests reviewed, all unit tests automated.",
          "<b>Integration:</b> all functional requirements tested (positive & negative), all interfaces between units tested, no major defects, all defects reported, regression tests automated.",
          "<b>System:</b> end-to-end tests of stories/features, all personas covered, key quality characteristics covered, production-like env, regression automated, no major defects.",
          "<b>DoD vs Acceptance Criteria:</b> DoD is a <b>universal checklist</b> every user story must meet (consistent quality across the project). Acceptance criteria are <b>specific to each user story</b> (test scenarios confirming that feature works).",
          "<b>Defect intensity</b> = defects per day/transaction. <b>Defect density</b> = defects ÷ (user stories / effort / quality attributes), e.g., 5 defects ÷ 1000 LOC = 0.005."
        ],
        cards: [
          { front: "Definition of Done vs Acceptance Criteria", back: "DoD = universal checklist applying to EVERY user story (consistent quality). Acceptance criteria = specific to EACH user story (confirm that feature works)." },
          { front: "Defect density formula (example)", back: "Defects ÷ size (e.g., LOC or user stories). 5 defects ÷ 1000 LOC = 0.005." },
          { front: "Defect intensity vs density", back: "Intensity = defects per day/transaction. Density = defects compared to number of user stories/effort/quality attributes." }
        ]
      },
      {
        id: "l8-skills",
        title: "Agile Tester Skills & Sprint Zero",
        overview: [
          "Agile tester: competent in automation/TDD/ATDD/white-box/black-box/experience-based testing; positive & solution-oriented; critical/skeptical thinking; actively gathers info; collaborates/pairs; responds to change quickly; plans own work.",
          "<b>Sprint Zero</b> = the first iteration with preparation activities: identify scope (product backlog), initial architecture & prototypes, plan/acquire/install tools, create initial test strategy, initial quality risk analysis, define test metrics, specify the Definition of Done, create the task board, decide when to stop testing.",
          "Acceptance criteria topics (to be testable): functional behaviour, quality characteristics, scenarios (use cases), business rules, external interfaces, constraints, data definitions."
        ],
        cards: [
          { front: "What is Sprint Zero?", back: "The first iteration of an Agile project where preparation activities happen (scope, architecture, tools, initial test strategy & risk analysis, metrics, DoD, task board)." }
        ]
      }
    ]
  }
];
