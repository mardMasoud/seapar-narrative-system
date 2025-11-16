'use client'

import { useRouter } from 'next/navigation'
import Card from '@/components/Card'
import { Calendar } from 'lucide-react'

export default function DailyBriefList() {
  const router = useRouter()
  
  // Helper function to format date
  const formatDate = (date: Date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }
  
  // Sample dates
  const dates = [
    formatDate(new Date()),
    formatDate(new Date(Date.now() - 86400000)),
    formatDate(new Date(Date.now() - 172800000)),
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">یادداشت‌های روایی روزانه</h1>
      </div>

      <Card>
        <div className="space-y-3">
          {dates.map((date) => (
            <button
              key={date}
              onClick={() => router.push(`/briefs/daily/${date}`)}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:shadow-md transition-all text-right"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary-600" />
                <div>
                  <p className="font-semibold text-gray-900">{date}</p>
                  <p className="text-sm text-gray-600">یادداشت روزانه</p>
                </div>
              </div>
              <span className="text-primary-600">مشاهده →</span>
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}

