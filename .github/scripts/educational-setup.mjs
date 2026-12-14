#!/usr/bin/env node
/**
 * Educational PM setup for Flover labs 1–5.
 * Creates milestones, demo issues (≥10), WBS hierarchy (≥25 with sub-issues).
 * Marks educational statuses explicitly with [EDU] in bodies.
 * Runs with Actions GITHUB_TOKEN (issues:write).
 */
const token = process.env.GITHUB_TOKEN;
const repoFull = process.env.GITHUB_REPOSITORY;
if (!token || !repoFull) {
  console.error("GITHUB_TOKEN and GITHUB_REPOSITORY are required");
  process.exit(1);
}
const [owner, repo] = repoFull.split("/");
const api = "https://api.github.com";
const gql = "https://api.github.com/graphql";

async function gh(path, { method = "GET", body } = {}) {
  const res = await fetch(`${api}${path}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "flover-educational-setup",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const err = new Error(`${method} ${path} -> ${res.status}: ${text.slice(0, 400)}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

async function graphql(query, variables = {}) {
  const res = await fetch(gql, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "flover-educational-setup",
    },
    body: JSON.stringify({ query, variables }),
  });
  const data = await res.json();
  if (data.errors?.length) {
    throw new Error(`GraphQL: ${JSON.stringify(data.errors)}`);
  }
  return data.data;
}

const LABELS = [
  { name: "management", color: "0E8A16", description: "Project management work" },
  { name: "analysis", color: "1D76DB", description: "Domain analysis and research" },
  { name: "architecture", color: "5319E7", description: "Architecture and design decisions" },
  { name: "development", color: "FBCA04", description: "Implementation tasks" },
  { name: "testing", color: "B60205", description: "QA and verification" },
  { name: "risk", color: "D93F0B", description: "Risks and blockers" },
  { name: "rework", color: "C2E0C6", description: "Rework and improvements" },
  { name: "edu-demo", color: "BFDADC", description: "[EDU] Educational demo item" },
  { name: "wbs", color: "D4C5F9", description: "[EDU] WBS work package" },
  { name: "requirement", color: "0075CA", description: "[EDU] Requirement / user story" },
];

const MILESTONES = [
  {
    title: "Инициация",
    description: "[EDU] Initiation: charter, stakeholders, team, RACI.",
    due_on: "2026-02-10T00:00:00Z",
  },
  {
    title: "Анализ требований",
    description: "[EDU] Requirements analysis, interview, MoSCoW, MVP.",
    due_on: "2026-02-24T00:00:00Z",
  },
  {
    title: "Проектирование",
    description: "[EDU] Design: information architecture, UI structure, WBS packages.",
    due_on: "2026-03-10T00:00:00Z",
  },
  {
    title: "Разработка MVP",
    description: "[EDU] Build catalog, product page, cart, checkout.",
    due_on: "2026-03-31T00:00:00Z",
  },
  {
    title: "Тестирование",
    description: "[EDU] Independent checks against acceptance criteria.",
    due_on: "2026-04-14T00:00:00Z",
  },
  {
    title: "Внедрение и приёмка",
    description: "[EDU] Deploy demo, acceptance by human manager.",
    due_on: "2026-04-28T00:00:00Z",
  },
];

function eduBody(parts) {
  return [
    "> **[EDU]** Учебный демонстрационный объект курса «Управление проектами».",
    "> Статус и комментарии ниже — учебные; не путать с продакшен-трекингом.",
    "",
    ...parts,
  ].join("\n");
}

