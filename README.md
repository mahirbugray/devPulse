<div align="center">

<img src="https://img.shields.io/badge/⚡-DevPulse-6366f1?style=for-the-badge&labelColor=07071a" alt="DevPulse" />

# DevPulse — GitHub Developer Dashboard

**Herhangi bir GitHub kullanıcısını saniyeler içinde derinlemesine analiz et.**  
API key gerekmez. Tamamen ücretsiz. Anında sonuç.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)](https://chartjs.org)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)](https://netlify.com)
[![GitHub API](https://img.shields.io/badge/GitHub-REST%20API-181717?style=flat-square&logo=github&logoColor=white)](https://docs.github.com/en/rest)

### 🌐 [Canlı Demo → gitdevpulse.netlify.app](https://gitdevpulse.netlify.app/)

</div>

---

## 📸 Ekran Görüntüleri

<div align="center">

**Ana Sayfa — Dünya genelinde en çok yıldızlanan repolar**

<img src="docs/screenshots/home.webp" alt="DevPulse ana sayfa" width="900" />

**Profil Analizi — Dev DNA, rozetler, dil dağılımı, yetenek radarı ve kariyer zaman çizelgesi**

<img src="docs/screenshots/profile.png" alt="DevPulse profil analizi" width="900" />

**Karşılaştırma Modu — İki developer yan yana**

<img src="docs/screenshots/compare.webp" alt="DevPulse karşılaştırma modu" width="900" />

**Keşfet — Türkiye'nin en çok takipçili developer'ları**

<img src="docs/screenshots/explore.png" alt="DevPulse keşfet" width="900" />

**Klavye Kısayolları**

<img src="docs/screenshots/shortcuts.png" alt="DevPulse klavye kısayolları" width="500" />

</div>

---

## 📖 Proje Hakkında

DevPulse, GitHub'ın REST API'sini kullanarak bir developer'ın profilini çok boyutlu olarak analiz eden bir **Single Page Application**'dır. GitHub'ın kendi profil sayfası yalnızca temel istatistikleri gösterir; DevPulse ise bu ham veriyi işleyerek özgün analizler, görselleştirmeler ve içgörüler üretir.

**Neden DevPulse?**

| GitHub Profili | DevPulse |
|---|---|
| Ham sayı (repo, takipçi) | Anlamlı **Developer Score** (0–100) |
| Dil listesi yok | **Developer DNA** — hangi alana ait olduğun |
| Statik profil sayfası | Dinamik **Skill Radar**, **Kariyer Zaman Çizelgesi** |
| İki profili karşılaştırmak imkânsız | **Karşılaştırma Modu** — yan yana analiz |
| Paylaşmak için ekran görüntüsü | **PNG kart indir** / **link paylaş** |

---

## ✨ Özellikler

### 🎯 Analitik & Skorlama

#### Developer Score (0–100)
Kullanıcının GitHub profili 6 farklı boyutta logaritmik ölçekle puanlanır:
- **Repo Skoru** — Public repo sayısı (ağırlık: %20)
- **Star Skoru** — Toplam yıldız sayısı (ağırlık: %25)
- **Fork Skoru** — Toplam fork sayısı (ağırlık: %15)
- **Takipçi Skoru** — Takipçi sayısı (ağırlık: %20)
- **Aktivite Skoru** — Son public event'lerin yoğunluğu (ağırlık: %10)
- **Hesap Yaşı** — GitHub'da geçirilen yıl (ağırlık: %10)

Logaritmik ölçekleme (log10) sayesinde Linus Torvalds gibi aşırı değerlere sahip hesaplar tüm skorları ezmez; orta ölçekli developer'lar da anlamlı sonuçlar alır.

#### Developer DNA
Repolar taranarak her dil, belirli bir kategoriye eşlenir:
- 🎨 **Frontend Dev** — JavaScript, TypeScript, CSS, HTML, Vue, React
- ⚙️ **Backend Dev** — Python, Java, Go, PHP, Ruby, Rust, C#
- 🔧 **Full Stack** — Hem frontend hem backend dilleri bir arada
- 💻 **Systems Dev** — C, C++, Assembly, Rust
- 📊 **Data / ML** — Python, R, Jupyter, Julia
- 🐳 **DevOps** — Dockerfile, Shell, YAML ağırlıklı repolar

#### Etki Skoru (Impact)
`Toplam Yıldız + Toplam Fork` formülüyle hesaplanan topluluk etkisi. 1.000 üzerindeki değerler kısaltılmış formatta gösterilir (örn. `43.7k`).

#### Night Owl / Early Bird
Public event zaman damgaları analiz edilerek kullanıcının en yoğun kodlama zamanı belirlenir:
- 🌅 Sabah (06:00–12:00)
- ☀️ Öğleden Sonra (12:00–18:00)
- 🌆 Akşam (18:00–00:00)
- 🦉 Gece (00:00–06:00)

24 saatlik mini çubuk grafik ile saatlik dağılım görselleştirilir.

---

### 📊 Görselleştirme

#### Skill Radar Grafiği
Chart.js Radar chart ile 6 boyutlu yetenek analizi:
- **Kod Üretimi** — Repo yoğunluğu
- **Topluluk** — Takipçi/takip oranı
- **Katkı** — Fork + yıldız toplamı
- **Popülerlik** — Toplam etki skoru
- **Tutarlılık** — Hesap yaşı / repo sayısı oranı
- **Çeşitlilik** — Kullanılan dil sayısı

#### Commit Isı Haritası
GitHub'ın kendi activity grafiğine benzer 52×7 ızgara yapısı. Her hücre, o haftaki event yoğunluğuna göre 5 farklı yeşil tonuyla renklendirilir.

#### Dil Dağılımı (Doughnut Chart)
Repolardaki her dilin satır ağırlığı yerine repo sayısına göre yüzdesel dağılımı. Her dile özgün renk atanır.

#### Dil Evrimi Zaman Çizelgesi
Repolar oluşturulma yılına göre gruplandırılır. Her yılın baskın dilleri renkli pill'ler halinde gösterilir, kariyer boyunca hangi teknolojilere yöneldiği görülür.

#### Star Trend Grafiği
Seçilen bir repo için GitHub Stargazers API'sından (`Accept: application/vnd.github.v3.star+json`) star geçmişi çekilir. Çok sayıda sayfayı taramak yerine **örnekleme yöntemi** kullanılır (toplamda max 10 API isteği). Veriler Canvas 2D API üzerinde çizgi grafik olarak çizilir.

---

### 🏅 Badge Sistemi

12 farklı başarı rozeti, belirli kriterleri karşılandığında kazanılır:

| Rozet | Kriter |
|---|---|
| 🎖️ GitHub Veteran | 5+ yıllık hesap |
| ⭐ 100+ Star | En az 1 repoda 100+ yıldız |
| 💎 1K Star Kulübü | En az 1 repoda 1000+ yıldız |
| 🏆 GitHub Legend | En az 1 repoda 10K+ yıldız |
| 🌐 Polyglot Dev | 5+ farklı programlama dili |
| 🚀 Üretken Dev | 50+ public repo |
| 👥 Topluluk Yıldızı | 500+ takipçi |
| 🎙️ GitHub İnfluencer | 5000+ takipçi |
| 🔥 Hiper Aktif | Son 7 günde 10+ event |
| 🤝 Open Source Hero | 500+ toplam fork |
| ⚡ Fork Manyağı | 1000+ toplam fork |
| 💼 İşe Alınabilir | Profil dolu + aktif + public repolar |

---

### 🛠️ UX Özellikleri

#### Developer Card (PNG İndirme)
Canvas 2D API ile tamamen programatik olarak üretilen 760×400px PNG kart (retina için 2× ölçek):
- Avatar (CORS-safe `crossOrigin="anonymous"`)
- Kullanıcı adı, bio, katılım tarihi
- Dev Score + DNA + Etki Skoru
- En çok kullanılan 5 dilin yatay çubuk grafiği
- DevPulse branding (sol alt yıl, sağ alt logo)
- Gradient arka plan + dot grid desen

#### URL Paylaşımı
Profil yüklendiğinde URL otomatik olarak güncellenir: `/?user=torvalds`  
Bu link paylaşıldığında ziyaretçi direkt o profili görür. `window.history.replaceState` ile sayfayı yenilememek kaydıyla URL güncellenir.

#### Favoriler
- Kalp butonu ile favorilere ekle / çıkar
- Navbar'da mini avatar sırası (maksimum 8 kişi)
- Avatar'a tıkla → o profili direkt yükle
- Aktif profil vurgulanır (parlayan halka)
- `localStorage` → `dp_favorites` anahtarında saklanır

#### Klavye Kısayolları

| Kısayol | Eylem |
|---|---|
| `Ctrl + K` veya `/` | Arama kutusuna odaklan |
| `Enter` | Ara |
| `Esc` | Kapat / temizle |
| `?` | Kısayollar panelini aç/kapat |
| `1` | Ana Sayfa sekmesi |
| `2` | Keşfet sekmesi |
| `3` | Karşılaştır sekmesi |

#### Karşılaştırma Modu
İki GitHub kullanıcısını yan yana karşılaştır:
- Developer Score, DNA, Etki Skoru
- Repo sayısı, takipçi, en çok kullanılan dil
- Paralel yükleme (Promise.all)

#### Keşfet Sekmesi
- 🌍 Dünya genelindeki en çok yıldızlanan repolar
- 🇹🇷 Türkiye'den öne çıkan developer'lar
- 🔥 En çok fork'lanan açık kaynak projeler

#### Arama Geçmişi
Son 8 arama `localStorage → dp_history`'de saklanır. Arama kutusuna odaklanınca dropdown olarak listelenir; tek tıkla tekrar ara.

---

## 🏗️ Teknik Mimari

### Proje Yapısı

```
devpulse/
├── src/
│   ├── components/              # UI Bileşenleri
│   │   ├── Navbar.jsx           # Sticky navbar, arama, favoriler, sekmeler
│   │   ├── UserProfile.jsx      # Profil kartı (avatar, bio, istatistikler)
│   │   ├── StatsRow.jsx         # DevScore + DevDNA + Etki + Aktiflik
│   │   ├── ScoreGauge.jsx       # SVG halka göstergesi (animated)
│   │   ├── BadgeSystem.jsx      # 12 başarı rozeti
│   │   ├── LanguageChart.jsx    # Chart.js Doughnut — dil dağılımı
│   │   ├── DevRadarChart.jsx    # Chart.js Radar — 6 boyutlu analiz
│   │   ├── CommitHeatmap.jsx    # 52×7 ızgara aktivite gösterimi
│   │   ├── CareerTimeline.jsx   # Yıllara göre dil evrimi
│   │   ├── NightOwlBadge.jsx    # Kodlama zamanı profili
│   │   ├── ActivityFeed.jsx     # Son public event'ler
│   │   ├── RepoCard.jsx         # Repo kartı (dil, yıldız, fork, açıklama)
│   │   ├── TrendingRepos.jsx    # Öne çıkan repolar
│   │   ├── StarTrend.jsx        # Canvas çizgi grafik — star geçmişi
│   │   ├── DevCard.jsx          # Canvas 2D → PNG kart üretici
│   │   ├── DevQuiz.jsx          # 13 soruluk rastgele 5'li dev kişilik testi
│   │   ├── CompareMode.jsx      # İki profil yan yana karşılaştırma
│   │   ├── ExploreSection.jsx   # Dünya / Türkiye keşfet
│   │   ├── KeyboardShortcuts.jsx# Klavye kısayolları modal
│   │   ├── FavoritesList.jsx    # Favori developer listesi + hook
│   │   ├── ParticleCanvas.jsx   # Canvas RAF particle animasyonu
│   │   ├── TypeWriter.jsx       # Yazı animasyonu (hero alanı)
│   │   ├── AnimatedCounter.jsx  # RAF easeOut sayaç animasyonu
│   │   ├── SkeletonLoader.jsx   # Yükleme iskelet bileşenleri
│   │   ├── PinnedRepos.jsx      # Sabitlenmiş repolar (simülasyon)
│   │   ├── ContribRepos.jsx     # Katkı yapılan repolar
│   │   └── SearchBar.jsx        # Bağımsız arama bileşeni
│   │
│   ├── hooks/                   # Custom React Hooks
│   │   ├── useGitHub.js         # Tüm API çağrıları, loading/error state
│   │   ├── useScrollReveal.js   # IntersectionObserver + MutationObserver
│   │   ├── useTilt.js           # Mouse-based 3D perspektif efekti
│   │   ├── useUrlUser.js        # URL ?user= param yönetimi
│   │   └── useExplore.js        # Keşfet sekmesi veri çekme
│   │
│   ├── utils/
│   │   ├── scores.js            # Developer Score + DNA algoritmaları
│   │   └── api.js               # GitHub API base URL sabitleri
│   │
│   ├── App.jsx                  # Ana uygulama, state yönetimi
│   ├── App.css                  # Global özel stiller
│   ├── index.css                # Tailwind direktifleri + animasyonlar
│   └── main.jsx                 # React 18 root mount
│
├── public/
│   └── icons.svg                # Favicon ve logo SVG'leri
│
├── tailwind.config.js           # Özel renk paleti (gh-bg, gh-blue, vb.)
├── vite.config.js               # Vite yapılandırması
├── postcss.config.js
├── netlify.toml                 # SPA redirect + build config
└── .gitignore                   # node_modules, dist, .env hariç tutar
```

### Custom Hooks

#### `useGitHub` — Merkezi Veri Katmanı
Tüm GitHub API çağrıları bu hook'ta toplanmıştır. Bileşenler API detaylarından tamamen izole edilir.

```js
const { user, repos, events, loading, error, fetchUser, getLanguageStats } = useGitHub()
```

- 3 endpoint **paralel** çağrılır (`Promise.all`)
- `fetchUser` yeni çağrıda önceki state'i temizler
- `getLanguageStats()` → repo dillerini yüzdesel olarak hesaplar
- Hata tipleri: 404 (bulunamadı), 403 (rate limit), ağ hatası

#### `useScrollReveal` — Dinamik Scroll Animasyonu
React ile gelen zorluk: bileşen mount'ta yalnızca var olan DOM elementlerini observe eder. Kullanıcı yüklendikçe yeni `.reveal` elementleri DOM'a eklenir.

**Çözüm:** `MutationObserver` ile `document.body` izlenir. Her yeni `.reveal` elementi `IntersectionObserver`'a eklenir.

```js
const mutObs = new MutationObserver(observe)
mutObs.observe(document.body, { childList: true, subtree: true })
```

#### `useTilt` — 3D Perspektif Efekti
Mouse konumuna göre `rotateX` ve `rotateY` CSS transform değerleri hesaplanır. Kart hover'da sanki fiziksel bir nesne döner gibi hissettir.

#### `useUrlUser` — URL Param Yönetimi
```js
// Mount'ta URL'den kullanıcı yükle
useUrlUser(handleSearch)

// Arama yapıldığında URL güncelle (sayfa yenilemeden)
setUrlUser('torvalds') // → /?user=torvalds
```

### Developer Score Algoritması

```js
const log = (v, max) => Math.min(Math.log10((v || 0) + 1) / Math.log10(max + 1), 1)

const score = Math.round(
  log(user.public_repos,  500)   * 20 +   // Repo skoru
  log(totalStars,         50000) * 25 +   // Star skoru
  log(totalForks,         10000) * 15 +   // Fork skoru
  log(user.followers,     10000) * 20 +   // Takipçi skoru
  log(events.length,      30)    * 10 +   // Aktivite skoru
  Math.min(accountAgeYears / 10, 1) * 10  // Hesap yaşı
)
```

**Logaritmik ölçeklemenin faydası:** Torvalds'ın 334.000 takipçisi ile ortalama bir developer'ın 100 takipçisi arasındaki fark doğrusal ölçekte anlamsızdır. `log10` ile bu fark yumuşatılır ve geniş bir kullanıcı yelpazesi için anlamlı skorlar üretilir.

---

## 🎨 Tasarım Sistemi

### Renk Paleti
```js
// tailwind.config.js
colors: {
  'gh-bg':      '#07071a',   // Ana arka plan — derin lacivert
  'gh-surface': '#0f0f2d',   // Kart yüzeyleri
  'gh-border':  '#1e1e4a',   // Kenarlıklar
  'gh-text':    '#e2e8f8',   // Ana metin
  'gh-muted':   '#7b82b0',   // İkincil metin
  'gh-blue':    '#6366f1',   // Birincil renk (indigo)
  'gh-cyan':    '#22d3ee',   // Vurgu rengi
  'gh-purple':  '#a78bfa',   // Üçüncül vurgu
  'gh-pink':    '#f472b6',   // Favori / kalp
  'gh-green':   '#4ade80',   // Başarı / aktif
  'gh-red':     '#f87171',   // Hata / sil
}
```

### Animasyon Sistemi
| Animasyon | Teknoloji | Açıklama |
|---|---|---|
| Particle Network | Canvas 2D + RAF | 60 parçacık, mouse itme, bağlantı çizgileri |
| TypeWriter | setTimeout | 55ms/karakter yazım, 28ms silme |
| AnimatedCounter | RAF + easeOut cubic | 0 → hedef değer, 1.2s |
| ScoreGauge | SVG stroke-dashoffset | 270° yay, neon glow |
| Scroll Reveal | IntersectionObserver | soldan / sağdan / alttan giriş, 0.12 threshold |
| Glow Border | CSS conic-gradient | Dönen parlayan kenarlık |
| Blob Orbs | CSS keyframes | Morph border-radius, radyal degrade |
| Float Badge | CSS translateY | Sinüs dalgası kayan rozet |
| Card Tilt | mousemove | rotateX + rotateY 3D perspektif |

### Glassmorphism Efekti
```css
.glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.glass-strong {
  background: rgba(15, 15, 45, 0.85);
  backdrop-filter: blur(20px);
}
```

---

## 🔌 GitHub API Kullanımı

DevPulse, GitHub'ın **ücretsiz public REST API**'sini kullanır. OAuth token veya API key gerekmez.

**Rate Limit:** Kimliksiz istekler için saatte 60 istek. Aşıldığında uygulama kullanıcıyı bilgilendirir.

| Endpoint | Kullanım Amacı | İstek/Profil |
|---|---|---|
| `GET /users/{login}` | Profil bilgisi, istatistikler | 1 |
| `GET /users/{login}/repos?per_page=100` | Repolar, dil, yıldız, fork | 1 |
| `GET /users/{login}/events/public` | Aktivite zamanı analizi | 1 |
| `GET /search/repositories` | Keşfet — dünya/TR en iyiler | 1–3 |
| `GET /repos/{o}/{r}/stargazers` | Star trend (örnekleme) | 1–10 |

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+
- npm veya yarn

### Yerel Geliştirme

```bash
# Repoyu klonla
git clone https://github.com/mahirbugray/devPulse.git
cd devPulse

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat (http://localhost:5173)
npm run dev
```

### Production Build

```bash
npm run build      # dist/ klasörüne üretim build'i
npm run preview    # Build'i lokal olarak önizle
```

---

## 📦 Deployment (Netlify)

```toml
# netlify.toml
[[redirects]]
  from   = "/*"
  to     = "/index.html"
  status = 200          # SPA — tüm istekler React Router'a yönlenir

[build]
  command = "npm run build"
  publish = "dist"
```

**Deploy adımları:**
1. Bu repoyu fork'la veya klonla
2. [netlify.com](https://netlify.com) → New site from Git
3. GitHub reposunu seç
4. Build command: `npm run build` · Publish directory: `dist`
5. Deploy — otomatik CI/CD aktif olur

---

## 🧰 Teknoloji Stack'i

| Kategori | Teknoloji | Versiyon | Kullanım Amacı |
|---|---|---|---|
| Framework | React | 18 | Component sistemi, Hooks, SPA |
| Build Aracı | Vite | 5 | HMR, ES module bundler |
| Stil | Tailwind CSS | 3 | Utility-first, özel tema |
| Grafik | Chart.js | 4 | Doughnut, Radar, Bar grafikleri |
| Animasyon | Canvas API | Native | Particle, PNG kart, Star trend |
| Veri | GitHub REST API | v3 | Public endpoints |
| Kalıcılık | localStorage | Native | Favoriler, arama geçmişi |
| Deploy | Netlify | - | CI/CD, CDN, HTTPS |

---

## 🤝 Katkı

PR'lar ve issue'lar her zaman açık! Yeni özellik önerileri için önce bir issue açmanı öneririm.

---

<div align="center">
<sub>⚡ DevPulse — GitHub Developer Dashboard · React 18 + Vite + Tailwind CSS · Aralık 2026</sub>
</div>
