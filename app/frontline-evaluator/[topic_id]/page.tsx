'use client'

import { useParams } from 'next/navigation'
import Card from '@/components/Card'
import Link from 'next/link'
import { Users, Target, AlertCircle, Network, TrendingUp } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

const COLORS = {
  friendly: '#10b981',
  opposing: '#ef4444',
  gray: '#6b7280',
}

export default function FrontlineEvaluator() {
  const params = useParams()
  const topicId = params.topic_id as string

  // Sample data
  const friendlyFront = {
    name: 'جبهه خودی',
    narratives: [
      { id: '1', name: 'روایت اصلی', share: 35, impact: 78 },
      { id: '2', name: 'روایت میانه', share: 22, impact: 65 },
    ],
    totalShare: 57,
    totalImpact: 71.5,
  }

  const opposingFront = {
    name: 'جبهه معارض',
    narratives: [
      { id: '3', name: 'روایت مقابل', share: 28, impact: 82 },
    ],
    totalShare: 28,
    totalImpact: 82,
  }

  const grayZone = {
    name: 'منطقه خاکستری',
    narratives: [
      { id: '4', name: 'روایت نوظهور', share: 15, impact: 55 },
    ],
    totalShare: 15,
    totalImpact: 55,
  }

  const overlapAnalysis = {
    overlap: 12,
    conflict: 8,
    neutral: 5,
  }

  const frontData = [
    { name: 'جبهه خودی', value: friendlyFront.totalShare, color: COLORS.friendly },
    { name: 'جبهه معارض', value: opposingFront.totalShare, color: COLORS.opposing },
    { name: 'منطقه خاکستری', value: grayZone.totalShare, color: COLORS.gray },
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
          <h1 className="text-3xl font-bold text-gray-900">ارزیاب جبهه و هم‌پوشانی</h1>
          <p className="text-gray-600 mt-1">تشخیص جبهه‌ها و تحلیل هم‌پوشانی</p>
        </div>
      </div>

      {/* تشخیص جبهه خودی */}
      <Card title="تشخیص جبهه خودی">
        <div className="mb-4 p-4 bg-green-50 border-r-4 border-green-500 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-700" />
              <h3 className="font-semibold text-green-900">جبهه خودی</h3>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">سهم کل</p>
              <p className="text-2xl font-bold text-green-700">{friendlyFront.totalShare}%</p>
            </div>
          </div>
          <div className="space-y-2">
            {friendlyFront.narratives.map((narrative) => (
              <div key={narrative.id} className="flex items-center justify-between p-2 bg-white rounded">
                <span className="text-sm text-gray-700">{narrative.name}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">سهم: {narrative.share}%</span>
                  <span className="text-sm text-gray-600">اثرگذاری: {narrative.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* تشخیص جبهه معارض */}
      <Card title="تشخیص جبهه معارض">
        <div className="mb-4 p-4 bg-red-50 border-r-4 border-red-500 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-red-700" />
              <h3 className="font-semibold text-red-900">جبهه معارض</h3>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">سهم کل</p>
              <p className="text-2xl font-bold text-red-700">{opposingFront.totalShare}%</p>
            </div>
          </div>
          <div className="space-y-2">
            {opposingFront.narratives.map((narrative) => (
              <div key={narrative.id} className="flex items-center justify-between p-2 bg-white rounded">
                <span className="text-sm text-gray-700">{narrative.name}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">سهم: {narrative.share}%</span>
                  <span className="text-sm text-gray-600">اثرگذاری: {narrative.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* منطقه خاکستری */}
      <Card title="منطقه خاکستری">
        <div className="mb-4 p-4 bg-gray-50 border-r-4 border-gray-500 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-gray-700" />
              <h3 className="font-semibold text-gray-900">منطقه خاکستری</h3>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">سهم کل</p>
              <p className="text-2xl font-bold text-gray-700">{grayZone.totalShare}%</p>
            </div>
          </div>
          <div className="space-y-2">
            {grayZone.narratives.map((narrative) => (
              <div key={narrative.id} className="flex items-center justify-between p-2 bg-white rounded">
                <span className="text-sm text-gray-700">{narrative.name}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">سهم: {narrative.share}%</span>
                  <span className="text-sm text-gray-600">اثرگذاری: {narrative.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* تحلیل هم‌پوشانی جبهه‌ها */}
        <Card title="تحلیل هم‌پوشانی جبهه‌ها">
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">هم‌پوشانی</span>
                <span className="text-lg font-bold text-blue-700">{overlapAnalysis.overlap}%</span>
              </div>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">تعارض</span>
                <span className="text-lg font-bold text-red-700">{overlapAnalysis.conflict}%</span>
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">خنثی</span>
                <span className="text-lg font-bold text-gray-700">{overlapAnalysis.neutral}%</span>
              </div>
            </div>
          </div>
        </Card>

        {/* نقشه خوشه جبهه‌ها */}
        <Card title="نقشه خوشه جبهه‌ها">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={frontData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {frontData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* مدلسازی اثرگذاری هر جبهه */}
      <Card title="مدلسازی اثرگذاری هر جبهه">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-700" />
              <h4 className="font-semibold text-green-900">جبهه خودی</h4>
            </div>
            <p className="text-2xl font-bold text-green-700 mb-1">{friendlyFront.totalImpact}</p>
            <p className="text-xs text-gray-600">میانگین اثرگذاری</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-red-700" />
              <h4 className="font-semibold text-red-900">جبهه معارض</h4>
            </div>
            <p className="text-2xl font-bold text-red-700 mb-1">{opposingFront.totalImpact}</p>
            <p className="text-xs text-gray-600">میانگین اثرگذاری</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Network className="w-5 h-5 text-gray-700" />
              <h4 className="font-semibold text-gray-900">منطقه خاکستری</h4>
            </div>
            <p className="text-2xl font-bold text-gray-700 mb-1">{grayZone.totalImpact}</p>
            <p className="text-xs text-gray-600">میانگین اثرگذاری</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

