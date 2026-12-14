#!/usr/bin/env node
/**
 * Creates lab Labels, Milestone, and Issues for Project Management coursework.
 * Runs with Actions GITHUB_TOKEN (issues:write).
 */
const token = process.env.GITHUB_TOKEN;
const repoFull = process.env.GITHUB_REPOSITORY; // owner/repo
if (!token || !repoFull) {
  console.error("GITHUB_TOKEN and GITHUB_REPOSITORY are required");
  process.exit(1);
}
const [owner, repo] = repoFull.split("/");
const api = "https://api.github.com";

async function gh(path, { method = "GET", body } = {}) {
  const res = await fetch(`${api}${path}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "flover-lab-setup",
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
    const err = new Error(`${method} ${path} -> ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

const LABELS = [
  { name: "management", color: "0E8A16", description: "Project management work" },
  { name: "analysis", color: "1D76DB", description: "Domain analysis and research" },
  { name: "architecture", color: "5319E7", description: "Architecture and design decisions" },
  { name: "development", color: "FBCA04", description: "Implementation tasks" },
  { name: "testing", color: "B60205", description: "QA and verification" },
  { name: "risk", color: "D93F0B", description: "Risks and blockers" },
  { name: "rework", color: "C2E0C6", description: "Rework and improvements" },
];

const ISSUES = [
  {
    title: "Domain study: flower e-commerce context",
    labels: ["analysis", "management"],
    body: `## Goal
Study the flower retail domain for the Flover MVP.

## Acceptance Criteria
- [ ] Short domain notes captured in \`docs/project-charter.md\`
- [ ] Product categories agreed (bouquets / compositions / boxes)
- [ ] Out-of-scope items listed (payments, auth, inventory)
- [ ] Risks noted (delivery SLA, perishable goods) under label \`risk\` if needed
`,
  },
  {
    title: "Define project goals and success criteria",
    labels: ["management"],
    body: `## Goal
Clarify MVP goals for lab submission.

## Acceptance Criteria
- [ ] Goals written in README passport and charter
- [ ] Success criteria are measurable (catalog size, cart, checkout)
- [ ] Milestone "Initiation and Planning" linked
`,
  },
  {
    title: "Team roles and RACI draft",
    labels: ["management", "analysis"],
    body: `## Goal
Document team roles for the lab.

## Acceptance Criteria
- [ ] \`docs/team.md\` lists roles (even if stub names)
- [ ] \`docs/raci.md\` covers initiation and MVP delivery activities
- [ ] Communication channel = GitHub Issues / Project board
`,
  },
  {
    title: "Draft requirements and user stories",
    labels: ["analysis", "development"],
    body: `## Goal
Prepare LR3 drafts: requirements + user stories.

## Acceptance Criteria
- [ ] \`docs/requirements.md\` has FR/NFR tables
- [ ] \`docs/user-stories.md\` has ≥5 stories with acceptance criteria
- [ ] Traceability FR ↔ US is mentioned
`,
  },
  {
    title: "MVP delivery plan and board setup",
    labels: ["management", "architecture"],
    body: `## Goal
Plan delivery of the static shop MVP and keep work visible on the board.

## Acceptance Criteria
- [ ] Delivery increments listed (docs → UI catalog → cart → checkout)
- [ ] Project board columns: Backlog / Todo / In Progress / Review / Done
- [ ] This issue and related issues added to the board
- [ ] Custom fields AI Role and Priority filled manually if API unavailable
`,
  },
];

async function ensureLabels() {
  for (const label of LABELS) {
    try {
      await gh(`/repos/${owner}/${repo}/labels`, { method: "POST", body: label });
      console.log("created label", label.name);
    } catch (e) {
      if (e.status === 422) {
        try {
          await gh(`/repos/${owner}/${repo}/labels/${encodeURIComponent(label.name)}`, {
            method: "PATCH",
            body: { color: label.color, description: label.description },
          });
          console.log("updated label", label.name);
        } catch (e2) {
          console.warn("label upsert failed", label.name, e2.data || e2.message);
        }
      } else {
        console.warn("label create failed", label.name, e.data || e.message);
      }
    }
  }
}

async function ensureMilestone() {
  const title = "Initiation and Planning";
  const existing = await gh(`/repos/${owner}/${repo}/milestones?state=open&per_page=50`);
  let ms = existing.find((m) => m.title === title);
  if (!ms) {
    ms = await gh(`/repos/${owner}/${repo}/milestones`, {
      method: "POST",
      body: {
        title,
        description: "Initiation and planning phase for the Flover flower-shop lab MVP.",
        state: "open",
      },
    });
    console.log("created milestone", ms.number);
  } else {
    console.log("milestone exists", ms.number);
  }
  return ms;
}

async function ensureIssues(milestoneNumber) {
  const open = await gh(`/repos/${owner}/${repo}/issues?state=all&per_page=50`);
  for (const issue of ISSUES) {
    const found = open.find((i) => !i.pull_request && i.title === issue.title);
    if (found) {
      console.log("issue exists", found.number, found.title);
      continue;
    }
    const created = await gh(`/repos/${owner}/${repo}/issues`, {
      method: "POST",
      body: {
        title: issue.title,
        body: issue.body,
        labels: issue.labels,
        milestone: milestoneNumber,
      },
    });
    console.log("created issue", created.number, created.title);
  }

  // Close probe issue if present
  const probe = open.find((i) => i.title === "Probe issue" && i.state === "open");
  if (probe) {
    await gh(`/repos/${owner}/${repo}/issues/${probe.number}`, {
      method: "PATCH",
      body: { state: "closed", state_reason: "not_planned" },
    });
    console.log("closed probe issue", probe.number);
  }
}

async function main() {
  console.log("Lab setup for", repoFull);
  await ensureLabels();
  const ms = await ensureMilestone();
  await ensureIssues(ms.number);
  console.log("Done. Create the Project board manually if needed:");
  console.log("https://github.com/users/" + owner + "/projects?query=is%3Aopen");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
