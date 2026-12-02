import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { LEGAL_DIRECTIONS } from '../data/directions'
import { KNOWLEDGE_ARTICLES } from '../data/knowledge'
import { DirectionIcon } from './DirectionIcon'

export function KnowledgeSection({
  selectedDirection,
  onSelectDirection,
  readArticles,
  onMarkRead,
}) {
  const [search, setSearch] = useState('')
  const [activeArticle, setActiveArticle] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return KNOWLEDGE_ARTICLES.filter((art) => {
      const matchDir = !selectedDirection || art.directionId === selectedDirection
      const matchSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.subtitle.toLowerCase().includes(q) ||
        art.lawNumber.toLowerCase().includes(q)
      return matchDir && matchSearch
    })
  }, [selectedDirection, search])

  const getDirection = (id) => LEGAL_DIRECTIONS.find((d) => d.id === id)

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <BookOpen className="h-3.5 w-3.5" />
            1-bo‘lim • Huquqiy bilimlar
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Talabalar uchun muhim qonunlar va sodda izohlar
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Murakkab yuridik moddalar sodda o‘zbek tilida tushuntirilgan. Har bir maqolani o‘qib
            chiqib, +25 XP ball oling.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mavzu yoki qonun qidirish..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Direction Filter Pills */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => onSelectDirection(null)}
          className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
            !selectedDirection
              ? 'bg-slate-900 text-white shadow-sm'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          Barcha yo‘nalishlar ({KNOWLEDGE_ARTICLES.length})
        </button>

        {LEGAL_DIRECTIONS.map((dir) => {
          const isSelected = selectedDirection === dir.id
          return (
            <button
              key={dir.id}
              type="button"
              onClick={() => onSelectDirection(dir.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                isSelected
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <DirectionIcon name={dir.icon} className="h-3.5 w-3.5" />
              <span>{dir.shortTitle}</span>
            </button>
          )
        })}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          So‘rovingiz bo‘yicha maqolalar topilmadi. Filtrlarni tozalab ko‘ring.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => {
            const dir = getDirection(article.directionId)
            const isRead = readArticles.includes(article.id)
            return (
              <motion.article
                key={article.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        dir?.accent.badge || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {dir && <DirectionIcon name={dir.icon} className="h-3 w-3" />}
                      {dir?.shortTitle}
                    </span>

                    {isRead ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        O‘qilgan
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                        <Sparkles className="h-3 w-3" />+{article.xp} XP
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{article.subtitle}</p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{article.lawNumber}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="flex-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      Batafsil o‘qish
                    </button>
                    <a
                      href={article.lexuzUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                      title="Lex.uz rasmiy hujjat"
                    >
                      <span>Lex.uz</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      )}

      {/* Article Detail Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {activeArticle.lawNumber} • {activeArticle.lawDate}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {activeArticle.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-6">
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                    Sodda tushuntirish
                  </h3>
                  <div className="mt-2 space-y-3 text-sm leading-relaxed text-slate-700">
                    {activeArticle.simpleExplanation.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Asosiy moddalar va qoidalar
                  </h3>
                  <div className="mt-3 space-y-3">
                    {activeArticle.keyArticles.map((item, idx) => (
                      <div key={idx} className="rounded-xl bg-white p-3.5 border border-slate-200/70">
                        <p className="text-xs font-bold text-blue-700">{item.article}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Talaba uchun amaliy maslahatlar
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {activeArticle.studentTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <a
                  href={activeArticle.lexuzUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  <span>Lex.uz da rasmiy matnni ochish</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {readArticles.includes(activeArticle.id) ? (
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 px-4 py-2.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    O‘qilgan (+{activeArticle.xp} XP olingan)
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onMarkRead(activeArticle.id, activeArticle.xp)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-600"
                  >
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    O‘qilgan deb belgilash (+{activeArticle.xp} XP)
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
