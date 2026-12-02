import {
  Briefcase,
  GraduationCap,
  Home,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react'

const ICON_MAP = {
  Landmark,
  GraduationCap,
  Scale,
  Briefcase,
  Wallet,
  Home,
  ShieldCheck,
  Users,
}

export function DirectionIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Scale
  return <Icon className={className} />
}
