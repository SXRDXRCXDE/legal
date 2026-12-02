import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'
import { PROTECTION_STEPS, STUDENT_OBLIGATIONS, STUDENT_RIGHTS } from '../data/rights'

const TABS = [
  { id: 'rights', label: 'Talaba huquqlari' },
  { id: 'obligations', label: 'Talaba majburiyatlari' },
  { id: 'protection', label: 'Huquq buzilganda harakat rejasi' },
]

export function RightsSection() {
  const [activeTab, setActiveTab] = useState('rights')
  const [expandedId, setExpandedId] = useState(STUDENT_RIGHTS[0].id)

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          2-bo‘lim • Talaba huquqlari
        </span>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Talabalarning huquqlari, majburiyatlari va himoya mexanizmlari
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Stipendiya, kontrakt, ta’lim sifati, yotoqxona, akademik ta’til va mehnat huquqlaringiz
          haqida aniq ma’lumotlar.
        </p>
      </div>

      {/* Animated Tab Switcher */}
      <div className="mt-6 inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="rightsTabPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-slate-900"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'rights' && (
          <motion.div
            key="rights"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 space-y-3"
          >
            {STUDENT_RIGHTS.map((right) => {
              const isOpen = expandedId === right.id
              return (
                <div
                  key={right.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : right.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                        {right.category}
                      </span>
                      <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 sm:text-lg">
                        {right.title}
                      </h2>
                      <p className="mt-1 text-xs text-slate-600 sm:text-sm">{right.summary}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4">
                          <ul className="space-y-2">
                            {right.facts.map((fact, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                <span>{fact}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
                            <span className="text-xs font-medium text-slate-500">
                              Huquqiy asos: <strong className="text-slate-700">{right.lawRef}</strong>
                            </span>
                            <a
                              href={right.lexuzUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                            >
                              <span>Lex.uz rasmiy hujjat</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </motion.div>
        )}

        {activeTab === 'obligations' && (
          <motion.div
            key="obligations"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {STUDENT_OBLIGATIONS.map((ob, idx) => (
              <div
                key={ob.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 font-display text-sm font-bold text-amber-700">
                    {idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                    {ob.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{ob.description}</p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500">
                  Asos: {ob.lawRef}
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'protection' && (
          <motion.div
            key="protection"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 space-y-6"
          >
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div className="text-xs leading-relaxed text-amber-900 sm:text-sm">
                <strong>Muhim eslatma:</strong> Huquqingiz buzilganda hissiyotga berilmasdan, barcha
                murojaatlarni yozma shaklda qayd etib boring. Kirish raqami qo‘yilgan ariza — sizning
                eng kuchli yuridik dalilingizdir.
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PROTECTION_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 font-display text-base font-extrabold text-amber-400">
                      {item.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
