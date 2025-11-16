'use client'

import { useParams } from 'next/navigation'
import Card from '@/components/Card'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowRight, MessageSquare, TrendingUp, AlertTriangle, BarChart3 } from 'lucide-react'

export default function NarrativeView() {
  const params = useParams()
  const topicId = params.topic_id as string
  const narrativeId = params.narrative_id as string

  // Sample data
  const narrativeData = {
    title: 'روایت اصلی در موضوع اقتصادی',
    qualitativeAnalysis: 'این روایت بر محوریت بهبود شرایط اقتصادی و افزایش رفاه عمومی متمرکز است. پیام‌های کلیدی شامل تأکید بر رشد اقتصادی، ایجاد فرصت‌های شغلی و کاهش تورم می‌باشد.',
    quantitativeAnalysis: 'روایت با سهم 35% از کل میدان، دارای شدت احساس 78 و شاخص خطر 45 است. روند رشد در 7 روز گذشته مثبت بوده و نفوذ آن در شبکه‌های اجتماعی در حال افزایش است.',
    share: 35,
    intensity: 78,
    risk: 45,
    npi: 72,
  }

  const trendData = [
    { day: 'شنبه', value: 65, messages: 120 },
    { day: 'یکشنبه', value: 68, messages: 145 },
    { day: 'دوشنبه', value: 70, messages: 160 },
    { day: 'سه‌شنبه', value: 72, messages: 175 },
    { day: 'چهارشنبه', value: 75, messages: 190 },
    { day: 'پنج‌شنبه', value: 73, messages: 185 },
    { day: 'جمعه', value: 78, messages: 210 },
  ]

  const sampleMessages = [
    { id: 1, text: 'بهبود شرایط اقتصادی نیازمند برنامه‌ریزی دقیق است', sentiment: 'مثبت', time: '2 ساعت پیش' },
    { id: 2, text: 'رشد اقتصادی باید پایدار و همه‌شمول باشد', sentiment: 'مثبت', time: '3 ساعت پیش' },
    { id: 3, text: 'ایجاد فرصت‌های شغلی اولویت اصلی است', sentiment: 'مثبت', time: '4 ساعت پیش' },
    { id: 4, text: 'تورم باید کنترل شود تا رفاه عمومی افزایش یابد', sentiment: 'خنثی', time: '5 ساعت پیش' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link
            href={`/field/${topicId}`}
            className="text-primary-600 hover:text-primary-700 text-sm mb-2 inline-block"
          >
            ← بازگشت به نمای میدان
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">نمای روایت</h1>
          <p className="text-gray-600 mt-1">{narrativeData.title}</p>
        </div>
        <Link
          href={`/command-room/${narrativeId}`}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
        >
          اتاق فرمان
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* عنوان روایت */}
      <Card>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{narrativeData.title}</h2>
      </Card>

      {/* تحلیل کیفی روایت */}
      <Card title="تحلیل کیفی روایت">
        <p className="text-gray-700 leading-relaxed">{narrativeData.qualitativeAnalysis}</p>
      </Card>

      {/* تحلیل کمی روایت */}
      <Card title="تحلیل کمی روایت">
        <p className="text-gray-700 leading-relaxed mb-4">{narrativeData.quantitativeAnalysis}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="text-center p-3 bg-primary-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">سهم روایت</p>
            <p className="text-xl font-bold text-primary-700">{narrativeData.share}%</p>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">شدت احساس</p>
            <p className="text-xl font-bold text-orange-700">{narrativeData.intensity}</p>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">خطر روایی</p>
            <p className="text-xl font-bold text-red-700">{narrativeData.risk}</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">شاخص نفوذ (NPI)</p>
            <p className="text-xl font-bold text-green-700">{narrativeData.npi}</p>
          </div>
        </div>
      </Card>

      {/* نمودار روند روایت */}
      <Card title="نمودار روند روایت">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="value" 
              stroke="#0ea5e9" 
              strokeWidth={2} 
              name="شاخص نفوذ" 
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="messages" 
              stroke="#8b5cf6" 
              strokeWidth={2} 
              name="تعداد پیام‌ها" 
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* نمونه پیام‌ها */}
      <Card title="نمونه پیام‌ها">
        <div className="space-y-3">
          {sampleMessages.map((message) => (
            <div
              key={message.id}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-gray-700 flex-1">{message.text}</p>
                <span className={`px-2 py-1 rounded text-xs ml-2 ${
                  message.sentiment === 'مثبت' ? 'bg-green-100 text-green-700' :
                  message.sentiment === 'منفی' ? 'bg-red-100 text-red-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {message.sentiment}
                </span>
              </div>
              <p className="text-xs text-gray-500">{message.time}</p>
            </div>
          ))}
        </div>
        <button className="mt-4 text-primary-600 hover:text-primary-700 text-sm font-medium">
          مشاهده همه پیام‌ها →
        </button>
      </Card>

      {/* شاخص‌های کلیدی */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <BarChart3 className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">سهم روایت</p>
          <p className="text-2xl font-bold text-primary-700">{narrativeData.share}%</p>
        </Card>
        <Card className="text-center">
          <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">شدت احساس</p>
          <p className="text-2xl font-bold text-orange-700">{narrativeData.intensity}</p>
        </Card>
        <Card className="text-center">
          <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">خطر روایی</p>
          <p className="text-2xl font-bold text-red-700">{narrativeData.risk}</p>
        </Card>
        <Card className="text-center">
          <MessageSquare className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">حجم پیام‌ها</p>
          <p className="text-2xl font-bold text-green-700">1,185</p>
        </Card>
      </div>
    </div>
  )
}

