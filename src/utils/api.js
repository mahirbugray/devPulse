const BASE = 'https://api.github.com'

export async function fetchGitHubUser(username) {
  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`${BASE}/users/${username}`),
    fetch(`${BASE}/users/${username}/repos?per_page=100&sort=pushed`),
    fetch(`${BASE}/users/${username}/events/public?per_page=10`),
  ])
  if (!userRes.ok) {
    if (userRes.status === 404) throw new Error(`"${username}" bulunamadı`)
    throw new Error('GitHub API hatası')
  }
  const user = await userRes.json()
  const repos = reposRes.ok ? (await reposRes.json()).sort((a, b) => b.stargazers_count - a.stargazers_count) : []
  const events = eventsRes.ok ? await eventsRes.json() : []
  return { user, repos, events: events.filter(e => ['PushEvent', 'CreateEvent', 'PullRequestEvent'].includes(e.type)).slice(0, 8) }
}