/** Demo board issues (≥10) with varied educational board states in body */
const DEMO_ISSUES = [
  {
    key: "demo-backlog-1",
    title: "[EDU][Backlog] Collect competitor flower-shop notes",
    labels: ["analysis", "edu-demo"],
    milestone: "Анализ требований",
    body: eduBody([
      "## Goal",
      "Compare 3 analogue shops for catalog UX.",
      "",
      "## Acceptance Criteria",
      "- [ ] Notes linked from `docs/interview.md`",
      "- [ ] 3 competitors listed",
      "",
      "## Board status (educational)",
      "`Backlog` — not started.",
      "",
      "## AI Role",
      "Analyst",
      "",
      "## Priority",
      "Low",
    ]),
  },
  {
    key: "demo-todo-1",
    title: "[EDU][Todo] Draft SMART goal for Flover MVP",
    labels: ["management", "edu-demo"],
    milestone: "Инициация",
    body: eduBody([
      "## Goal",
      "Finalize SMART goal in charter.",
      "",
      "## Acceptance Criteria",
      "- [ ] SMART table in `docs/project-charter.md`",
      "- [ ] Human manager approved wording",
      "",
      "## Board status (educational)",
      "`Todo` — ready to pull.",
      "",
      "## AI Role",
      "Analyst",
      "",
      "## Priority",
      "High",
    ]),
  },
  {
    key: "demo-todo-2",
    title: "[EDU][Todo] Prepare RACI for ≥10 activities",
    labels: ["management", "edu-demo"],
    milestone: "Инициация",
    body: eduBody([
      "## Goal",
      "Complete RACI matrix.",
      "",
      "## Acceptance Criteria",
      "- [ ] ≥10 rows in `docs/raci.md`",
      "- [ ] Exactly one A per row",
      "",
      "## Board status (educational)",
      "`Todo`",
      "",
      "## AI Role",
      "Analyst",
      "",
      "## Priority",
      "Medium",
    ]),
  },
  {
    key: "demo-progress-1",
    title: "[EDU][In progress] Expand FR/NFR registry to ≥15/≥5",
    labels: ["analysis", "requirement", "edu-demo"],
    milestone: "Анализ требований",
    body: eduBody([
      "## Goal",
      "Bring requirements to lab thresholds.",
      "",
      "## Acceptance Criteria",
      "- [ ] FR-001… ≥15 in `docs/requirements.md`",
      "- [ ] NFR-001… ≥5",
      "- [ ] MoSCoW marked",
      "",
      "## Board status (educational)",
      "`In progress` — AI Analyst drafting; human review pending.",
      "",
      "## AI Role",
      "Analyst",
      "",
      "## Priority",
      "High",
    ]),
  },
  {
    key: "demo-progress-2",
    title: "[EDU][In progress] Implement cart quantity controls",
    labels: ["development", "edu-demo"],
    milestone: "Разработка MVP",
    body: eduBody([
      "## Goal",
      "Quantity +/- and remove in cart.",
      "",
      "## Acceptance Criteria",
      "- [ ] Matches US-04",
      "- [ ] Persists in localStorage",
      "",
      "## Board status (educational)",
      "`In progress`",
      "",
      "## AI Role",
      "Developer",
      "",
      "## Priority",
      "High",
    ]),
  },
  {
    key: "demo-review-1",
    title: "[EDU][Review] Human review of project charter",
    labels: ["management", "edu-demo"],
    milestone: "Инициация",
    body: eduBody([
      "## Goal",
      "Manager accepts charter — not independent QA.",
      "",
      "## Acceptance Criteria",
      "- [ ] Charter reviewed by human",
      "- [ ] Comment `[EDU] Accepted by manager` recorded",
      "",
      "## Board status (educational)",
      "`Review` — awaiting human manager.",
      "",
      "## AI Role",
      "Reviewer",
      "",
      "## Priority",
      "High",
      "",
      "## Note",
      "Учебная проверка руководителем ≠ независимое тестирование.",
    ]),
  },
  {
    key: "demo-review-2",
    title: "[EDU][Review] Requirements review checklist",
    labels: ["analysis", "testing", "edu-demo"],
    milestone: "Анализ требований",
    body: eduBody([
      "## Goal",
      "Fill `docs/requirements-review.md`.",
      "",
      "## Acceptance Criteria",
      "- [ ] Gaps listed",
      "- [ ] Hypotheses marked",
      "",
      "## Board status (educational)",
      "`Review`",
      "",
      "## AI Role",
      "Tester",
      "",
      "## Priority",
      "Medium",
    ]),
  },
  {
    key: "demo-done-1",
    title: "[EDU][Done] Choose static stack without backend",
    labels: ["architecture", "edu-demo"],
    milestone: "Проектирование",
    close: true,
    body: eduBody([
      "## Goal",
      "ADR for static HTML/CSS/JS.",
      "",
      "## Acceptance Criteria",
      "- [x] ADR in `docs/decisions.md`",
      "- [x] Out of scope: payment/auth",
      "",
      "## Board status (educational)",
      "`Done` — accepted by human manager after review.",
      "",
      "## AI Role",
      "Architect",
      "",
      "## Priority",
      "High",
      "",
      "## [EDU] Completion comment",
      "Закрыто как учебный пример Done после проверки руководителем.",
    ]),
  },
  {
    key: "demo-done-2",
    title: "[EDU][Done] Publish Russian README passport",
    labels: ["management", "edu-demo"],
    milestone: "Инициация",
    close: true,
    body: eduBody([
      "## Goal",
      "README passport for labs.",
      "",
      "## Acceptance Criteria",
      "- [x] Goal, stack, run instructions present",
      "",
      "## Board status (educational)",
      "`Done`",
      "",
      "## AI Role",
      "Analyst",
      "",
      "## Priority",
      "Medium",
    ]),
  },
  {
    key: "demo-done-3",
    title: "[EDU][Done] Seed product catalog (≥8 items)",
    labels: ["development", "edu-demo"],
    milestone: "Разработка MVP",
    close: true,
    body: eduBody([
      "## Goal",
      "10 flower products in `js/data.js`.",
      "",
      "## Acceptance Criteria",
      "- [x] ≥8 items with RU descriptions",
      "",
      "## Board status (educational)",
      "`Done`",
      "",
      "## AI Role",
      "Developer",
      "",
      "## Priority",
      "High",
    ]),
  },
  {
    key: "demo-risk-1",
    title: "[EDU][Backlog] Risk: Project API scope missing for bot",
    labels: ["risk", "edu-demo", "management"],
    milestone: "Инициация",
    body: eduBody([
      "## Goal",
      "Track blocker: create Project under human account.",
      "",
      "## Acceptance Criteria",
      "- [ ] Project «Flover — Project Management» exists",
      "- [ ] Linked to repo",
      "",
      "## Board status (educational)",
      "`Backlog` / risk",
      "",
      "## AI Role",
      "DevOps",
      "",
      "## Priority",
      "High",
    ]),
  },
  {
    key: "demo-req-us01",
    title: "[EDU][Requirement] US-01 Catalog browsing (Must)",
    labels: ["requirement", "analysis", "edu-demo"],
    milestone: "Анализ требований",
    body: eduBody([
      "## User Story",
      "As a buyer I want to see bouquets with prices so I can choose.",
      "",
      "## MoSCoW",
      "Must",
      "",
      "## Links",
      "- `docs/user-stories.md` US-01",
      "- FR-001, FR-002",
      "",
      "## Board status (educational)",
      "`Todo`",
      "",
      "## AI Role",
      "Analyst",
    ]),
  },
];

