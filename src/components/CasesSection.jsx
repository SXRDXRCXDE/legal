import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase, CheckCircle2, ExternalLink, Sparkles, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { LIFE_CASES } from '../data/cases'
import { LEGAL_DIRECTIONS } from '../data/directions'

export function CasesSection({ solvedCases, onMarkSolved }) {
  const [selectedDir, setSelectedDir] = useState('all')
  const [choicesByCase, setChoicesByCase] = useState({})

  const filtered = useMemo(() => {
    if (selectedDir === 'all') return LIFE_CASES
    return LIFE_CASES.filter((c) => c.directionId === selectedDir)
  }, [selectedDir])

  const handleSelectChoice = (caseItem, choiceIdx) => {
    const chosen = caseItem.choices[choiceIdx]
    setChoicesByCase((prev) => ({ ...prev, [caseItem.id]: choiceIdx }))
    if (chosen.isCorrect) {
      onMarkSolved(caseItem.id, caseItem.xp)
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700">
            <Briefcase className="h-3.5 w-3.5" />
            5-bo‘lim • Hayotiy vaziyatlar
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Talabalar duch keladigan real muammolar va qonuniy yechimlar
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Har bir vaziyatda to‘g‘ri huquqiy qarorni tanlang va qonunchilik bo‘yicha qadam-baqadam
            yechimni oching (+30 XP).
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800">
          Yechilgan vaziyatlar: {solvedCases.length} / {LIFE_CASES.length}
        </div>
      </div>

      {/* Filter pills */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setSelectedDir('all')}
          className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
            selectedDir === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          Barchasi ({LIFE_CASES.length})
        </button>
        {LEGAL_DIRECTIONS.filter((d) => LIFE_CASES.some((c) => c.directionId === d.id)).map(
          (dir) => (
            <button
              key={dir.id}
              type="button"
              onClick={() => setSelectedDir(dir.id)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedDir === dir.id
                  ? 'bg-rose-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {dir.shortTitle}
            </button>
          ),
        )}
      </div>

      {/* Cases List */}
      <div className="mt-6 space-y-6">
        {filtered.map((item) => {
          const pickedIdx = choicesByCase[item.id]
          const isSolved = solvedCases.includes(item.id)
          const pickedChoice = pickedIdx !== undefined ? item.choices[pickedIdx] : null

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700">
                  {item.badge}
                </span>
                {isSolved ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Hal qilingan (+{item.xp} XP)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                    <Sparkles className="h-3.5 w-3.5" />+{item.xp} XP
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                {item.title}
              </h2>

              <div className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                {item.situation}
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Siz qanday yo‘l tutardingiz?
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 lg:grid-cols-3">
                  {item.choices.map((choice, idx) => {
                    const active = pickedIdx === idx
                    let btnStyle =
                      'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/40'
                    if (active) {
                      btnStyle = choice.isCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                        : 'border-rose-400 bg-rose-50 text-rose-900'
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectChoice(item, idx)}
                        className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-xs leading-relaxed transition ${btnStyle}`}
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-700">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{choice.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <AnimatePresence>
                {(pickedChoice || isSolved) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
                      {pickedChoice && (
                        <div
                          className={`flex items-start gap-2.5 rounded-2xl p-3.5 text-xs leading-relaxed sm:text-sm ${
                            pickedChoice.isCorrect
                              ? 'bg-emerald-50 text-emerald-900'
                              : 'bg-rose-50 text-rose-900'
                          }`}
                        >
                          {pickedChoice.isCorrect ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          ) : (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                          )}
                          <span>{pickedChoice.feedback}</span>
                        </div>
                      )}

                      {(pickedChoice?.isCorrect || isSolved) && (
                        <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4 sm:p-5">
                          <h3 className="font-display text-sm font-bold text-slate-900">
                            Qonuniy yechim ({item.lawRef})
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                            {item.legalSolution}
                          </p>
                          <div className="mt-3 space-y-1.5">
                            {item.steps.map((st, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-2 text-xs text-slate-800"
                              >
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                                  {idx + 1}
                                </span>
                                <span className="pt-0.5">{st}</span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-4">
                            <a
                              href={item.lexuzUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                            >
                              <span>Lex.uz da qonunni ko‘rish</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
