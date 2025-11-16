'use client'

import { useState } from 'react'
import Card from '@/components/Card'
import { 
  Map, 
  TrendingUp, 
  AlertTriangle, 
  Activity,
  BarChart3,
  Bell
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

export default function DecisionDashboard() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)

  // Sample data
  const topics = [
    { id: '1', name: 'موضوع اقتصادی', status: 'فعال', npi: 72, risk: 45 },
    { id: '2', name: 'موضوع اجتماعی', status: 'نظارت', npi: 68, risk: 38 },
    { id: '3', name: 'موضوع سیاسی', status: 'فعال', npi: 85, risk: 62 },
  ]

  const trendData = [
    { day: 'شنبه', value: 65 },
    { day: 'یکشنبه', value: 68 },
    { day: 'دوشنبه', value: 72 },
    { day: 'سه‌شنبه', value: 70 },
    { day: 'چهارشنبه', value: 75 },
    { day: 'پنج‌شنبه', value: 73 },
    { day: 'جمعه', value: 71 },
  ]

  const narrativeShare = [
    { name: 'روایت اصلی', value: 35 },
    { name: 'روایت مقابل', value: 28 },
    { name: 'روایت میانه', value: 22 },
    { name: 'روایت نوظهور', value: 15 },
  ]

  const alerts = [
    { id: 1, type: 'اقدام', message: 'افزایش ناگهانی در روایت معارض', time: '2 دقیقه پیش' },
    { id: 2, type: 'احتیاط', message: 'ظهور روایت جدید در موضوع اقتصادی', time: '15 دقیقه پیش' },
    { id: 3, type: 'آگاهی', message: 'تغییر در شدت احساس عمومی', time: '1 ساعت پیش' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">پیشخوان تصمیم</h1>
        <p className="text-gray-600">دید کلان بر میدان روایت</p>
      </div>

      {/* نقشه کلان میدان روایت */}
      <Card title="نقشه کلان میدان روایت">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedTopic(topic.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{topic.name}</h4>
                <span className={`px-2 py-1 rounded text-xs ${
                  topic.status === 'فعال' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {topic.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div>
                  <p className="text-xs text-gray-500">شاخص نفوذ (NPI)</p>
                  <p className="text-lg font-bold text-primary-600">{topic.npi}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">شاخص خطر</p>
                  <p className="text-lg font-bold text-red-600">{topic.risk}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* روند ۷ روزه میدان */}
      <Card title="روند ۷ روزه میدان">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2} name="شاخص نفوذ" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* سهم نسبی روایت‌ها */}
        <Card title="سهم نسبی روایت‌ها">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={narrativeShare}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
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

        {/* هشدارهای لحظه‌ای */}
        <Card title="هشدارهای لحظه‌ای">
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-3 p-3 rounded-lg border-r-4 ${
                  alert.type === 'اقدام' ? 'bg-red-50 border-red-500' :
                  alert.type === 'احتیاط' ? 'bg-yellow-50 border-yellow-500' :
                  'bg-blue-50 border-blue-500'
                }`}
              >
                <Bell className={`w-5 h-5 mt-0.5 ${
                  alert.type === 'اقدام' ? 'text-red-600' :
                  alert.type === 'احتیاط' ? 'text-yellow-600' :
                  'text-blue-600'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-semibold ${
                      alert.type === 'اقدام' ? 'text-red-700' :
                      alert.type === 'احتیاط' ? 'text-yellow-700' :
                      'text-blue-700'
                    }`}>
                      {alert.type}
                    </span>
                    <span className="text-xs text-gray-500">{alert.time}</span>
                  </div>
                  <p className="text-sm text-gray-700">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* شاخص‌های کلیدی */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <TrendingUp className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">میانگین NPI</p>
          <p className="text-2xl font-bold text-primary-700">75</p>
        </Card>
        <Card className="text-center">
          <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">میانگین Risk</p>
          <p className="text-2xl font-bold text-red-700">48</p>
        </Card>
        <Card className="text-center">
          <Activity className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">موضوعات فعال</p>
          <p className="text-2xl font-bold text-green-700">3</p>
        </Card>
        <Card className="text-center">
          <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">روایت‌های فعال</p>
          <p className="text-2xl font-bold text-purple-700">12</p>
        </Card>
      </div>
    </div>
  )
}