/**
 * WBS tree ≥3 levels, ≥25 elements.
 * Structure: root → level-2 packages → leaf packages.
 */
const WBS_TREE = {
  code: "1.0",
  title: "[EDU][WBS 1.0] Flover flower e-commerce MVP",
  labels: ["wbs", "management", "edu-demo"],
  milestone: "Инициация",
  bodyExtra: [
    "## Result",
    "Complete educational MVP + PM artifacts.",
    "## Role",
    "Human manager (Accountable)",
    "## Effort (min)",
    "2400",
  ],
  children: [
    {
      code: "1.1",
      title: "[EDU][WBS 1.1] Project initiation package",
      labels: ["wbs", "management", "edu-demo"],
      milestone: "Инициация",
      bodyExtra: ["## Result", "Charter, stakeholders, team, RACI, scope, decisions."],
      children: [
        {
          code: "1.1.1",
          title: "[EDU][WBS 1.1.1] Project charter document",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Инициация",
          leaf: {
            result: "docs/project-charter.md",
            criteria: "SMART goal + success criteria filled",
            role: "Analyst",
            effort: 90,
            deps: "—",
            reqs: "Business goal",
          },
        },
        {
          code: "1.1.2",
          title: "[EDU][WBS 1.1.2] Stakeholders map",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Инициация",
          leaf: {
            result: "docs/stakeholders.md",
            criteria: "All roles incl. virtual AI listed",
            role: "Analyst",
            effort: 60,
            deps: "1.1.1",
            reqs: "—",
          },
        },
        {
          code: "1.1.3",
          title: "[EDU][WBS 1.1.3] Virtual AI team description",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Инициация",
          leaf: {
            result: "docs/team.md",
            criteria: "No fake GitHub accounts for AI",
            role: "Analyst",
            effort: 45,
            deps: "1.1.2",
            reqs: "—",
          },
        },
        {
          code: "1.1.4",
          title: "[EDU][WBS 1.1.4] RACI matrix ≥10 activities",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Инициация",
          leaf: {
            result: "docs/raci.md",
            criteria: "≥10 rows, one A each",
            role: "Analyst",
            effort: 60,
            deps: "1.1.3",
            reqs: "—",
          },
        },
        {
          code: "1.1.5",
          title: "[EDU][WBS 1.1.5] Scope baseline",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Инициация",
          leaf: {
            result: "docs/project-scope.md",
            criteria: "In/Out + SMART",
            role: "Analyst",
            effort: 45,
            deps: "1.1.1",
            reqs: "—",
          },
        },
        {
          code: "1.1.6",
          title: "[EDU][WBS 1.1.6] Decision log seed",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Инициация",
          leaf: {
            result: "docs/decisions.md",
            criteria: "≥3 ADR entries",
            role: "Architect",
            effort: 40,
            deps: "1.1.5",
            reqs: "—",
          },
        },
      ],
    },
    {
      code: "1.2",
      title: "[EDU][WBS 1.2] Requirements analysis package",
      labels: ["wbs", "analysis", "edu-demo"],
      milestone: "Анализ требований",
      bodyExtra: ["## Result", "Interview, FR/NFR, stories, review, TS, MVP."],
      children: [
        {
          code: "1.2.1",
          title: "[EDU][WBS 1.2.1] Stakeholder interview protocol",
          labels: ["wbs", "analysis", "edu-demo"],
          milestone: "Анализ требований",
          leaf: {
            result: "docs/interview.md",
            criteria: "≥10 questions + answers (hypotheses marked)",
            role: "Analyst",
            effort: 90,
            deps: "1.1.2",
            reqs: "—",
          },
        },
        {
          code: "1.2.2",
          title: "[EDU][WBS 1.2.2] Requirements registry FR/NFR",
          labels: ["wbs", "analysis", "requirement", "edu-demo"],
          milestone: "Анализ требований",
          leaf: {
            result: "docs/requirements.md",
            criteria: "≥15 FR + ≥5 NFR with MoSCoW",
            role: "Analyst",
            effort: 120,
            deps: "1.2.1",
            reqs: "FR-001+",
          },
        },
        {
          code: "1.2.3",
          title: "[EDU][WBS 1.2.3] User stories ≥8 with AC",
          labels: ["wbs", "analysis", "requirement", "edu-demo"],
          milestone: "Анализ требований",
          leaf: {
            result: "docs/user-stories.md",
            criteria: "≥8 stories, ≥3 AC each",
            role: "Analyst",
            effort: 100,
            deps: "1.2.2",
            reqs: "US-01+",
          },
        },
        {
          code: "1.2.4",
          title: "[EDU][WBS 1.2.4] Requirements review record",
          labels: ["wbs", "testing", "edu-demo"],
          milestone: "Анализ требований",
          leaf: {
            result: "docs/requirements-review.md",
            criteria: "Gaps/hypotheses listed; not claimed as independent QA of code",
            role: "Tester",
            effort: 60,
            deps: "1.2.3",
            reqs: "All Must",
          },
        },
        {
          code: "1.2.5",
          title: "[EDU][WBS 1.2.5] Technical specification",
          labels: ["wbs", "architecture", "edu-demo"],
          milestone: "Анализ требований",
          leaf: {
            result: "docs/technical-specification.md",
            criteria: "Stack, pages, data model, constraints",
            role: "Architect",
            effort: 90,
            deps: "1.2.2",
            reqs: "FR/NFR",
          },
        },
        {
          code: "1.2.6",
          title: "[EDU][WBS 1.2.6] MVP definition",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Анализ требований",
          leaf: {
            result: "docs/mvp.md",
            criteria: "Must-only slice listed",
            role: "Analyst",
            effort: 45,
            deps: "1.2.3",
            reqs: "Must items",
          },
        },
      ],
    },
    {
      code: "1.3",
      title: "[EDU][WBS 1.3] Design package",
      labels: ["wbs", "architecture", "edu-demo"],
      milestone: "Проектирование",
      bodyExtra: ["## Result", "IA, UI structure, WBS docs, traceability."],
      children: [
        {
          code: "1.3.1",
          title: "[EDU][WBS 1.3.1] Information architecture",
          labels: ["wbs", "architecture", "edu-demo"],
          milestone: "Проектирование",
          leaf: {
            result: "Pages: index / product / cart",
            criteria: "Described in technical-specification",
            role: "Architect",
            effort: 60,
            deps: "1.2.5",
            reqs: "FR-001…FR-008",
          },
        },
        {
          code: "1.3.2",
          title: "[EDU][WBS 1.3.2] WBS document",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Проектирование",
          leaf: {
            result: "docs/wbs.md",
            criteria: "≥3 levels, ≥25 elements",
            role: "Analyst",
            effort: 90,
            deps: "1.2.6",
            reqs: "Scope",
          },
        },
        {
          code: "1.3.3",
          title: "[EDU][WBS 1.3.3] WBS dictionary",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Проектирование",
          leaf: {
            result: "docs/wbs-dictionary.md",
            criteria: "Leaves: result, AC, role, effort, deps, reqs",
            role: "Analyst",
            effort: 75,
            deps: "1.3.2",
            reqs: "—",
          },
        },
        {
          code: "1.3.4",
          title: "[EDU][WBS 1.3.4] Traceability matrix",
          labels: ["wbs", "analysis", "edu-demo"],
          milestone: "Проектирование",
          leaf: {
            result: "docs/traceability-matrix.md",
            criteria: "Req → WBS → AC",
            role: "Analyst",
            effort: 60,
            deps: "1.3.3",
            reqs: "All Must FR",
          },
        },
      ],
    },
    {
      code: "1.4",
      title: "[EDU][WBS 1.4] MVP development package",
      labels: ["wbs", "development", "edu-demo"],
      milestone: "Разработка MVP",
      bodyExtra: ["## Result", "Working static shop."],
      children: [
        {
          code: "1.4.1",
          title: "[EDU][WBS 1.4.1] Catalog page implementation",
          labels: ["wbs", "development", "edu-demo"],
          milestone: "Разработка MVP",
          leaf: {
            result: "index.html + js/app.js catalog",
            criteria: "≥8 products visible",
            role: "Developer",
            effort: 120,
            deps: "1.3.1",
            reqs: "FR-001, FR-002, US-01",
          },
        },
        {
          code: "1.4.2",
          title: "[EDU][WBS 1.4.2] Product detail page",
          labels: ["wbs", "development", "edu-demo"],
          milestone: "Разработка MVP",
          leaf: {
            result: "product.html",
            criteria: "Description + add to cart",
            role: "Developer",
            effort: 90,
            deps: "1.4.1",
            reqs: "FR-003, US-02",
          },
        },
        {
          code: "1.4.3",
          title: "[EDU][WBS 1.4.3] Cart + localStorage",
          labels: ["wbs", "development", "edu-demo"],
          milestone: "Разработка MVP",
          leaf: {
            result: "js/cart.js + cart.html",
            criteria: "Persist across reload; qty/remove",
            role: "Developer",
            effort: 120,
            deps: "1.4.2",
            reqs: "FR-004…FR-006, US-03, US-04",
          },
        },
        {
          code: "1.4.4",
          title: "[EDU][WBS 1.4.4] Checkout without payment",
          labels: ["wbs", "development", "edu-demo"],
          milestone: "Разработка MVP",
          leaf: {
            result: "Checkout form + local order id",
            criteria: "Validation + success message",
            role: "Developer",
            effort: 90,
            deps: "1.4.3",
            reqs: "FR-007, FR-008, US-05",
          },
        },
        {
          code: "1.4.5",
          title: "[EDU][WBS 1.4.5] Responsive layout pass",
          labels: ["wbs", "development", "edu-demo"],
          milestone: "Разработка MVP",
          leaf: {
            result: "css/styles.css responsive rules",
            criteria: "Usable at ~375px",
            role: "Developer",
            effort: 60,
            deps: "1.4.1",
            reqs: "FR-010, US-06",
          },
        },
      ],
    },
    {
      code: "1.5",
      title: "[EDU][WBS 1.5] Verification package",
      labels: ["wbs", "testing", "edu-demo"],
      milestone: "Тестирование",
      bodyExtra: ["## Result", "Test evidence against AC."],
      children: [
        {
          code: "1.5.1",
          title: "[EDU][WBS 1.5.1] Acceptance checklist for Must stories",
          labels: ["wbs", "testing", "edu-demo"],
          milestone: "Тестирование",
          leaf: {
            result: "Checklist linked from educational/",
            criteria: "Each Must story checked",
            role: "Tester",
            effort: 90,
            deps: "1.4.4",
            reqs: "Must US",
          },
        },
        {
          code: "1.5.2",
          title: "[EDU][WBS 1.5.2] Regression smoke on catalog/cart",
          labels: ["wbs", "testing", "edu-demo"],
          milestone: "Тестирование",
          leaf: {
            result: "Smoke notes",
            criteria: "Add/remove/checkout path OK",
            role: "Tester",
            effort: 60,
            deps: "1.5.1",
            reqs: "FR-001…FR-008",
          },
        },
      ],
    },
    {
      code: "1.6",
      title: "[EDU][WBS 1.6] Schedule & delivery package",
      labels: ["wbs", "management", "edu-demo"],
      milestone: "Внедрение и приёмка",
      bodyExtra: ["## Result", "Schedule, CPM, milestones, educational pack."],
      children: [
        {
          code: "1.6.1",
          title: "[EDU][WBS 1.6.1] Schedule document",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Внедрение и приёмка",
          leaf: {
            result: "docs/schedule.md",
            criteria: "ES/EF/LS/LF + float",
            role: "Analyst",
            effort: 75,
            deps: "1.3.3",
            reqs: "—",
          },
        },
        {
          code: "1.6.2",
          title: "[EDU][WBS 1.6.2] Dependencies & CPM A–E",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Внедрение и приёмка",
          leaf: {
            result: "docs/dependencies.md + docs/critical-path.md",
            criteria: "Critical path A–B–D–E = 7d; float C = 1",
            role: "Analyst",
            effort: 60,
            deps: "1.6.1",
            reqs: "—",
          },
        },
        {
          code: "1.6.3",
          title: "[EDU][WBS 1.6.3] Milestones register",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Внедрение и приёмка",
          leaf: {
            result: "docs/milestones.md",
            criteria: "6 educational milestones with dates",
            role: "Analyst",
            effort: 40,
            deps: "1.6.1",
            reqs: "—",
          },
        },
        {
          code: "1.6.4",
          title: "[EDU][WBS 1.6.4] Educational screenshots pack",
          labels: ["wbs", "management", "edu-demo"],
          milestone: "Внедрение и приёмка",
          leaf: {
            result: "educational/ + screenshot-manifest.csv",
            criteria: "EN light ≥1440×900 where available",
            role: "DevOps",
            effort: 180,
            deps: "1.6.3",
            reqs: "—",
          },
        },
      ],
    },
  ],
};

