<div align="center">

# ⚡ DevPulse

### GitHub Developer Dashboard

**Herhangi bir GitHub kullanıcısını saniyeler içinde derinlemesine analiz et.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify)](https://netlify.com)

</div>

---

## 🚀 Özellikler

### 📊 Analitik
- **Developer Score** — 0–100 arası logaritmik skor (repo, yıldız, fork, takipçi, aktivite)
- **Developer DNA** — Frontend / Backend / Full Stack / Systems / Data-ML / DevOps sınıflandırması
- **Etki Skoru** — Toplam yıldız + fork birleşimi
- **Night Owl / Early Bird** — Public event saatlerinden kodlama zamanı profili
- **Skill Radar** — Chart.js ile 6 boyutlu yetenek analizi
- **Kariyer Zaman Çizelgesi** — Yıllara göre dil evrimi

### 📈 Görselleştirme
- **Commit Isı Haritası** — 52×7 ızgara aktivite gösterimi
- **Dil Grafiği** — Doughnut chart ile repo dil dağılımı
- **Star Trend** — Seçilen repo'nun star geçmişi (Canvas çizgi grafik)
- **Badge Sistemi** — 12 farklı başarı rozeti

### 🛠️ UX Özellikleri
- **Developer Card** — Canvas 2D API ile indirilebilir PNG kart (avatar + istatistikler)
- **URL Paylaşımı** — `?user=torvalds` parametresiyle direkt profil yükleme
- **Favoriler** — Navbar'da mini avatar sırası, localStorage'da saklama
- **Klavye Kısayolları** — `Ctrl+K` arama, `1/2/3` sekme, `?` yardım paneli
- **Karşılaştırma Modu** — İki developer'ı yan yana analiz
- **Keşfet Sekmesi** — Dünya geneli ve Türkiye'den öne çıkan developer'lar & repolar
- **Arama Geçmişi** — Son 8 arama localStorage'da

---

## 🧰 Teknoloji Stack'i

| Katman | Teknoloji |
|--------|-----------|
| Framework | React 18 + Vite |
| Stil | Tailwind CSS v3 (özel glassmorphism teması) |
| Grafikler | Chart.js (Doughnut, Radar, Bar) |
| Animasyon | Canvas 2D API, requestAnimationFrame |
| Veri | GitHub REST API (ücretsiz, API key gerekmez) |
| Kalıcılık | localStorage |
| Deploy | Netlify |

---

## 🏃 Yerel Kurulum

```bash
# Repoyu klonla
git clone https://github.com/mahirbugray/devPulse.git
cd devPulse

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

---

## 📁 Proje Yapısı

```
src/
├── components/     # 20+ React bileşeni
│   ├── Navbar.jsx
│   ├── UserProfile.jsx
│   ├── ScoreGauge.jsx
│   ├── CommitHeatmap.jsx
│   ├── DevCard.jsx
│   ├── StarTrend.jsx
│   └── ...
├── hooks/          # Custom React hooks
│   ├── useGitHub.js       # API çağrıları
│   ├── useScrollReveal.js # IntersectionObserver + MutationObserver
│   ├── useTilt.js         # 3D perspektif efekti
│   └── useUrlUser.js      # URL param yönetimi
└── utils/
    └── scores.js   # Skor algoritmaları
```

---

## ⌨️ Klavye Kısayolları

| Kısayol | Eylem |
|---------|-------|
| `Ctrl + K` veya `/` | Arama kutusuna odaklan |
| `1` / `2` / `3` | Sekme geçişi |
| `?` | Kısayollar panelini aç |
| `Esc` | Kapat / temizle |

---

## 📄 Lisans

MIT © [Mahir Buğra Yaşar](https://github.com/mahirbugray)
