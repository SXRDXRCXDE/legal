import {
  Award,
  BookOpen,
  Briefcase,
  Calculator,
  FileText,
  HelpCircle,
  Home,
  Library,
  ShieldCheck,
} from 'lucide-react'

export const NAV_ITEMS = [
  { id: 'home', label: 'Bosh sahifa', icon: Home },
  { id: 'knowledge', label: 'Huquqiy bilimlar', icon: BookOpen },
  { id: 'rights', label: 'Talaba huquqlari', icon: ShieldCheck },
  { id: 'fines', label: 'Jarimalar & BHM', icon: Calculator },
  { id: 'library', label: 'LexUZ kutubxonasi', icon: Library },
  { id: 'quiz', label: 'Bilimlarni sinash', icon: HelpCircle },
  { id: 'cases', label: 'Hayotiy vaziyatlar', icon: Briefcase },
  { id: 'glossary', label: 'Huquqiy lug‘at', icon: FileText },
  { id: 'leaderboard', label: 'Reyting', icon: Award },
]
