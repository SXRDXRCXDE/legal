import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  BadgePercent,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Info,
  Search,
  Sparkles,
  Wallet,
  XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  BHM_HISTORY,
  BHM_USES,
  COMMON_FINES,
  CURRENT_BHM,
  FINE_GAME_SCENARIOS,
  formatSum,
} from '../data/fines'

const FINES_TABS = [
  { id: 'bhm', label: 'BHM nima & Kalkulyator', icon: Calculator },
  { id: 'fines', label: 'Ko‘p uchraydigan jarimalar', icon: AlertCircle },
  { id: 'game', label: 'Jarimani top! (O‘yin)', icon: Gamepad2 },
  { id: 'tools', label: 'Stipendiya & Chegirma', icon: BadgePercent },
]

const PRESET_BHM = [
  { label: '1/3 BHM', value: 1 / 3 },
  { label: '0.5 BHM', value: 0.5 },
  { label: '1 BHM', value: 1 },
  { label: '3 BHM', value: 3 },
  { label: '5 BHM', value: 5 },
  { label: '7 BHM', value: 7 },
  { label: '20 BHM', value: 20 },
  { label: '40 BHM', value: 40 },
  { label: '50 BHM', value: 50 },
]

const FINE_CATEGORIES = [
  'Barchasi',
  'Jamoat tartibi',
  'Internet va sha’n',
  'Yo‘l harakati',
  'Ekologiya va tinchlik',
]

