import { ExternalLink, Scale } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300 no-print">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-amber-400">
              <Scale className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-extrabold text-white">Student Legal</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Oliy ta’lim muassasalari talabalarining huquqiy ongini oshirish, o‘z huquq va
            majburiyatlarini o‘rgatish hamda qonunchilikni kundalik hayotda qo‘llashga yordam
            beruvchi ta’lim platformasi.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold text-white">Asosiy bo‘limlar</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-slate-400 transition hover:text-amber-300"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold text-white">Rasmiy manbalar</h3>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Platformadagi barcha normativ-huquqiy hujjatlar O‘zbekiston Respublikasi Qonunchilik
            ma’lumotlari milliy bazasi — LexUZ manbalariga asoslangan.
          </p>
          <a
            href="https://lex.uz"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-white/15"
          >
            <span>Lex.uz milliy bazasi</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-[11px] text-slate-500">
        © {CURRENT_YEAR} Student Legal — Talabalar uchun huquqiy bilimlar platformasi.
        Ma’lumotlar ta’lim va huquqiy savodxonlik maqsadida taqdim etilgan.
      </div>
    </footer>
  )
}
