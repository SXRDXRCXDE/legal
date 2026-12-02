import { useCallback, useEffect, useMemo, useState } from 'react'
import { ACHIEVEMENT_BADGES } from '../data/leaderboard'

const STORAGE_KEY = 'student_legal_progress_v1'

const DEFAULT_STATE = {
  profile: {
    name: 'Siz (Talaba)',
    university: 'O‘zbekiston OTM talabasi',
  },
  xp: 0,
  readArticles: [],
  solvedCases: [],
  solvedFinesGame: [],
  savedDocs: [],
  quizResults: [],
}

function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile || {}),
      },
      readArticles: Array.isArray(parsed.readArticles) ? parsed.readArticles : [],
      solvedCases: Array.isArray(parsed.solvedCases) ? parsed.solvedCases : [],
      solvedFinesGame: Array.isArray(parsed.solvedFinesGame) ? parsed.solvedFinesGame : [],
      savedDocs: Array.isArray(parsed.savedDocs) ? parsed.savedDocs : [],
      quizResults: Array.isArray(parsed.quizResults) ? parsed.quizResults : [],
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function getLevelInfo(xp) {
  if (xp >= 300) {
    return { title: 'Yuridik ekspert', nextTarget: 500, tier: 4 }
  }
  if (xp >= 150) {
    return { title: 'Huquq bilimdoni', nextTarget: 300, tier: 3 }
  }
  if (xp >= 50) {
    return { title: 'Faol talaba', nextTarget: 150, tier: 2 }
  }
  return { title: 'Boshlang‘ich', nextTarget: 50, tier: 1 }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota errors
    }
  }, [progress])

  const markArticleRead = useCallback((articleId, xpReward = 25) => {
    setProgress((prev) => {
      if (prev.readArticles.includes(articleId)) return prev
      return {
        ...prev,
        xp: prev.xp + xpReward,
        readArticles: [...prev.readArticles, articleId],
      }
    })
  }, [])

  const markCaseSolved = useCallback((caseId, xpReward = 30) => {
    setProgress((prev) => {
      if (prev.solvedCases.includes(caseId)) return prev
      return {
        ...prev,
        xp: prev.xp + xpReward,
        solvedCases: [...prev.solvedCases, caseId],
      }
    })
  }, [])

  const markFineGameSolved = useCallback((scenarioId, xpReward = 15) => {
    setProgress((prev) => {
      if (prev.solvedFinesGame.includes(scenarioId)) return prev
      return {
        ...prev,
        xp: prev.xp + xpReward,
        solvedFinesGame: [...prev.solvedFinesGame, scenarioId],
      }
    })
  }, [])

  const toggleSavedDoc = useCallback((docId) => {
    setProgress((prev) => {
      const exists = prev.savedDocs.includes(docId)
      return {
        ...prev,
        savedDocs: exists
          ? prev.savedDocs.filter((id) => id !== docId)
          : [...prev.savedDocs, docId],
      }
    })
  }, [])

  const recordQuizResult = useCallback((result) => {
    setProgress((prev) => {
      const existing = prev.quizResults.find((item) => item.topicId === result.topicId)
      const previousBest = existing ? existing.score : 0
      const deltaScore = Math.max(0, result.score - previousBest)
      const xpEarned = existing ? deltaScore * 10 : result.score * 10 + (result.percentage >= 70 ? 20 : 0)

      const updatedResults = existing
        ? prev.quizResults.map((item) =>
            item.topicId === result.topicId && result.percentage >= item.percentage
              ? result
              : item,
          )
        : [...prev.quizResults, result]

      return {
        ...prev,
        xp: prev.xp + xpEarned,
        quizResults: updatedResults,
      }
    })
  }, [])

  const updateProfile = useCallback((name, university) => {
    setProgress((prev) => ({
      ...prev,
      profile: {
        name: name.trim() || DEFAULT_STATE.profile.name,
        university: university.trim() || DEFAULT_STATE.profile.university,
      },
    }))
  }, [])

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE)
  }, [])

  const level = useMemo(() => getLevelInfo(progress.xp), [progress.xp])

  const unlockedBadges = useMemo(
    () => ACHIEVEMENT_BADGES.filter((badge) => badge.check(progress)),
    [progress],
  )

  const certificateUnlocked = useMemo(
    () => progress.quizResults.some((q) => q.percentage >= 70) || progress.xp >= 100,
    [progress],
  )

  return {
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
  }
}
