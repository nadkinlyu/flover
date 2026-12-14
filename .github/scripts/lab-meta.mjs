const token = process.env.GITHUB_TOKEN;
const [owner, repo] = process.env.GITHUB_REPOSITORY.split("/");
const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
  method: "PATCH",
  headers: {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "flover-lab-meta",
  },
  body: JSON.stringify({
    description: "Educational MVP: flower internet shop for Project Management labs (Flover)",
    homepage: "https://github.com/nadkinlyu/flover#как-запустить-локально",
    has_projects: true,
  }),
});
console.log(res.status, await res.text());
