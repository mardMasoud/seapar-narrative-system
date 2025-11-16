'use client'

import { useState } from 'react'
import Card from '@/components/Card'
import { AlertTriangle, Eye, TrendingUp, Clock } from 'lucide-react'
import Link from 'next/link'

export default function NarrativeWatchtower() {
  const [filter, setFilter] = useState<'all' | 'awareness' | 'caution' | 'action'>('all')

  const emergingNarratives = [
    {
      id: '1',
      title: 'روایت جدید در موضوع اقتصادی',
      topic: 'اقتصادی',
      emergenceTime: '2 ساعت پیش',
      growthRate: 45,
      alertLevel: 'اقدام',
      description: 'افزایش ناگهانی در حجم پیام‌های مرتبط با موضوع اقتصادی',
    },
    {
      id: '2',
      title: 'روایت میانه در موضوع اجتماعی',
      topic: 'اجتماعی',
      emergenceTime: '5 ساعت پیش',
      growthRate: 28,
      alertLevel: 'احتیاط',
      description: 'ظهور روایت جدید با رشد متوسط',
    },
    {
      id: '3',
      title: 'روایت نوظهور در موضوع سیاسی',
      topic: 'سیاسی',
      emergenceTime: '1 روز پیش',
      growthRate: 15,
      alertLevel: 'آگاهی',
      description: 'روایت جدید با رشد آهسته',
    },
  ]

  const realTimeAlerts = [
    { id: 1, type: 'اقدام', message: 'افزایش 50% در حجم پیام‌های معارض', time: '1 دقیقه پیش', topic: 'اقتصادی' },
    { id: 2, type: 'احتیاط', message: 'تغییر در الگوی انتشار', time: '5 دقیقه پیش', topic: 'اجتماعی' },
    { id: 3, type: 'آگاهی', message: 'ظهور کلمات کلیدی جدید', time: '12 دقیقه پیش', topic: 'سیاسی' },
  ]

  const filteredAlerts = filter === 'all' 
    ? realTimeAlerts 
    : realTimeAlerts.filter(a => {
        if (filter === 'action') return a.type === 'اقدام'
        if (filter === 'caution') return a.type === 'احتیاط'
        if (filter === 'awareness') return a.type === 'آگاهی'
        return true
      })

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'اقدام': return 'bg-red-100 border-red-500 text-red-700'
      case 'احتیاط': return 'bg-yellow-100 border-yellow-500 text-yellow-700'
      case 'آگاهی': return 'bg-blue-100 border-blue-500 text-blue-700'
      default: return 'bg-gray-100 border-gray-500 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">دیده‌بان میدان روایت</h1>
          <p className="text-gray-600 mt-1">رصد لحظه‌ای میدان و کشف روایت‌های نوظهور</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">آنلاین</span>
          </div>
        </div>
      </div>

      {/* فیلتر هشدارها */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          همه
        </button>
        <button
          onClick={() => setFilter('action')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'action' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          اقدام
        </button>
        <button
          onClick={() => setFilter('caution')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'caution' ? 'bg-yellow-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          احتیاط
        </button>
        <button
          onClick={() => setFilter('awareness')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'awareness' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          آگاهی
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* هشدارهای لحظه‌ای */}
        <Card title="هشدارهای لحظه‌ای">
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border-r-4 ${getAlertColor(alert.type)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-semibold">{alert.type}</span>
                  </div>
                  <span className="text-xs opacity-75">{alert.time}</span>
                </div>
                <p className="text-sm mb-1">{alert.message}</p>
                <span className="text-xs opacity-75">موضوع: {alert.topic}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* روایت‌های نوظهور */}
        <Card title="روایت‌های نوظهور">
          <div className="space-y-4">
            {emergingNarratives.map((narrative) => (
              <div
                key={narrative.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{narrative.title}</h4>
                  <span className={`px-2 py-1 rounded text-xs ${getAlertColor(narrative.alertLevel)}`}>
                    {narrative.alertLevel}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{narrative.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{narrative.emergenceTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-green-600 font-medium">+{narrative.growthRate}%</span>
                    </div>
                  </div>
                  <Link
                    href={`/field/${narrative.topic}/narrative/${narrative.id}`}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    مشاهده جزئیات →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* آمار کلی */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <Eye className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">روایت‌های رصد شده</p>
          <p className="text-2xl font-bold text-primary-700">24</p>
        </Card>
        <Card className="text-center">
          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">روایت‌های نوظهور</p>
          <p className="text-2xl font-bold text-green-700">3</p>
        </Card>
        <Card className="text-center">
          <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">هشدارهای امروز</p>
          <p className="text-2xl font-bold text-red-700">12</p>
        </Card>
        <Card className="text-center">
          <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">زمان پاسخگویی</p>
          <p className="text-2xl font-bold text-purple-700">2.3s</p>
        </Card>
      </div>
    </div>
  )
}

