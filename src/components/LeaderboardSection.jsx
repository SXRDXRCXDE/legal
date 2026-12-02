import { motion } from 'framer-motion'
import {
  Award,
  BookOpen,
  BookmarkCheck,
  CheckCircle2,
  Edit3,
  Landmark,
  Lock,
  Printer,
  RotateCcw,
  Scale,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { ACHIEVEMENT_BADGES, INITIAL_STUDENTS } from '../data/leaderboard'

const CERTIFICATE_DATE = new Date().toLocaleDateString('uz-UZ')

const BADGE_ICONS = {
  BookOpen,
  Landmark,
  Scale,
  Award,
  BookmarkCheck,
  Sparkles,
}

export function LeaderboardSection({
  progress,
  level,
  unlockedBadges,
  certificateUnlocked,
  onUpdateProfile,
  onResetProgress,
}) {
  const [editingProfile, setEditingProfile] = useState(false)
  const [nameInput, setNameInput] = useState(progress.profile.name)
  const [uniInput, setUniInput] = useState(progress.profile.university)
  const [previewSampleCert, setPreviewSampleCert] = useState(false)

  const handleSaveProfile = (e) => {
    e.preventDefault()
    onUpdateProfile(nameInput, uniInput)
    setEditingProfile(false)
  }

  const leaderboard = useMemo(() => {
    const userEntry = {
      id: 'current-user',
      name: progress.profile.name,
      university: progress.profile.university,
      xp: progress.xp,
      quizzesPassed: progress.quizResults.filter((q) => q.percentage >= 70).length,
      badgesCount: unlockedBadges.length,
      isCurrentUser: true,
    }
    return [...INITIAL_STUDENTS, userEntry].sort((a, b) => b.xp - a.xp)
  }, [progress, unlockedBadges.length])

  const levelPercent = Math.min(100, Math.round((progress.xp / level.nextTarget) * 100))
  const showCertificate = certificateUnlocked || previewSampleCert

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between no-print">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-700">
            <Trophy className="h-3.5 w-3.5" />
            7-bo‘lim • Reyting va yutuqlar
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Faol talabalar reytingi, ballar va sertifikat
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Darslarni o‘qib, testlarni topshirib va vaziyatlarni hal qilib XP to‘plang hamda
            sertifikat oling.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Natijalarni nolga tushirish
        </button>
      </div>

      {/* Profile & Level Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 no-print">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Talaba profili
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                {progress.profile.name}
              </h2>
              <p className="text-xs text-slate-500">{progress.profile.university}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setNameInput(progress.profile.name)
                setUniInput(progress.profile.university)
                setEditingProfile((v) => !v)
              }}
              className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              title="Ism va OTMni tahrirlash"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          </div>

          {editingProfile && (
            <form onSubmit={handleSaveProfile} className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="F.I.Sh. (sertifikat uchun)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                value={uniInput}
                onChange={(e) => setUniInput(e.target.value)}
                placeholder="OTM nomi"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-slate-900 py-2 text-xs font-bold text-white hover:bg-blue-700"
              >
                Saqlash
              </button>
            </form>
          )}

          <div className="mt-5 rounded-2xl bg-slate-950 p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Darajangiz</span>
              <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                {level.title}
              </span>
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-white">
              {progress.xp} XP
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                animate={{ width: `${levelPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-blue-400"
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              Keyingi bosqichgacha: {Math.max(0, level.nextTarget - progress.xp)} XP
            </p>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Respublika talabalari reytingi
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-semibold text-slate-500">
                  <th className="py-2.5 pr-3">O‘rin</th>
                  <th className="py-2.5 pr-3">Talaba va OTM</th>
                  <th className="py-2.5 pr-3 text-center">Testlar</th>
                  <th className="py-2.5 pr-3 text-center">Nishonlar</th>
                  <th className="py-2.5 text-right">Ball</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaderboard.map((st, idx) => (
                  <tr
                    key={st.id}
                    className={
                      st.isCurrentUser ? 'bg-blue-50/80 font-semibold text-slate-900' : ''
                    }
                  >
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${
                          idx === 0
                            ? 'bg-amber-100 text-amber-800'
                            : idx === 1
                              ? 'bg-slate-200 text-slate-800'
                              : idx === 2
                                ? 'bg-orange-100 text-orange-800'
                                : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-slate-900">
                        {st.name}{' '}
                        {st.isCurrentUser && (
                          <span className="ml-1 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] text-white">
                            Siz
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500">{st.university}</p>
                    </td>
                    <td className="py-3 pr-3 text-center text-xs text-slate-600">
                      {st.quizzesPassed}
                    </td>
                    <td className="py-3 pr-3 text-center text-xs text-slate-600">
                      {st.badgesCount}
                    </td>
                    <td className="py-3 text-right font-display font-bold text-blue-700">
                      {st.xp} XP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="no-print">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Yutuqlar va nishonlar ({unlockedBadges.length} / {ACHIEVEMENT_BADGES.length})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const Icon = BADGE_ICONS[badge.icon] || Award
            const unlocked = badge.check(progress)
            return (
              <div
                key={badge.id}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 transition ${
                  unlocked
                    ? 'border-emerald-200 bg-white shadow-sm'
                    : 'border-slate-200 bg-slate-50/70 opacity-75'
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    unlocked
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {unlocked ? <Icon className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      {badge.title}
                    </h3>
                    {unlocked && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{badge.description}</p>
                  <span className="mt-2 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                    Shart: {badge.requirement}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Certificate Section */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Huquqiy savodxonlik sertifikati
            </h2>
            <p className="text-xs text-slate-600">
              Istalgan testdan 70%+ natija oling yoki 100 XP to‘plab rasmiy sertifikatni oching.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!certificateUnlocked && (
              <button
                type="button"
                onClick={() => setPreviewSampleCert((v) => !v)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {previewSampleCert ? 'Namunani yopish' : 'Namuna sifatida ko‘rish'}
              </button>
            )}
            {showCertificate && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
              >
                <Printer className="h-4 w-4" />
                <span>Sertifikatni chop etish / PDF</span>
              </button>
            )}
          </div>
        </div>

        {showCertificate ? (
          <div
            id="printable-certificate"
            className="relative overflow-hidden rounded-3xl border-4 border-double border-amber-400 bg-white p-8 shadow-lg sm:p-12"
          >
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-amber-400">
                <Scale className="h-7 w-7" />
              </div>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-amber-600">
                Student Legal Platform
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                SERTIFIKAT
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Talabalarning huquqiy savodxonligini oshirish dasturini muvaffaqiyatli yakunlagani
                uchun taqdim etiladi
              </p>

              <p className="mt-6 font-display text-2xl font-extrabold text-blue-800 sm:text-3xl">
                {progress.profile.name}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-600">
                {progress.profile.university}
              </p>

              <p className="mt-5 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                O‘zbekiston Respublikasi Konstitutsiyasi, “Ta’lim to‘g‘risida”gi Qonun, Mehnat
                kodeksi hamda LexUZ rasmiy qonunchilik hujjatlari bo‘yicha{' '}
                <strong>{level.title}</strong> darajasida bilim ko‘rsatdi ({progress.xp} XP).
              </p>

              <div className="mt-8 flex w-full max-w-lg items-center justify-between border-t border-slate-200 pt-5 text-xs text-slate-500">
                <span>Sana: {CERTIFICATE_DATE}</span>
                <span>Manba: LexUZ asosida</span>
                <span>ID: SL-2026-{Math.max(1001, progress.xp + 1000)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <Lock className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 font-display text-base font-bold text-slate-800">
              Sertifikat hali qulflangan
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Hozirgi balingiz: {progress.xp} XP. Sertifikatni ochish uchun kamida 1 ta testdan
              70%+ natija oling yoki 100 XP to‘plang.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
