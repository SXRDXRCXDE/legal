import { motion } from 'framer-motion'
import { FileText, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GLOSSARY_TERMS } from '../data/glossary'

export function GlossarySection() {
  const [search, setSearch] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const letters = useMemo(() => {
    const unique = Array.from(new Set(GLOSSARY_TERMS.map((t) => t.letter)))
    return unique.sort()
  }, [])

  const categories = useMemo(() => {
    return Array.from(new Set(GLOSSARY_TERMS.map((t) => t.category)))
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return GLOSSARY_TERMS.filter((item) => {
      const matchLetter = selectedLetter === 'all' || item.letter === selectedLetter
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory
      const matchSearch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      return matchLetter && matchCat && matchSearch
    })
  }, [search, selectedLetter, selectedCategory])

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
            <FileText className="h-3.5 w-3.5" />
            6-bo‘lim • Huquqiy lug‘at
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Yuridik atamalarning sodda izohli lug‘ati
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Talabalar qonunlarda eng ko‘p uchratadigan {GLOSSARY_TERMS.length} ta yuridik atama
            va ularning hayotiy misollari.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Atamani qidirish..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
          >
            <option value="all">Barcha sohalar</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Alphabetical Strip */}
      <div className="mt-6 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedLetter('all')}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
            selectedLetter === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          Hammasi
        </button>
        {letters.map((letter) => (
          <button
            key={letter}
            type="button"
            onClick={() => setSelectedLetter(letter)}
            className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
              selectedLetter === letter
                ? 'bg-violet-700 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Terms Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          So‘rovingiz bo‘yicha atama topilmadi.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700">
                    {item.category}
                  </span>
                  <span className="font-display text-xs font-extrabold text-slate-400">
                    {item.letter}
                  </span>
                </div>

                <h2 className="mt-2.5 font-display text-lg font-bold text-slate-900">
                  {item.term}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {item.definition}
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                <p className="rounded-xl bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-800">Misol:</strong> {item.example}
                </p>
                <p className="text-[11px] font-medium text-slate-400">Manba: {item.lawRef}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