async function ensureLabels() {
  for (const label of LABELS) {
    try {
      await gh(`/repos/${owner}/${repo}/labels/${encodeURIComponent(label.name)}`);
      await gh(`/repos/${owner}/${repo}/labels/${encodeURIComponent(label.name)}`, {
        method: "PATCH",
        body: { color: label.color, description: label.description },
      });
    } catch (e) {
      if (e.status === 404) {
        await gh(`/repos/${owner}/${repo}/labels`, { method: "POST", body: label });
        console.log("label created", label.name);
      } else {
        console.warn("label", label.name, e.message);
      }
    }
  }
}

async function ensureMilestones() {
  const existing = await gh(`/repos/${owner}/${repo}/milestones?state=all&per_page=100`);
  const byTitle = new Map(existing.map((m) => [m.title, m]));
  const map = {};
  for (const m of MILESTONES) {
    if (byTitle.has(m.title)) {
      const cur = byTitle.get(m.title);
      await gh(`/repos/${owner}/${repo}/milestones/${cur.number}`, {
        method: "PATCH",
        body: { description: m.description, due_on: m.due_on, state: "open" },
      });
      map[m.title] = cur.number;
      console.log("milestone updated", m.title, cur.number);
    } else {
      const created = await gh(`/repos/${owner}/${repo}/milestones`, {
        method: "POST",
        body: m,
      });
      map[m.title] = created.number;
      console.log("milestone created", m.title, created.number);
    }
  }
  // keep legacy milestone if present
  return map;
}

