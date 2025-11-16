'use client'

import { useParams } from 'next/navigation'
import Card from '@/components/Card'
import Link from 'next/link'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Network, TrendingUp, AlertTriangle, MessageSquare } from 'lucide-react'

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

export default function FieldView() {
  const params = useParams()
  const topicId = params.topic_id as string

  // Sample data
  const dominantNarratives = [
    { id: '1', name: 'روایت اصلی', share: 35, intensity: 78, risk: 45 },
    { id: '2', name: 'روایت مقابل', share: 28, intensity: 82, risk: 62 },
    { id: '3', name: 'روایت میانه', share: 22, intensity: 65, risk: 38 },
    { id: '4', name: 'روایت نوظهور', share: 15, intensity: 55, risk: 25 },
  ]

  const narrativeShare = dominantNarratives.map(n => ({
    name: n.name,
    value: n.share
  }))

  const intensityData = dominantNarratives.map(n => ({
    name: n.name,
    intensity: n.intensity,
    risk: n.risk
  }))

  const topicNames: Record<string, string> = {
    'اقتصادی': 'موضوع اقتصادی',
    'اجتماعی': 'موضوع اجتماعی',
    'سیاسی': 'موضوع سیاسی',
  }

  const topicName = topicNames[topicId] || `موضوع ${topicId}`

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">نمای میدان روایت‌ها</h1>
          <p className="text-gray-600 mt-1">{topicName}</p>
        </div>
        <Link
          href={`/frontline-evaluator/${topicId}`}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          ارزیاب جبهه
        </Link>
      </div>

      {/* تصویر کلی میدان */}
      <Card title="تصویر کلی میدان">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-primary-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">میانگین شدت احساس</p>
            <p className="text-3xl font-bold text-primary-700">70</p>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">میانگین شاخص خطر</p>
            <p className="text-3xl font-bold text-red-700">42</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">تعداد روایت‌ها</p>
            <p className="text-3xl font-bold text-green-700">4</p>
          </div>
        </div>
      </Card>

      {/* ۳ تا ۵ روایت غالب */}
      <Card title="روایت‌های غالب">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dominantNarratives.map((narrative) => (
            <div
              key={narrative.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{narrative.name}</h4>
                <Link
                  href={`/field/${topicId}/narrative/${narrative.id}`}
                  className="text-primary-600 hover:text-primary-700 text-sm"
                >
                  جزئیات →
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div>
                  <p className="text-gray-500 text-xs">سهم</p>
                  <p className="font-bold text-primary-600">{narrative.share}%</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">شدت احساس</p>
                  <p className="font-bold text-orange-600">{narrative.intensity}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">خطر</p>
                  <p className="font-bold text-red-600">{narrative.risk}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* سهم نسبی روایت‌ها */}
        <Card title="سهم نسبی روایت‌ها">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={narrativeShare}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {narrativeShare.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* شدت احساس عمومی */}
        <Card title="شدت احساس عمومی">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={intensityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="intensity" fill="#f59e0b" name="شدت احساس" />
              <Bar dataKey="risk" fill="#ef4444" name="خطر" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* شبکه نفوذ روایت (Atlas View) */}
      <Card title="شبکه نفوذ روایت (Atlas View)">
        <div className="flex items-center justify-center h-64 bg-gradient-to-br from-primary-50 to-purple-50 rounded-lg">
          <div className="text-center">
            <Network className="w-16 h-16 text-primary-600 mx-auto mb-4" />
            <p className="text-gray-600">نقشه تعاملی شبکه نفوذ</p>
            <p className="text-sm text-gray-500 mt-2">(نمایش گرافیکی روابط و نفوذ روایت‌ها)</p>
          </div>
        </div>
      </Card>

      {/* شاخص‌های کلیدی */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <TrendingUp className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">شاخص نفوذ (NPI)</p>
          <p className="text-2xl font-bold text-primary-700">72</p>
        </Card>
        <Card className="text-center">
          <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">شاخص خطر (Risk)</p>
          <p className="text-2xl font-bold text-red-700">42</p>
        </Card>
        <Card className="text-center">
          <MessageSquare className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">حجم پیام‌ها</p>
          <p className="text-2xl font-bold text-green-700">1,234</p>
        </Card>
        <Card className="text-center">
          <Network className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">گره‌های شبکه</p>
          <p className="text-2xl font-bold text-purple-700">48</p>
        </Card>
      </div>
    </div>
  )
}

