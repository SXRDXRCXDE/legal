import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  Calculator,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { useState } from 'react'
import { LEGAL_DIRECTIONS } from '../data/directions'
import { QUIZ_QUESTIONS } from '../data/quizzes'
import { DirectionIcon } from './DirectionIcon'

export function QuizSection({ quizResults, onRecordResult, onGoToCertificate }) {
  const [activeQuiz, setActiveQuiz] = useState(null) // { id, title, questions }
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [answers, setAnswers] = useState([]) // { questionId, isCorrect, chosen }
  const [finished, setFinished] = useState(false)

  const startQuiz = (topicId, title) => {
    const pool =
      topicId === 'general'
        ? [
            ...QUIZ_QUESTIONS.filter((q) => q.directionId !== 'jarimalar-bhm').slice(0, 9),
            ...QUIZ_QUESTIONS.filter((q) => q.directionId === 'jarimalar-bhm').slice(0, 3),
          ]
        : QUIZ_QUESTIONS.filter((q) => q.directionId === topicId)
    setActiveQuiz({ id: topicId, title, questions: pool })
    setCurrentIdx(0)
    setSelectedOption(null)
    setAnswers([])
    setFinished(false)
  }

  const handleChoose = (optionIdx) => {
    if (selectedOption !== null) return
    const question = activeQuiz.questions[currentIdx]
    const isCorrect = optionIdx === question.correctIndex
    setSelectedOption(optionIdx)
    setAnswers((prev) => [...prev, { question, chosen: optionIdx, isCorrect }])
  }

  const handleNext = () => {
    if (currentIdx + 1 < activeQuiz.questions.length) {
      setCurrentIdx((i) => i + 1)
      setSelectedOption(null)
    } else {
      const score = answers.filter((a) => a.isCorrect).length
      const total = activeQuiz.questions.length
      const percentage = Math.round((score / total) * 100)
      onRecordResult({
        topicId: activeQuiz.id,
        title: activeQuiz.title,
        score,
        total,
        percentage,
        date: new Date().toLocaleDateString('uz-UZ'),
      })
      setFinished(true)
    }
  }

  const getBestResult = (topicId) => quizResults.find((r) => r.topicId === topicId)

  // Topic selection view
  if (!activeQuiz) {
    const generalBest = getBestResult('general')
    return (
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
            <HelpCircle className="h-3.5 w-3.5" />
            4-bo‘lim • Bilimlarni sinash
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Interaktiv huquqiy testlar va imtihonlar
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Har bir to‘g‘ri javob uchun +10 XP, 70% dan yuqori natija uchun esa qo‘shimcha +20 XP va
            sertifikat olish huquqini qo‘lga kiriting.
          </p>
        </div>

        {/* Featured General Exam */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8"
        >
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
              <Award className="h-3.5 w-3.5" />
              Sertifikat imtihoni
            </span>
            <h2 className="font-display text-xl font-extrabold sm:text-2xl">
              Umumiy huquqiy imtihon (12 ta savol)
            </h2>
            <p className="max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              Konstitutsiya, Ta’lim qonuni, stipendiya, ijara, mehnat huquqi hamda BHM va MJtK
              jarimalari bo‘yicha kompleks bilimlaringizni sinab ko‘ring.
            </p>
            {generalBest && (
              <p className="text-xs font-semibold text-emerald-300">
                Eng yaxshi natijangiz: {generalBest.score}/{generalBest.total} (
                {generalBest.percentage}%)
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => startQuiz('general', 'Umumiy huquqiy imtihon')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-300"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Imtihonni boshlash</span>
          </button>
        </motion.div>

        {/* 8 Topic Quizzes + BHM & Jarimalar */}
        <h2 className="mt-10 font-display text-lg font-bold text-slate-900">
          Yo‘nalishlar bo‘yicha mavzuli testlar
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(() => {
            const bhmBest = getBestResult('jarimalar-bhm')
            const bhmCount = QUIZ_QUESTIONS.filter(
              (q) => q.directionId === 'jarimalar-bhm',
            ).length
            return (
              <motion.div
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-amber-50/40 p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                      <Calculator className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                      {bhmCount} savol • Yangi
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900">
                    Jarimalar va BHM miqdori (MJtK)
                  </h3>
                  {bhmBest && (
                    <p className="mt-2 text-xs font-semibold text-emerald-700">
                      Natija: {bhmBest.score}/{bhmBest.total} ({bhmBest.percentage}%)
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => startQuiz('jarimalar-bhm', 'Jarimalar va BHM miqdori (MJtK)')}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>{bhmBest ? 'Qayta topshirish' : 'Testni boshlash'}</span>
                </button>
              </motion.div>
            )
          })()}
          {LEGAL_DIRECTIONS.map((dir) => {
            const best = getBestResult(dir.id)
            const count = QUIZ_QUESTIONS.filter((q) => q.directionId === dir.id).length
            return (
              <motion.div
                key={dir.id}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${dir.accent.bg} ${dir.accent.text}`}
                    >
                      <DirectionIcon name={dir.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {count} savol
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900">
                    {dir.title}
                  </h3>
                  {best && (
                    <p className="mt-2 text-xs font-semibold text-emerald-700">
                      Natija: {best.score}/{best.total} ({best.percentage}%)
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => startQuiz(dir.id, dir.title)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>{best ? 'Qayta topshirish' : 'Testni boshlash'}</span>
                </button>
              </motion.div>
            )
          })}
        </div>
      </section>
    )
  }

  // Results Screen
  if (finished) {
    const score = answers.filter((a) => a.isCorrect).length
    const total = activeQuiz.questions.length
    const percentage = Math.round((score / total) * 100)
    const passed = percentage >= 70

    return (
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8"
        >
          <div className="text-center">
            <span
              className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl ${
                passed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              {passed ? <Award className="h-8 w-8" /> : <Sparkles className="h-8 w-8" />}
            </span>
            <h1 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
              {passed ? 'Tabriklaymiz! Test muvaffaqiyatli topshirildi' : 'Yaxshi urinish!'}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{activeQuiz.title}</p>

            <div className="mt-6 flex items-center justify-center gap-6">
              <div className="rounded-2xl bg-slate-50 px-6 py-4">
                <p className="text-xs text-slate-500">To‘g‘ri javoblar</p>
                <p className="font-display text-2xl font-extrabold text-slate-900">
                  {score} / {total}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-6 py-4">
                <p className="text-xs text-slate-500">Natija</p>
                <p
                  className={`font-display text-2xl font-extrabold ${
                    passed ? 'text-emerald-600' : 'text-amber-600'
                  }`}
                >
                  {percentage}%
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => startQuiz(activeQuiz.id, activeQuiz.title)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                Qayta topshirish
              </button>
              <button
                type="button"
                onClick={() => setActiveQuiz(null)}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Boshqa testlar
              </button>
              {passed && (
                <button
                  type="button"
                  onClick={onGoToCertificate}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  <Award className="h-4 w-4" />
                  Sertifikatni ko‘rish
                </button>
              )}
            </div>
          </div>

          {/* Review Answers */}
          <div className="mt-8 space-y-3 border-t border-slate-100 pt-6">
            <h2 className="font-display text-sm font-bold text-slate-900">
              Javoblar tahlili
            </h2>
            {answers.map((ans, idx) => (
              <div
                key={ans.question.id}
                className={`rounded-2xl border p-4 text-xs ${
                  ans.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-rose-200 bg-rose-50/50'
                }`}
              >
                <p className="font-semibold text-slate-900">
                  {idx + 1}. {ans.question.question}
                </p>
                <p className="mt-1 text-slate-700">
                  To‘g‘ri javob:{' '}
                  <strong>{ans.question.options[ans.question.correctIndex]}</strong>
                </p>
                <p className="mt-1 text-slate-600">{ans.question.explanation}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    )
  }

  // Active Question Screen
  const question = activeQuiz.questions[currentIdx]
  const progressPercent = Math.round(((currentIdx + 1) / activeQuiz.questions.length) * 100)

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveQuiz(null)}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900"
        >
          ← Testlar ro‘yxatiga qaytish
        </button>
        <span className="text-xs font-bold text-slate-700">
          Savol {currentIdx + 1} / {activeQuiz.questions.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <motion.div
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.3 }}
          className="h-full rounded-full bg-blue-600"
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
            {activeQuiz.title}
          </span>

          <h2 className="mt-3 font-display text-lg font-bold text-slate-900 sm:text-xl">
            {question.question}
          </h2>

          <div className="mt-6 space-y-3">
            {question.options.map((option, idx) => {
              const isSelected = selectedOption === idx
              const isCorrect = idx === question.correctIndex
              let optionClass =
                'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40'

              if (selectedOption !== null) {
                if (isCorrect) {
                  optionClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                } else if (isSelected) {
                  optionClass = 'border-rose-400 bg-rose-50 text-rose-900'
                } else {
                  optionClass = 'border-slate-200 bg-slate-50 text-slate-400'
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => handleChoose(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition ${optionClass}`}
                >
                  <span>{option}</span>
                  {selectedOption !== null && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {selectedOption !== null && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                  )}
                </button>
              )
            })}
          </div>

          {selectedOption !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Huquqiy izoh • {question.lawRef}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {question.explanation}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={question.lexuzUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <span>Manba: Lex.uz</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
                >
                  {currentIdx + 1 < activeQuiz.questions.length
                    ? 'Keyingi savol →'
                    : 'Natijani ko‘rish'}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