async function listOpenIssues() {
  const all = [];
  let page = 1;
  while (true) {
    const batch = await gh(
      `/repos/${owner}/${repo}/issues?state=all&per_page=100&page=${page}`
    );
    if (!batch.length) break;
    all.push(...batch.filter((i) => !i.pull_request));
    if (batch.length < 100) break;
    page += 1;
  }
  return all;
}

async function createIssue({ title, body, labels, milestoneNumber }) {
  const payload = { title, body, labels };
  if (milestoneNumber) payload.milestone = milestoneNumber;
  const issue = await gh(`/repos/${owner}/${repo}/issues`, { method: "POST", body: payload });
  console.log("issue", issue.number, title.slice(0, 60));
  return issue;
}

async function findByTitle(issues, title) {
  return issues.find((i) => i.title === title);
}

async function addSubIssue(parentNodeId, childNodeId) {
  await graphql(
    `mutation($parent:ID!, $child:ID!) {
      addSubIssue(input: {issueId: $parent, subIssueId: $child}) {
        issue { number }
        subIssue { number }
      }
    }`,
    { parent: parentNodeId, child: childNodeId }
  );
}

function leafBody(node) {
  const L = node.leaf;
  return eduBody([
    `## WBS ID`,
    node.code,
    "",
    `## Result`,
    L.result,
    "",
    `## Acceptance criteria`,
    L.criteria,
    "",
    `## AI / executor role`,
    L.role,
    "",
    `## Estimated effort (minutes)`,
    String(L.effort),
    "",
    `## Dependencies (WBS)`,
    L.deps,
    "",
    `## Linked requirements`,
    L.reqs,
    "",
    `## Board status (educational)`,
    "`Todo` / WBS leaf package",
  ]);
}

