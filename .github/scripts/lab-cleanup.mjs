#!/usr/bin/env node
const token = process.env.GITHUB_TOKEN;
const [owner, repo] = process.env.GITHUB_REPOSITORY.split("/");
const api = "https://api.github.com";

async function gh(path, { method = "GET", body } = {}) {
  const res = await fetch(`${api}${path}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "flover-lab-cleanup",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(`${method} ${path} ${res.status}`), { data });
  return data;
}

async function main() {
  // Keep canonical issues from lab-setup: 2,3,5,7,9
  // Close unlabeled duplicates: 4,6,8,10
  for (const n of [4, 6, 8, 10]) {
    try {
      await gh(`/repos/${owner}/${repo}/issues/${n}`, {
        method: "PATCH",
        body: {
          state: "closed",
          state_reason: "not_planned",
          body: "_Duplicate of the labeled milestone issue created by lab-setup. Closed automatically._",
        },
      });
      console.log("closed duplicate", n);
    } catch (e) {
      console.warn("close failed", n, e.data || e.message);
    }
  }

  // Ensure issue 2 has labels + milestone
  try {
    await gh(`/repos/${owner}/${repo}/issues/2`, {
      method: "PATCH",
      body: { labels: ["analysis", "management"], milestone: 1 },
    });
    console.log("updated issue 2 labels/milestone");
  } catch (e) {
    console.warn("issue 2 update failed", e.data || e.message);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