export function FinesSection({
  solvedFinesGame = [],
  onSolveFineGame,
  onGoToQuiz,
  initialTab = 'bhm',
}) {
  const [activeTab, setActiveTab] = useState(initialTab)

  // Tab 1: BHM Calculator state
  const [bhmMultiplier, setBhmMultiplier] = useState(3)

  // Tab 2: Common Fines filter state
  const [fineSearch, setFineSearch] = useState('')
  const [fineCategory, setFineCategory] = useState('Barchasi')
  const [applyDiscountPreview, setApplyDiscountPreview] = useState(true)

  // Tab 3: Interactive Game state
  const [gameIndex, setGameIndex] = useState(0)
  const [gameChoice, setGameChoice] = useState(null)

  // Tab 4a: Stipendiya 30% Calculator state
  const [totalSubjects, setTotalSubjects] = useState(6)
  const [gradeThreeCount, setGradeThreeCount] = useState(1)
  const [allExcellent, setAllExcellent] = useState(false)
  const [isPrivilegedStudent, setIsPrivilegedStudent] = useState(false)

  // Tab 4b: MJtK 332-1 Discount Checker state
  const [daysWindow, setDaysWindow] = useState('1-15')
  const [isCourtOrder, setIsCourtOrder] = useState(false)
  const [isAppealed, setIsAppealed] = useState(false)
  const [isRepeatedYear, setIsRepeatedYear] = useState(false)
  const [sampleFineBhm, setSampleFineBhm] = useState(3)

  const safeBhm = Number.isFinite(bhmMultiplier) && bhmMultiplier > 0 ? bhmMultiplier : 0
  const fullFineSum = safeBhm * CURRENT_BHM
  const discount15Sum = fullFineSum * 0.5
  const discount30Sum = fullFineSum * 0.7

  const filteredFines = useMemo(() => {
    const q = fineSearch.trim().toLowerCase()
    return COMMON_FINES.filter((item) => {
      const matchCat = fineCategory === 'Barchasi' || item.category === fineCategory
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.article.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [fineSearch, fineCategory])

  // Stipendiya calculation
  const clampedThree = Math.min(gradeThreeCount, totalSubjects)
  const threePercent = totalSubjects > 0 ? (clampedThree / totalSubjects) * 100 : 0

  const stipendVerdict = useMemo(() => {
    if (isPrivilegedStudent) {
      return {
        tone: 'emerald',
        title: '+50% oshirilgan ijtimoiy stipendiya beriladi',
        detail:
          'VMQ-59 qaroriga ko‘ra I–II guruh nogironligi bo‘lgan hamda to‘liq davlat ta’minotidagi yetim talabalarga o‘zlashtirish ko‘rsatkichlaridan qat’i nazar bazaviy stipendiyadan 50% yuqori stipendiya to‘lanadi.',
      }
    }
    if (allExcellent) {
      return {
        tone: 'emerald',
        title: 'Oshirilgan “a’lo” stipendiya tayinlanadi',
        detail:
          'Barcha fanlardan 86 ball va undan yuqori (“a’lo”) baho olgan talabalar bazaviy stipendiyaga nisbatan oshirilgan miqdorda stipendiya oladi.',
      }
    }
    if (threePercent >= 30) {
      return {
        tone: 'rose',
        title: 'Keyingi semestrda stipendiya to‘xtatiladi',
        detail: `Sizda “qoniqarli” (3) baholar ulushi ${threePercent.toFixed(
          1,
        )}% ni tashkil etmoqda (≥ 30%). VMQ-59 qoidasiga ko‘ra navbatdagi semestr mobaynida stipendiya tayinlanmaydi.`,
      }
    }
    return {
      tone: 'blue',
      title: 'Bazaviy stipendiya saqlanib qoladi',
      detail: `“Qoniqarli” (3) baholar ulushi ${threePercent.toFixed(
        1,
      )}% (< 30%). Demak, keyingi semestrda ham bazaviy stipendiyangiz saqlanadi.`,
    }
  }, [isPrivilegedStudent, allExcellent, threePercent])

  // Discount checker verdict
  const discountVerdict = useMemo(() => {
    if (isCourtOrder || isAppealed || isRepeatedYear) {
      const reasons = []
      if (isCourtOrder) reasons.push('sud qarori bilan solingan')
      if (isAppealed) reasons.push('qaror ustidan shikoyat qilingan')
      if (isRepeatedYear) reasons.push('1 yil ichida takror sodir etilgan')
      return {
        percent: 0,
        payRatio: 1,
        tone: 'rose',
        title: 'Chegirma qo‘llanilmaydi (100% to‘lanadi)',
        detail: `MJtK 332¹-moddasiga ko‘ra jarima ${reasons.join(', ')} bo‘lsa soddalashtirilgan tartib amal qilmaydi.`,
      }
    }
    if (daysWindow === '1-15') {
      return {
        percent: 50,
        payRatio: 0.5,
        tone: 'emerald',
        title: '50% chegirma qo‘llanadi!',
        detail:
          'Qaror topshirilganidan 15 kun ichida jarimaning yarmini (50%) ixtiyoriy to‘lasangiz, qolgan 50% idan ozod qilinasiz.',
      }
    }
    if (daysWindow === '16-30') {
      return {
        percent: 30,
        payRatio: 0.7,
        tone: 'blue',
        title: '30% chegirma qo‘llanadi!',
        detail:
          '16–30 kun oralig‘ida jarimaning 70% ini to‘lasangiz, qolgan 30% idan ozod qilinasiz.',
      }
    }
    return {
      percent: 0,
      payRatio: 1,
      tone: 'amber',
      title: 'Chegirma muddati tugagan (100% to‘lanadi)',
      detail:
        '30 kundan oshganda jarima to‘liq miqdorda undiriladi. Muddat o‘tkazib yuborilsa majburiy ijroga yuborilishi mumkin.',
    }
  }, [daysWindow, isCourtOrder, isAppealed, isRepeatedYear])

  const currentScenario = FINE_GAME_SCENARIOS[gameIndex]

  const handleGameSelect = (optionIdx) => {
    if (gameChoice !== null) return
    setGameChoice(optionIdx)
    if (optionIdx === currentScenario.correctIndex && onSolveFineGame) {
      onSolveFineGame(currentScenario.id, currentScenario.xp)
    }
  }

  const nextScenario = () => {
    setGameChoice(null)
    setGameIndex((prev) => (prev + 1) % FINE_GAME_SCENARIOS.length)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
            <Calculator className="h-3.5 w-3.5" />
            Interaktiv bo‘lim • Jarimalar va BHM
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            BHM nima, jarimalar qancha va interaktiv hisoblagichlar
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Ma’muriy javobgarlik kodeksi (MJtK) asosida kundalik hayotda eng ko‘p uchraydigan
            jarimalar, 15/30 kunlik chegirmalar va talabalar uchun aqlli kalkulyatorlar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-2xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-900">
            2026-yil 1 BHM = {formatSum(CURRENT_BHM)}
          </div>
          <button
            type="button"
            onClick={onGoToQuiz}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            <HelpCircle className="h-3.5 w-3.5 text-amber-400" />
            <span>BHM testini yechish</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
        {FINES_TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="finesTabPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-slate-900"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: BHM NIMA & KALKULYATOR */}
        {activeTab === 'bhm' && (
          <motion.div
            key="bhm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Interactive BHM Calculator */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-extrabold text-slate-900">
                    Jonli BHM Kalkulyatori
                  </h2>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    1 BHM = {formatSum(CURRENT_BHM)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  BHM miqdorini kiriting yoki slayderdan tanlang — to‘liq summa va 15/30 kunlik
                  chegirmalar darhol hisoblanadi.
                </p>

                {/* Input + Slider */}
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-center">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      BHM baravari
                    </label>
                    <input
                      type="number"
                      min="0.1"
                      max="200"
                      step="0.1"
                      value={bhmMultiplier}
                      onChange={(e) => setBhmMultiplier(parseFloat(e.target.value) || 0)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-display text-lg font-bold text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex justify-between text-xs font-semibold text-slate-600">
                      <span>Slayder orqali tanlang</span>
                      <span className="text-blue-700">{safeBhm.toFixed(2).replace(/\.00$/, '')} BHM</span>
                    </label>
                    <input
                      type="range"
                      min="0.33"
                      max="60"
                      step="0.5"
                      value={Math.min(60, safeBhm)}
                      onChange={(e) => setBhmMultiplier(parseFloat(e.target.value))}
                      className="mt-3 w-full accent-blue-700"
                    />
                  </div>
                </div>

                {/* Preset Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {PRESET_BHM.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setBhmMultiplier(Number(preset.value.toFixed(2)))}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        Math.abs(safeBhm - preset.value) < 0.02
                          ? 'bg-blue-700 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {/* Results Cards */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-medium text-slate-500">To‘liq jarima (100%)</p>
                    <p className="mt-1.5 font-display text-lg font-extrabold text-slate-900">
                      {formatSum(fullFineSum)}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">30 kundan so‘ng / sudda</p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                    <p className="text-xs font-bold text-emerald-800">15 kun ichida (-50%)</p>
                    <p className="mt-1.5 font-display text-lg font-extrabold text-emerald-700">
                      {formatSum(discount15Sum)}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                      Tejaladi: {formatSum(fullFineSum - discount15Sum)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
                    <p className="text-xs font-bold text-blue-800">30 kun ichida (-30%)</p>
                    <p className="mt-1.5 font-display text-lg font-extrabold text-blue-700">
                      {formatSum(discount30Sum)}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-blue-700">
                      Tejaladi: {formatSum(fullFineSum - discount30Sum)}
                    </p>
                  </div>
                </div>
              </div>

              {/* BHM Explainer & History */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-sm">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Info className="h-5 w-5" />
                    <h2 className="font-display text-lg font-bold">BHM nima?</h2>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    <strong>Bazaviy hisoblash miqdori (BHM)</strong> — O‘zbekistonda ma’muriy
                    jarimalar, davlat bojlari, soliqlar va boshqa majburiy to‘lovlarni hisoblash
                    uchun Prezident farmoni bilan belgilanadigan yagona tayanch qiymat.
                  </p>
                  <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      BHM dinamikasi (LexUZ)
                    </p>
                    {BHM_HISTORY.map((row) => (
                      <div
                        key={row.year}
                        className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 text-xs"
                      >
                        <div>
                          <span className="font-bold text-white">{row.date}</span>
                          <span className="block text-[11px] text-slate-400">{row.doc}</span>
                        </div>
                        <span className="font-display text-sm font-extrabold text-amber-300">
                          {formatSum(row.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    BHM qayerlarda ishlatiladi?
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {BHM_USES.map((use) => (
                      <div key={use.id} className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs font-bold text-slate-900">{use.title}</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                          {use.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: KO'P UCHRAYDIGAN JARIMALAR */}
        {activeTab === 'fines' && (
          <motion.div
            key="fines"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={fineSearch}
                  onChange={(e) => setFineSearch(e.target.value)}
                  placeholder="Huquqbuzarlik yoki modda qidirish..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs sm:text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900">
                <input
                  type="checkbox"
                  checked={applyDiscountPreview}
                  onChange={(e) => setApplyDiscountPreview(e.target.checked)}
                  className="h-4 w-4 rounded accent-emerald-600"
                />
                <span>15 kunlik 50% chegirma bilan ko‘rsatish (MJtK 332¹)</span>
              </label>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {FINE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFineCategory(cat)}
                  className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    fineCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredFines.map((fine) => {
                const minSum = fine.minBhm * CURRENT_BHM
                const maxSum = fine.maxBhm * CURRENT_BHM
                const isRange = fine.minBhm !== fine.maxBhm
                const fullText = isRange
                  ? `${formatSum(minSum)} – ${formatSum(maxSum)}`
                  : formatSum(minSum)
                const discountedText = isRange
                  ? `${formatSum(minSum * 0.5)} – ${formatSum(maxSum * 0.5)}`
                  : formatSum(minSum * 0.5)

                return (
                  <motion.div
                    key={fine.id}
                    layout
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                          {fine.article}
                        </span>
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800">
                          {fine.bhmLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                        {fine.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {fine.description}
                      </p>

                      <div className="mt-4 rounded-xl bg-slate-50 p-3">
                        <p className="text-[11px] font-medium text-slate-500">
                          Jarima miqdori ({formatSum(CURRENT_BHM)} BHM bo‘yicha):
                        </p>
                        {applyDiscountPreview && fine.discountEligible ? (
                          <div className="mt-1">
                            <p className="text-xs text-slate-400 line-through">{fullText}</p>
                            <p className="font-display text-sm font-extrabold text-emerald-700">
                              15 kunda: {discountedText} (-50%)
                            </p>
                          </div>
                        ) : (
                          <p className="mt-1 font-display text-sm font-extrabold text-slate-900">
                            {fullText}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                      <p className="text-[11px] leading-relaxed text-slate-500">
                        {fine.extraNote}
                      </p>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[11px] font-semibold ${
                            fine.discountEligible ? 'text-emerald-700' : 'text-rose-600'
                          }`}
                        >
                          {fine.discountEligible ? '✓ 50% chegirma mavjud' : '• Sud / chegirmasiz'}
                        </span>
                        <a
                          href={fine.lexuzUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                        >
                          <span>MJtK (Lex.uz)</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 3: JARIMANI TOP! INTERAKTIV O'YIN */}
        {activeTab === 'game' && (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto max-w-3xl"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Gamepad2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-extrabold text-slate-900">
                      “Jarimani top!” — Huquqiy mini-o‘yin
                    </h2>
                    <p className="text-xs text-slate-500">
                      Vaziyat uchun qonuniy jarima miqdorini toping va +15 XP oling
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  Yechilgan: {solvedFinesGame.length} / {FINE_GAME_SCENARIOS.length}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>
                  Vaziyat {gameIndex + 1} / {FINE_GAME_SCENARIOS.length}
                </span>
                <span className="text-amber-700">+{currentScenario.xp} XP</span>
              </div>

              <div className="mt-3 rounded-2xl bg-slate-950 p-5 text-white">
                <p className="text-sm leading-relaxed sm:text-base">{currentScenario.scenario}</p>
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Ushbu huquqbuzarlik uchun jarima qancha?
              </p>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentScenario.options.map((opt, idx) => {
                  const isPicked = gameChoice === idx
                  const isCorrect = idx === currentScenario.correctIndex
                  let style =
                    'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40'

                  if (gameChoice !== null) {
                    if (isCorrect) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                    } else if (isPicked) {
                      style = 'border-rose-400 bg-rose-50 text-rose-900'
                    } else {
                      style = 'border-slate-200 bg-slate-50 text-slate-400'
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={gameChoice !== null}
                      onClick={() => handleGameSelect(idx)}
                      className={`flex items-center justify-between gap-2 rounded-2xl border p-4 text-left text-sm transition ${style}`}
                    >
                      <span>{opt}</span>
                      {gameChoice !== null && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {gameChoice !== null && isPicked && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                      )}
                    </button>
                  )
                })}
              </div>

              {gameChoice !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-700">
                      {currentScenario.article}
                    </span>
                    <span className="text-xs font-bold text-slate-700">
                      {currentScenario.minBhm === currentScenario.maxBhm
                        ? formatSum(currentScenario.minBhm * CURRENT_BHM)
                        : `${formatSum(currentScenario.minBhm * CURRENT_BHM)} – ${formatSum(
                            currentScenario.maxBhm * CURRENT_BHM,
                          )}`}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {currentScenario.explanation}
                  </p>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={nextScenario}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                      <span>Keyingi vaziyat →</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 4: STIPENDIYA & CHEGIRMA TEKSHIRGICHLARI */}
        {activeTab === 'tools' && (
          <motion.div
            key="tools"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {/* Stipendiya 30% Rule Calculator */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Stipendiya 30% qoidasi tekshirgichi
                  </h2>
                  <p className="text-xs text-slate-500">VMQ-59 qarori asosida</p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Semestrdagi jami fanlar soni:</span>
                    <span className="text-blue-700">{totalSubjects} ta</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="10"
                    value={totalSubjects}
                    onChange={(e) => setTotalSubjects(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-700"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>“Qoniqarli” (3 baho / 71 balldan past) fanlar soni:</span>
                    <span className="text-rose-600">{clampedThree} ta</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={totalSubjects}
                    value={clampedThree}
                    onChange={(e) => {
                      const val = Number(e.target.value)
                      setGradeThreeCount(val)
                      if (val > 0) setAllExcellent(false)
                    }}
                    className="mt-2 w-full accent-rose-600"
                  />
                </div>

                <div className="flex flex-col gap-2 pt-1 text-xs">
                  <label className="inline-flex items-center gap-2 text-slate-700">
                    <input
                      type="checkbox"
                      checked={allExcellent && clampedThree === 0}
                      disabled={clampedThree > 0}
                      onChange={(e) => setAllExcellent(e.target.checked)}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span>Barcha fanlar “a’lo” (86+ ball)</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-slate-700">
                    <input
                      type="checkbox"
                      checked={isPrivilegedStudent}
                      onChange={(e) => setIsPrivilegedStudent(e.target.checked)}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span>I–II guruh nogironligi yoki davlat ta’minotidagi yetim talaba</span>
                  </label>
                </div>

                {/* Bar */}
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>“3” baholar ulushi: {threePercent.toFixed(1)}%</span>
                    <span>Chegara: 30%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{ width: `${Math.min(100, threePercent)}%` }}
                      className={`h-full rounded-full transition-all ${
                        threePercent >= 30 ? 'bg-rose-500' : 'bg-emerald-500'
                      }`}
                    />
                  </div>
                </div>

                <div
                  className={`rounded-2xl border p-4 ${
                    stipendVerdict.tone === 'emerald'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : stipendVerdict.tone === 'rose'
                        ? 'border-rose-200 bg-rose-50 text-rose-900'
                        : 'border-blue-200 bg-blue-50 text-blue-900'
                  }`}
                >
                  <p className="font-display text-sm font-bold">{stipendVerdict.title}</p>
                  <p className="mt-1 text-xs leading-relaxed">{stipendVerdict.detail}</p>
                </div>
              </div>
            </div>

            {/* Discount Checker (MJtK 332-1) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Wallet className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Jarima chegirmasi tekshirgichi (MJtK 332¹)
                  </h2>
                  <p className="text-xs text-slate-500">50% yoki 30% chegirma shartlari</p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Jarima miqdori (BHMda):
                  </label>
                  <input
                    type="number"
                    min="0.33"
                    max="100"
                    step="0.5"
                    value={sampleFineBhm}
                    onChange={(e) => setSampleFineBhm(parseFloat(e.target.value) || 0)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Qaror topshirilganidan necha kun o‘tdi?
                  </label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[
                      { id: '1-15', label: '1–15 kun' },
                      { id: '16-30', label: '16–30 kun' },
                      { id: '30+', label: '30+ kun' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDaysWindow(opt.id)}
                        className={`rounded-xl py-2 text-xs font-semibold transition ${
                          daysWindow === opt.id
                            ? 'bg-slate-900 text-white'
                            : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-700">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isCourtOrder}
                      onChange={(e) => setIsCourtOrder(e.target.checked)}
                      className="h-4 w-4 accent-rose-600"
                    />
                    <span>Jarima sud tomonidan solingan</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isAppealed}
                      onChange={(e) => setIsAppealed(e.target.checked)}
                      className="h-4 w-4 accent-rose-600"
                    />
                    <span>Qaror ustidan shikoyat / protest bildirilgan</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isRepeatedYear}
                      onChange={(e) => setIsRepeatedYear(e.target.checked)}
                      className="h-4 w-4 accent-rose-600"
                    />
                    <span>1 yil davomida takror sodir etilgan</span>
                  </label>
                </div>

                <div
                  className={`rounded-2xl border p-4 ${
                    discountVerdict.tone === 'emerald'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : discountVerdict.tone === 'blue'
                        ? 'border-blue-200 bg-blue-50 text-blue-900'
                        : discountVerdict.tone === 'rose'
                          ? 'border-rose-200 bg-rose-50 text-rose-900'
                          : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold">{discountVerdict.title}</p>
                    <span className="font-display text-base font-extrabold">
                      {formatSum((sampleFineBhm || 0) * CURRENT_BHM * discountVerdict.payRatio)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed">{discountVerdict.detail}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