function packageBody(node) {
  return eduBody([
    `## WBS ID`,
    node.code,
    "",
    ...(node.bodyExtra || []),
    "",
    "## Note",
    "Parent package — children linked as GitHub Sub-issues.",
    "",
    "## Board status (educational)",
    "`In progress` (parent tracking)",
  ]);
}

async function ensureWbsNode(node, milestoneMap, cache) {
  let issue = cache.get(node.title);
  if (!issue) {
    const body = node.leaf ? leafBody(node) : packageBody(node);
    issue = await createIssue({
      title: node.title,
      body,
      labels: node.labels,
      milestoneNumber: milestoneMap[node.milestone],
    });
    cache.set(node.title, issue);
  } else {
    console.log("reuse", issue.number, node.code);
  }
  const children = node.children || [];
  for (const child of children) {
    const childIssue = await ensureWbsNode(child, milestoneMap, cache);
    try {
      await addSubIssue(issue.node_id, childIssue.node_id);
      console.log("sub-issue", issue.number, "←", childIssue.number);
    } catch (e) {
      // already linked or unsupported
      console.warn("sub-issue link:", e.message.slice(0, 200));
    }
  }
  return issue;
}

async function ensureDemoIssues(milestoneMap, existing) {
  const cache = new Map(existing.map((i) => [i.title, i]));
  for (const demo of DEMO_ISSUES) {
    let issue = cache.get(demo.title);
    if (!issue) {
      issue = await createIssue({
        title: demo.title,
        body: demo.body,
        labels: demo.labels,
        milestoneNumber: milestoneMap[demo.milestone],
      });
      cache.set(demo.title, issue);
    } else {
      console.log("demo exists", issue.number);
    }
    if (demo.close) {
      try {
        await gh(`/repos/${owner}/${repo}/issues/${issue.number}`, {
          method: "PATCH",
          body: { state: "closed", state_reason: "completed" },
        });
        console.log("closed", issue.number);
      } catch (e) {
        console.warn("close failed", issue.number, e.message);
      }
    }
  }
}

function countNodes(node) {
  return 1 + (node.children || []).reduce((s, c) => s + countNodes(c), 0);
}

async function main() {
  console.log("WBS node count:", countNodes(WBS_TREE));
  await ensureLabels();
  const milestoneMap = await ensureMilestones();
  const existing = await listOpenIssues();
  await ensureDemoIssues(milestoneMap, existing);
  const cache = new Map(existing.map((i) => [i.title, i]));
  // refresh after demos
  const after = await listOpenIssues();
  for (const i of after) cache.set(i.title, i);
  await ensureWbsNode(WBS_TREE, milestoneMap, cache);
  console.log("educational setup complete");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
