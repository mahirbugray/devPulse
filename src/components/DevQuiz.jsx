import { useState, useMemo } from 'react'

const ALL_QUESTIONS = [
  {
    q: 'Yeni bir projeye başlarken ilk ne yaparsın?',
    opts: [
      { text: 'Önce güzel bir UI taslağı çizerim', type: 'frontend' },
      { text: 'Veritabanı şemasını tasarlarım', type: 'backend' },
      { text: 'README ve proje yapısını kurarım', type: 'fullstack' },
      { text: 'Sistemi otomatize edecek script yazarım', type: 'devops' },
    ],
  },
  {
    q: 'Hata ayıklarken en çok hangi yöntemi kullanırsın?',
    opts: [
      { text: 'console.log ile adım adım takip ederim', type: 'frontend' },
      { text: 'Debugger ile breakpoint koyarım', type: 'backend' },
      { text: 'Stack trace\'i okur root cause\'ı bulurım', type: 'systems' },
      { text: 'Logları analiz eder pattern ararım', type: 'devops' },
    ],
  },
  {
    q: 'Hafta sonu ne kodlarsın?',
    opts: [
      { text: 'Açık kaynak kütüphane geliştiririm', type: 'systems' },
      { text: 'Kendi SaaS\'ımı yaparım', type: 'fullstack' },
      { text: 'Veri analizi / ML denerim', type: 'data' },
      { text: 'Oyun veya interaktif demo yaparım', type: 'frontend' },
    ],
  },
  {
    q: 'Kod reviewda en çok nelere bakarsın?',
    opts: [
      { text: 'Görsel tutarlılık ve erişilebilirlik', type: 'frontend' },
      { text: 'Güvenlik açıkları ve SQL injection', type: 'backend' },
      { text: 'Bellek yönetimi ve performans', type: 'systems' },
      { text: 'CI/CD pipeline ve deployment riskleri', type: 'devops' },
    ],
  },
  {
    q: 'Hangi araç olmadan çalışamazsın?',
    opts: [
      { text: 'Figma veya tasarım aracı', type: 'frontend' },
      { text: 'Postman veya API testi', type: 'backend' },
      { text: 'Profiler veya perf araçları', type: 'systems' },
      { text: 'Kubernetes / Docker', type: 'devops' },
    ],
  },
  {
    q: 'Bir proje bitmek üzereyken ne yaparsın?',
    opts: [
      { text: 'Animasyonları ve transition\'ları polish ederim', type: 'frontend' },
      { text: 'API dökümantasyonunu yazarım', type: 'backend' },
      { text: 'Benchmark ve load test çalıştırırım', type: 'systems' },
      { text: 'Monitoring ve alerting kurarım', type: 'devops' },
    ],
  },
  {
    q: 'Yeni bir dil veya framework öğrenirken ne yaparsın?',
    opts: [
      { text: 'Hemen bir UI projesi yaparım', type: 'frontend' },
      { text: 'Önce resmi dökümantasyonu okurım', type: 'backend' },
      { text: 'Source kodu okuyup internals\'ı anlarım', type: 'systems' },
      { text: 'Tutorial\'dan direkt production\'a', type: 'fullstack' },
    ],
  },
  {
    q: 'Takımda en çok hangi rolde olursun?',
    opts: [
      { text: 'Prototipi hızlı bitiren', type: 'frontend' },
      { text: 'Mimariyi tasarlayan', type: 'backend' },
      { text: 'Performans sorunlarını çözen', type: 'systems' },
      { text: 'Herkesin sorununu çözen', type: 'fullstack' },
    ],
  },
  {
    q: 'Veriye nasıl yaklaşırsın?',
    opts: [
      { text: 'Grafikle görselleştirip anlam çıkarırım', type: 'data' },
      { text: 'SQL sorgusuyla hızlıca analiz ederim', type: 'backend' },
      { text: 'Pipeline\'a gömerim, otomatik işlesin', type: 'devops' },
      { text: 'State yönetiminde tutarım, UI\'dan çekerim', type: 'frontend' },
    ],
  },
  {
    q: 'Projende en büyük teknik borç nerede birikir?',
    opts: [
      { text: 'CSS karmaşası ve eski component\'ler', type: 'frontend' },
      { text: 'Kötü yazılmış veritabanı sorgular', type: 'backend' },
      { text: 'Yavaş ve verimsiz algoritmalar', type: 'systems' },
      { text: 'Manuel deployment prosesleri', type: 'devops' },
    ],
  },
  {
    q: 'Bir şey yavaş çalışıyorsa ilk nereye bakarsın?',
    opts: [
      { text: 'Render sayısı ve DOM reflow\'lar', type: 'frontend' },
      { text: 'Veritabanı sorguları ve index\'ler', type: 'backend' },
      { text: 'CPU / Memory profiler çıktısı', type: 'systems' },
      { text: 'Network latency ve servis bağımlılıkları', type: 'devops' },
    ],
  },
  {
    q: 'Test yazarken neyi tercih edersin?',
    opts: [
      { text: 'E2E browser testleri (Playwright/Cypress)', type: 'frontend' },
      { text: 'Unit testler, %100 coverage hedefi', type: 'backend' },
      { text: 'Fuzzing ve edge case testleri', type: 'systems' },
      { text: 'Canary deployment ile gerçek testler', type: 'devops' },
    ],
  },
  {
    q: 'Kod yazarken müzik dinler misin?',
    opts: [
      { text: 'Lo-fi veya ambient — odak lazım', type: 'systems' },
      { text: 'Enerjik playlist — hızlı üreteyim', type: 'frontend' },
      { text: 'Hiç müzik yok, sessizlik şart', type: 'data' },
      { text: 'Podcast dinlerim arka planda', type: 'fullstack' },
    ],
  },
]

