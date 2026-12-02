import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileText,
  Gamepad2,
  HelpCircle,
  Library,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { LEGAL_DIRECTIONS } from '../data/directions'
import { CURRENT_BHM, formatSum } from '../data/fines'
import { LEXUZ_DOCUMENTS } from '../data/lexuzLibrary'
import { DirectionIcon } from './DirectionIcon'

const PLATFORM_SECTIONS = [
  {
    id: 'knowledge',
    title: '1. Huquqiy bilimlar',
    desc: 'Talabalar uchun muhim qonunlar, moddalar va ularning sodda izohlari.',
    icon: BookOpen,
    color: 'bg-blue-50 text-blue-700',
  },
  {
    id: 'rights',
    title: '2. Talaba huquqlari',
    desc: 'Stipendiya, kontrakt, ta’lim, yotoqxona, akademik ta’til va mehnat huquqlari.',
    icon: ShieldCheck,
    color: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 'library',
    title: '3. LexUZ kutubxonasi',
    desc: 'Konstitutsiya, kodeks, qonun va qarorlarning rasmiy lex.uz havolalari.',
    icon: Library,
    color: 'bg-indigo-50 text-indigo-700',
  },
  {
    id: 'quiz',
    title: '4. Bilimlarni sinash',
    desc: '8 ta yo‘nalish bo‘yicha interaktiv testlar va umumiy imtihon.',
    icon: HelpCircle,
    color: 'bg-amber-50 text-amber-700',
  },
  {
    id: 'cases',
    title: '5. Hayotiy vaziyatlar',
    desc: 'Talabalar duch keladigan real huquqiy muammolar va ularning qonuniy yechimlari.',
    icon: Briefcase,
    color: 'bg-rose-50 text-rose-700',
  },
  {
    id: 'glossary',
    title: '6. Huquqiy lug‘at',
    desc: 'Yuridik atamalarning sodda va tushunarli izohli lug‘ati.',
    icon: FileText,
    color: 'bg-violet-50 text-violet-700',
  },
  {
    id: 'leaderboard',
    title: '7. Reyting va yutuqlar',
    desc: 'Faol talabalar reytingi, XP ballar, nishonlar va sertifikat.',
    icon: Award,
    color: 'bg-cyan-50 text-cyan-700',
  },
  {
    id: 'fines',
    title: 'Jarimalar va BHM kalkulyatori',
    desc: 'BHM miqdori, ko‘p uchraydigan MJtK jarimalari, 50% chegirma va interaktiv o‘yin.',
    icon: Calculator,
    color: 'bg-amber-50 text-amber-800',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
}

export function HomeSection({ onNavigate, onSelectDirection, progress, level }) {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:items-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>LexUZ rasmiy qonunchilik manbalari asosida</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Student Legal —{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-blue-300 bg-clip-text text-transparent">
                Talabalar uchun huquqiy bilimlar platformasi
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Oliy ta’lim muassasalari talabalarining huquqiy savodxonligini oshirish, o‘z huquq va
              majburiyatlarini o‘rgatish hamda qonunchilikni kundalik hayotda qo‘llash
              ko‘nikmalarini shakllantirishga mo‘ljallangan interaktiv platforma.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('knowledge')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                <BookOpen className="h-4 w-4" />
                <span>Bilimlarni o‘rganish</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-400/50 hover:bg-slate-800"
              >
                <HelpCircle className="h-4 w-4 text-amber-400" />
                <span>Testdan o‘tish</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('cases')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <Briefcase className="h-4 w-4 text-rose-300" />
                <span>Hayotiy vaziyatlar</span>
              </button>
            </div>
          </motion.div>

          {/* Right Live Stats Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Sizning faolligingiz
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {progress.profile.name}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {level.title}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-xs text-slate-400">To‘plangan ball</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-amber-400">
                    {progress.xp} XP
                  </p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-xs text-slate-400">O‘qilgan darslar</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-blue-300">
                    {progress.readArticles.length} / 8
                  </p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-xs text-slate-400">Yechilgan vaziyatlar</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-emerald-300">
                    {progress.solvedCases.length} / 8
                  </p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-xs text-slate-400">LexUZ hujjatlari</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-indigo-300">
                    {LEXUZ_DOCUMENTS.length} ta
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-xs">
                <span className="text-emerald-200">
                  Barcha ma’lumotlar rasmiy <strong>lex.uz</strong> hujjatlari bilan bog‘langan
                </span>
                <a
                  href="https://lex.uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-300 hover:underline"
                >
                  Lex.uz <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BHM & Jarimalar tezkor interaktiv bloki */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                <Calculator className="h-3.5 w-3.5" />
                1 BHM = {formatSum(CURRENT_BHM)} (2026)
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-300">
                15 kunda to‘lansa -50% chegirma
              </span>
            </div>
            <h2 className="font-display text-xl font-extrabold sm:text-2xl">
              BHM kalkulyatori, MJtK jarimalari va “Jarimani top!” o‘yini
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              Mayda bezorilik, haqorat, jamoat joyida chekish, tungi shovqin va yo‘l harakati
              jarimalarini so‘mda hisoblang, stipendiya 30% qoidasini tekshiring va mini-o‘yinda XP
              to‘plang.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('fines')}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-amber-300 sm:text-sm"
            >
              <Calculator className="h-4 w-4" />
              <span>BHM kalkulyatori</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('fines')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/15 sm:text-sm"
            >
              <Gamepad2 className="h-4 w-4 text-amber-300" />
              <span>Jarimani top!</span>
            </button>
          </div>
        </div>
      </section>

      {/* 8 Asosiy huquqiy yo'nalishlar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              8 ta asosiy modul
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Asosiy huquqiy yo‘nalishlar
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Istalgan yo‘nalishni tanlab, unga oid qonunlarning sodda izohi va LexUZ rasmiy
              manbalariga o‘ting.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            <span>Barcha rasmiy hujjatlar</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {LEGAL_DIRECTIONS.map((dir) => (
            <motion.button
              key={dir.id}
              type="button"
              variants={cardVariants}
              whileHover={{ y: -4 }}
              onClick={() => onSelectDirection(dir.id)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-shadow hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${dir.accent.bg} ${dir.accent.text}`}
                  >
                    <DirectionIcon name={dir.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                    LexUZ
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-blue-700">
                  {dir.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{dir.summary}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-blue-700">
                <span className="truncate text-slate-500 font-normal">{dir.lawRef}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* 7 Asosiy bo'limlar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Platforma tuzilmasi
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Platformaning 7 ta asosiy bo‘limi
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Nazariy bilimlardan tortib hayotiy muammolar yechimi, testlar va sertifikatgacha
              bo‘lgan yagona ekotizim.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_SECTIONS.map((sec) => {
              const Icon = sec.icon
              return (
                <motion.button
                  key={sec.id}
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onNavigate(sec.id)}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-left transition hover:border-blue-300 hover:bg-white hover:shadow-sm"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${sec.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700">
                        {sec.title}
                      </h3>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-700" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{sec.desc}</p>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
