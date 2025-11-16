'use client'

import { useParams } from 'next/navigation'
import Card from '@/components/Card'
import { Calendar, AlertTriangle, TrendingUp } from 'lucide-react'

export default function DailyBrief() {
  const params = useParams()
  const date = params.date as string

  // Sample data
  const executiveSummary = {
    date: date || '1403/01/15',
    overallStatus: 'نظارت',
    keyHighlights: [
      'افزایش 5% در شاخص نفوذ روایت اصلی',
      'ظهور روایت جدید در موضوع اقتصادی',
      'کاهش 3% در شاخص خطر کلی',
    ],
  }

  const topicsStatus = [
    {
      id: '1',
      name: 'موضوع اقتصادی',
      status: 'فعال',
      dominantNarrative: 'روایت اصلی',
      npi: 72,
      risk: 45,
      trend: 'افزایش',
    },
    {
      id: '2',
      name: 'موضوع اجتماعی',
      status: 'نظارت',
      dominantNarrative: 'روایت میانه',
      npi: 68,
      risk: 38,
      trend: 'ثابت',
    },
    {
      id: '3',
      name: 'موضوع سیاسی',
      status: 'فعال',
      dominantNarrative: 'روایت مقابل',
      npi: 85,
      risk: 62,
      trend: 'کاهش',
    },
  ]

  const dominantNarratives = [
    {
      name: 'روایت اصلی',
      topic: 'اقتصادی',
      share: 35,
      intensity: 78,
      trend: 'افزایش',
    },
    {
      name: 'روایت مقابل',
      topic: 'سیاسی',
      share: 28,
      intensity: 82,
      trend: 'کاهش',
    },
    {
      name: 'روایت میانه',
      topic: 'اجتماعی',
      share: 22,
      intensity: 65,
      trend: 'ثابت',
    },
  ]

  const dailyAlerts = [
    {
      id: 1,
      type: 'اقدام',
      message: 'افزایش ناگهانی در روایت معارض موضوع سیاسی',
      time: '08:30',
      topic: 'سیاسی',
    },
    {
      id: 2,
      type: 'احتیاط',
      message: 'ظهور روایت جدید در موضوع اقتصادی',
      time: '10:15',
      topic: 'اقتصادی',
    },
    {
      id: 3,
      type: 'آگاهی',
      message: 'تغییر در شدت احساس عمومی موضوع اجتماعی',
      time: '14:20',
      topic: 'اجتماعی',
    },
  ]

  const dailyActions = [
    {
      id: '1',
      title: 'تولید محتوای تقویت‌کننده روایت اصلی',
      priority: 'فوری',
      status: 'در حال انجام',
      assignedTo: 'تیم محتوا',
    },
    {
      id: '2',
      title: 'بررسی و پاسخ به روایت معارض',
      priority: 'فوری',
      status: 'انجام شده',
      assignedTo: 'تیم تحلیل',
    },
    {
      id: '3',
      title: 'بهینه‌سازی کانال‌های انتشار',
      priority: 'متوسط',
      status: 'برنامه‌ریزی',
      assignedTo: 'تیم رسانه',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">یادداشت روایی روزانه</h1>
          <p className="text-gray-600 mt-1 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {executiveSummary.date}
          </p>
        </div>
      </div>

      {/* خلاصه مدیریتی */}
      <Card title="خلاصه مدیریتی">
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg border-r-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-blue-900">وضعیت کلی</h3>
              <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded text-sm font-medium">
                {executiveSummary.overallStatus}
              </span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">نکات کلیدی:</h4>
            <ul className="space-y-2 pr-4">
              {executiveSummary.keyHighlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-primary-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* وضعیت هر موضوع */}
      <Card title="وضعیت هر موضوع">
        <div className="space-y-4">
          {topicsStatus.map((topic) => (
            <div
              key={topic.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{topic.name}</h4>
                  <p className="text-sm text-gray-600">روایت غالب: {topic.dominantNarrative}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded text-xs ${
                    topic.status === 'فعال' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {topic.status}
                  </span>
                  <span className={`text-sm font-medium ${
                    topic.trend === 'افزایش' ? 'text-green-600' :
                    topic.trend === 'کاهش' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {topic.trend}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600 mb-1">شاخص نفوذ (NPI)</p>
                  <p className="text-lg font-bold text-primary-600">{topic.npi}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">شاخص خطر</p>
                  <p className="text-lg font-bold text-red-600">{topic.risk}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* روایت‌های غالب */}
      <Card title="روایت‌های غالب">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dominantNarratives.map((narrative, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4"
            >
              <h4 className="font-semibold text-gray-900 mb-2">{narrative.name}</h4>
              <p className="text-sm text-gray-600 mb-3">موضوع: {narrative.topic}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">سهم</span>
                  <span className="font-bold text-primary-600">{narrative.share}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">شدت احساس</span>
                  <span className="font-bold text-orange-600">{narrative.intensity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">روند</span>
                  <span className={`text-xs font-medium ${
                    narrative.trend === 'افزایش' ? 'text-green-600' :
                    narrative.trend === 'کاهش' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {narrative.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* هشدارهای روز */}
      <Card title="هشدارهای روز">
        <div className="space-y-3">
          {dailyAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border-r-4 ${
                alert.type === 'اقدام' ? 'bg-red-50 border-red-500' :
                alert.type === 'احتیاط' ? 'bg-yellow-50 border-yellow-500' :
                'bg-blue-50 border-blue-500'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className={`w-5 h-5 ${
                    alert.type === 'اقدام' ? 'text-red-600' :
                    alert.type === 'احتیاط' ? 'text-yellow-600' :
                    'text-blue-600'
                  }`} />
                  <span className="font-semibold">{alert.type}</span>
                </div>
                <div className="text-left">
                  <span className="text-xs text-gray-600">{alert.time}</span>
                  <span className="text-xs text-gray-600 mr-2">• {alert.topic}</span>
                </div>
              </div>
              <p className="text-sm text-gray-700">{alert.message}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* مجموعه اقدامات روز */}
      <Card title="مجموعه اقدامات روز">
        <div className="space-y-3">
          {dailyActions.map((action) => (
            <div
              key={action.id}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{action.title}</h4>
                <span className={`px-2 py-1 rounded text-xs ${
                  action.priority === 'فوری' ? 'bg-red-100 text-red-700' :
                  action.priority === 'متوسط' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {action.priority}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">مسئول: {action.assignedTo}</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  action.status === 'انجام شده' ? 'bg-green-100 text-green-700' :
                  action.status === 'در حال انجام' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {action.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

