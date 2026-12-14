export function calcScore(user, repos, events) {
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0)
  const starScore = Math.min(100, Math.log10(totalStars + 1) / Math.log10(50000) * 100)
  const followerScore = Math.min(100, Math.log10(user.followers + 1) / Math.log10(100000) * 100)
  const repoScore = Math.min(100, user.public_repos / 50 * 100)
  const activityScore = Math.min(100, events.length / 10 * 100)
  const profileScore = [user.bio, user.location, user.company, user.blog].filter(Boolean).length / 4 * 100
  return Math.round(starScore * 0.35 + followerScore * 0.25 + repoScore * 0.15 + activityScore * 0.15 + profileScore * 0.10)
}

export function getGrade(score) {
  if (score >= 85) return { grade: 'S', label: 'Elite', color: '#d29922', bg: 'rgba(210,153,34,0.15)' }
  if (score >= 70) return { grade: 'A', label: 'Expert', color: '#3fb950', bg: 'rgba(63,185,80,0.15)' }
  if (score >= 55) return { grade: 'B', label: 'Proficient', color: '#58a6ff', bg: 'rgba(88,166,255,0.15)' }
  if (score >= 40) return { grade: 'C', label: 'Intermediate', color: '#a371f7', bg: 'rgba(163,113,247,0.15)' }
  return { grade: 'D', label: 'Beginner', color: '#8b949e', bg: 'rgba(139,148,158,0.15)' }
}

const FRONTEND = ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Vue', 'Svelte', 'Astro']
const DATA = ['Python', 'R', 'Jupyter Notebook', 'Julia', 'MATLAB']
const SYSTEMS = ['C', 'C++', 'Rust', 'Go', 'Assembly', 'Zig', 'Nim']
const MOBILE = ['Swift', 'Kotlin', 'Dart', 'Objective-C']
const DEVOPS = ['Shell', 'Dockerfile', 'HCL', 'Makefile', 'Nix']
const BACKEND = ['Java', 'PHP', 'Ruby', 'Elixir', 'Haskell', 'Scala', 'Clojure']

export function calcDNA(repos) {
  const langs = {}
  repos.forEach(r => { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1 })
  const count = (arr) => arr.reduce((s, l) => s + (langs[l] || 0), 0)
  const scores = {
    frontend: count(FRONTEND),
    data: count(DATA),
    systems: count(SYSTEMS),
    mobile: count(MOBILE),
    devops: count(DEVOPS),
    backend: count(BACKEND),
  }
  const max = Math.max(...Object.values(scores))
  if (max === 0) return { type: 'Explorer', color: '#8b949e', bg: 'rgba(139,148,158,0.15)', icon: 'ti-compass' }
  const best = Object.entries(scores).find(([, v]) => v === max)?.[0]
  const map = {
    frontend: { type: 'Frontend Dev', color: '#58a6ff', bg: 'rgba(88,166,255,0.15)', icon: 'ti-layout' },
    data: { type: 'Data Scientist', color: '#3fb950', bg: 'rgba(63,185,80,0.15)', icon: 'ti-chart-dots-3' },
    systems: { type: 'Systems Engineer', color: '#f0883e', bg: 'rgba(240,136,62,0.15)', icon: 'ti-cpu' },
    mobile: { type: 'Mobile Dev', color: '#a371f7', bg: 'rgba(163,113,247,0.15)', icon: 'ti-device-mobile' },
    devops: { type: 'DevOps Engineer', color: '#d29922', bg: 'rgba(210,153,34,0.15)', icon: 'ti-server' },
    backend: { type: 'Backend Dev', color: '#79c0ff', bg: 'rgba(121,192,255,0.15)', icon: 'ti-code' },
  }
  return map[best] || { type: 'Full Stack', color: '#58a6ff', bg: 'rgba(88,166,255,0.15)', icon: 'ti-stack-2' }
}

export function calcImpact(repos) {
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0)
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0)
  return { totalStars, totalForks, total: totalStars + totalForks }
}

export function calcActivity(events) {
  const n = events.length
  if (n >= 7) return { level: 'Çok Aktif', color: '#3fb950', bg: 'rgba(63,185,80,0.15)', icon: 'ti-flame' }
  if (n >= 3) return { level: 'Aktif', color: '#d29922', bg: 'rgba(210,153,34,0.15)', icon: 'ti-flame' }
  return { level: 'Düşük', color: '#8b949e', bg: 'rgba(139,148,158,0.15)', icon: 'ti-zzz' }
}

export function calcRadarData(user, repos, events) {
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0)
  const uniqueLangs = new Set(repos.map(r => r.language).filter(Boolean)).size
  const forkedRepos = repos.filter(r => r.fork).length
  const yearsActive = Math.max(0.1, (Date.now() - new Date(user.created_at)) / (1000 * 60 * 60 * 24 * 365))
  return [
    Math.min(100, Math.round(user.public_repos / 50 * 100)),
    Math.min(100, Math.round(Math.log10(totalStars + 1) / Math.log10(50000) * 100)),
    Math.min(100, Math.round(uniqueLangs / 10 * 100)),
    Math.min(100, Math.round(events.length / 10 * 100)),
    Math.min(100, Math.round(forkedRepos / 20 * 100)),
    Math.min(100, Math.round(Math.min(yearsActive, 12) / 12 * 100)),
  ]
}

export function calcCareerMilestones(user, repos) {
  const sorted = [...repos].sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
  const first = sorted[0]
  const mostStarred = repos.reduce((m, r) => r.stargazers_count > (m?.stargazers_count || 0) ? r : m, null)
  const latest = sorted[sorted.length - 1]
  const milestones = [
    { date: new Date(user.created_at), label: "GitHub'a katıldı", type: 'join', icon: 'ti-rocket' },
    first && { date: new Date(first.created_at), label: `İlk repo: ${first.name}`, type: 'first', icon: 'ti-git-branch' },
    mostStarred?.stargazers_count > 0 && { date: new Date(mostStarred.created_at), label: `En popüler: ${mostStarred.name}`, sub: `⭐ ${mostStarred.stargazers_count.toLocaleString()}`, type: 'star', icon: 'ti-star' },
    latest && latest.id !== first?.id && { date: new Date(latest.created_at), label: `Son repo: ${latest.name}`, type: 'latest', icon: 'ti-code' },
  ].filter(Boolean)
  return milestones.sort((a, b) => a.date - b.date)
}
