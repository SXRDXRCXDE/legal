import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CasesSection } from './components/CasesSection'
import { FinesSection } from './components/FinesSection'
import { Footer } from './components/Footer'
import { GlossarySection } from './components/GlossarySection'
import { HomeSection } from './components/HomeSection'
import { KnowledgeSection } from './components/KnowledgeSection'
import { LeaderboardSection } from './components/LeaderboardSection'
import { LibrarySection } from './components/LibrarySection'
import { Navbar } from './components/Navbar'
import { QuizSection } from './components/QuizSection'
import { RightsSection } from './components/RightsSection'
import { useProgress } from './hooks/useProgress'

const VALID_SECTIONS = new Set([
  'home',
  'knowledge',
  'rights',
  'fines',
  'library',
  'quiz',
  'cases',
  'glossary',
  'leaderboard',
])

function getInitialSection() {
  const hash = window.location.hash.replace('#', '')
  return VALID_SECTIONS.has(hash) ? hash : 'home'
}

function App() {
  const [activeSection, setActiveSection] = useState(getInitialSection)
  const [selectedDirection, setSelectedDirection] = useState(null)

  const {
    progress,
    level,
    unlockedBadges,
    certificateUnlocked,
    markArticleRead,
    markCaseSolved,
    markFineGameSolved,
    toggleSavedDoc,
    recordQuizResult,
    updateProfile,
    resetProgress,
  } = useProgress()

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (VALID_SECTIONS.has(hash)) {
        setActiveSection(hash)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (sectionId) => {
    setActiveSection(sectionId)
    window.location.hash = sectionId
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectDirectionFromHome = (dirId) => {
    setSelectedDirection(dirId)
    navigate('knowledge')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar activeSection={activeSection} onNavigate={navigate} xp={progress.xp} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {activeSection === 'home' && (
                <HomeSection
                  onNavigate={navigate}
                  onSelectDirection={handleSelectDirectionFromHome}
                  progress={progress}
                  level={level}
                />
              )}

              {activeSection === 'knowledge' && (
                <KnowledgeSection
                  selectedDirection={selectedDirection}
                  onSelectDirection={setSelectedDirection}
                  readArticles={progress.readArticles}
                  onMarkRead={markArticleRead}
                />
              )}

              {activeSection === 'rights' && <RightsSection />}

              {activeSection === 'fines' && (
                <FinesSection
                  solvedFinesGame={progress.solvedFinesGame}
                  onSolveFineGame={markFineGameSolved}
                  onGoToQuiz={() => navigate('quiz')}
                />
              )}

              {activeSection === 'library' && (
                <LibrarySection
                  savedDocs={progress.savedDocs}
                  onToggleSave={toggleSavedDoc}
                />
              )}

              {activeSection === 'quiz' && (
                <QuizSection
                  quizResults={progress.quizResults}
                  onRecordResult={recordQuizResult}
                  onGoToCertificate={() => navigate('leaderboard')}
                />
              )}

              {activeSection === 'cases' && (
                <CasesSection
                  solvedCases={progress.solvedCases}
                  onMarkSolved={markCaseSolved}
                />
              )}

              {activeSection === 'glossary' && <GlossarySection />}

              {activeSection === 'leaderboard' && (
                <LeaderboardSection
                  progress={progress}
                  level={level}
                  unlockedBadges={unlockedBadges}
                  certificateUnlocked={certificateUnlocked}
                  onUpdateProfile={updateProfile}
                  onResetProgress={resetProgress}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  )
}

export default App