const RESULTS = {
  frontend: { label: 'Frontend Dev', icon: '🎨', color: 'text-gh-blue', desc: 'Kullanıcı deneyimini seven, piksellere takıntılı, animasyon ustası.' },
  backend:  { label: 'Backend Dev', icon: '⚙️', color: 'text-gh-green', desc: 'Veritabanı şemaları ve API tasarımıyla uyuyan, güvenlik paranoyağı.' },
  fullstack:{ label: 'Full Stack Dev', icon: '🌐', color: 'text-gh-purple', desc: 'Her yerde biraz, hiçbir yerde tam değil derler ama yanlışlar.' },
  systems:  { label: 'Systems Dev', icon: '🔧', color: 'text-gh-orange', desc: 'Assembly sevgilisi, nanosaniye sayar, allocator savaşçısı.' },
  data:     { label: 'Data / ML Dev', icon: '📊', color: 'text-gh-cyan', desc: 'Model doğruluğu için aylarca bekleyen, pandas master.' },
  devops:   { label: 'DevOps / SRE', icon: '🚀', color: 'text-gh-pink', desc: 'YAML şair, pipeline mühendisi, alertlere karşı bağışık.' },
}

function pickQuestions() {
  const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 5)
}

export default function DevQuiz() {
  const [open, setOpen] = useState(false)
  const [questions, setQuestions] = useState(() => pickQuestions())
  const [answers, setAnswers] = useState([])
  const [done, setDone] = useState(false)

  const current = answers.length
  const progress = (current / questions.length) * 100

  const answer = (type) => {
    const next = [...answers, type]
    if (next.length === questions.length) {
      setAnswers(next)
      setDone(true)
    } else {
      setAnswers(next)
    }
  }

  const result = useMemo(() => {
    if (!done) return null
    const counts = {}
    answers.forEach(t => counts[t] = (counts[t] || 0) + 1)
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
  }, [done, answers])

  const reset = () => {
    setAnswers([])
    setDone(false)
    setQuestions(pickQuestions())
  }

  return (
    <div className="glass-strong border border-gh-border/30 rounded-2xl overflow-hidden">
      <button onClick={() => { setOpen(v => !v); if (!open) reset() }}
        className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-gh-surface/30 transition-colors">
        <div className="flex items-center gap-2">
          <span className="text-lg">🧬</span>
          <span className="text-sm font-semibold text-gh-text">Dev Kişilik Testi</span>
          <span className="text-[10px] text-gh-muted glass border border-gh-border/30 rounded-full px-2 py-0.5">5 soru</span>
        </div>
        <svg className={`w-4 h-4 text-gh-muted transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-gh-border/20">
          {!done ? (
            <div className="pt-4">
              {/* Progress */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-1.5 bg-gh-border/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-gh-blue to-gh-purple rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }} />
                </div>
                <span className="text-xs text-gh-muted tabular-nums">{current}/{questions.length}</span>
              </div>

              <p className="text-sm font-medium text-gh-text mb-3 leading-relaxed">{questions[current].q}</p>

              <div className="space-y-2">
                {questions[current].opts.map((opt, i) => (
                  <button key={i} onClick={() => answer(opt.type)}
                    className="w-full text-left text-sm text-gh-muted hover:text-gh-text glass hover:bg-gh-blue/5 border border-gh-border/20 hover:border-gh-blue/30 rounded-xl px-3 py-2.5 transition-all ripple">
                    <span className="text-gh-muted mr-2 font-mono text-xs">{String.fromCharCode(65+i)}.</span>
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="pt-4 text-center">
              <div className="text-4xl mb-2">{RESULTS[result].icon}</div>
              <div className={`text-lg font-black ${RESULTS[result].color} mb-1`}>{RESULTS[result].label}</div>
              <p className="text-xs text-gh-muted leading-relaxed mb-4">{RESULTS[result].desc}</p>
              <button onClick={reset}
                className="text-xs text-gh-blue hover:text-gh-text glass border border-gh-blue/30 hover:border-gh-border/30 px-4 py-2 rounded-xl transition-all">
                🔄 Tekrar dene (farklı sorular)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
