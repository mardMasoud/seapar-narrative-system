'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Eye, 
  Map, 
  FileText, 
  Target, 
  Command, 
  BookOpen, 
  Calendar,
  Brain
} from 'lucide-react'

const navItems = [
  { href: '/decision-dashboard', label: 'پیشخوان تصمیم', icon: LayoutDashboard },
  { href: '/narrative-watchtower', label: 'دیده‌بان میدان روایت', icon: Eye },
  { href: '/briefs/daily', label: 'یادداشت روزانه', icon: Calendar },
  { href: '/briefs/weekly', label: 'یادداشت هفتگی', icon: Calendar },
  { href: '/briefs/monthly', label: 'یادداشت ماهانه', icon: Calendar },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary-700">
            <Brain className="w-6 h-6" />
            <span>سامانه سپر</span>
          </Link>
          
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

