import { motion } from 'framer-motion'
import { Bookmark, BookmarkCheck, ExternalLink, Library, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { LEGAL_DIRECTIONS } from '../data/directions'
import { LEXUZ_DOCUMENTS } from '../data/lexuzLibrary'

const DOC_TYPES = ['Barchasi', 'Konstitutsiya', 'Kodeks', 'Qonun', 'Qaror', 'Saqlanganlar']

const TYPE_STYLES = {
  Konstitutsiya: 'bg-blue-100 text-blue-800',
  Kodeks: 'bg-indigo-100 text-indigo-800',
  Qonun: 'bg-emerald-100 text-emerald-800',
  Qaror: 'bg-amber-100 text-amber-800',
}

export function LibrarySection({ savedDocs, onToggleSave }) {
  const [search, setSearch] = useState('')
  const [selectedType, setSelectedType] = useState('Barchasi')
  const [selectedDir, setSelectedDir] = useState('all')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return LEXUZ_DOCUMENTS.filter((doc) => {
      const matchType =
        selectedType === 'Barchasi'
          ? true
          : selectedType === 'Saqlanganlar'
            ? savedDocs.includes(doc.id)
            : doc.type === selectedType
      const matchDir = selectedDir === 'all' || doc.directionIds.includes(selectedDir)
      const matchSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.docNumber.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q)
      return matchType && matchDir && matchSearch
    })
  }, [search, selectedType, selectedDir, savedDocs])

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            <Library className="h-3.5 w-3.5" />
            3-bo‘lim • LexUZ kutubxonasi
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Rasmiy normativ-huquqiy hujjatlar kutubxonasi
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            O‘zbekiston Respublikasi Qonunchilik ma’lumotlari milliy bazasi (lex.uz) dagi barcha
            asosiy hujjatlarga to‘g‘ridan-to‘g‘ri havolalar.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Hujjat nomi yoki raqami..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <select
            value={selectedDir}
            onChange={(e) => setSelectedDir(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="all">Barcha yo‘nalishlar</option>
            {LEGAL_DIRECTIONS.map((dir) => (
              <option key={dir.id} value={dir.id}>
                {dir.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Type Tabs */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        {DOC_TYPES.map((type) => {
          const isActive = selectedType === type
          const label =
            type === 'Saqlanganlar' ? `Saqlanganlar (${savedDocs.length})` : type
          return (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Documents List */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          Tanlangan mezonlar bo‘yicha hujjat topilmadi.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((doc) => {
            const isSaved = savedDocs.includes(doc.id)
            return (
              <motion.div
                key={doc.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          TYPE_STYLES[doc.type] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {doc.type}
                      </span>
                      <span className="text-xs font-semibold text-slate-600">
                        {doc.docNumber} • {doc.date}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(doc.id)}
                      className={`rounded-lg p-1.5 transition ${
                        isSaved
                          ? 'bg-amber-50 text-amber-600'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                      }`}
                      title={isSaved ? 'Saqlanganlardan olib tashlash' : 'Saqlab qo‘yish'}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-4 w-4" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <h2 className="mt-3 font-display text-base font-bold text-slate-900 sm:text-lg">
                    {doc.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {doc.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {doc.keyTopics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <span className="text-[11px] font-medium text-emerald-700">
                    ✓ Rasmiy Lex.uz manbasi
                  </span>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                  >
                    <span>Lex.uz rasmiy matn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </section>
  )
}
