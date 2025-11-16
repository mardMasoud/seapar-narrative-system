'use client'

import Card from '@/components/Card'
import { Calendar, TrendingUp, AlertTriangle, BarChart3, Target } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

export default function WeeklyBrief() {
  // Sample data
  const weekRange = '1403/01/08 - 1403/01/14'

  const narrativePower = [
    { name: 'روایت اصلی', power: 72, trend: '+5%' },
    { name: 'روایت مقابل', power: 68, trend: '-3%' },
    { name: 'روایت میانه', power: 65, trend: '+2%' },
    { name: 'روایت نوظهور', power: 55, trend: '+8%' },
  ]

  const weeklyTrend = [
    { day: 'شنبه', npi: 65, risk: 42 },
    { day: 'یکشنبه', npi: 68, risk: 40 },
    { day: 'دوشنبه', npi: 70, risk: 38 },
    { day: 'سه‌شنبه', npi: 72, risk: 45 },
    { day: 'چهارشنبه', npi: 75, risk: 43 },
    { day: 'پنج‌شنبه', npi: 73, risk: 41 },
    { day: 'جمعه', npi: 71, risk: 39 },
  ]

  const frontAnalysis = [
    { name: 'جبهه خودی', share: 57, impact: 71.5 },
    { name: 'جبهه معارض', share: 28, impact: 82 },
    { name: 'منطقه خاکستری', share: 15, impact: 55 },
  ]

  const actionImpact = [
    { action: 'تولید محتوا', impact: 85, status: 'انجام شده' },
    { action: 'پاسخ به معارض', impact: 92, status: 'انجام شده' },
    { action: 'بهینه‌سازی کانال', impact: 68, status: 'در حال انجام' },
    { action: 'تحلیل رقبا', impact: 75, status: 'در حال انجام' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">یادداشت روایی هفتگی</h1>
          <p className="text-gray-600 mt-1 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {weekRange}
          </p>
        </div>
      </div>

      {/* جمع‌بندی قدرت نفوذ روایت‌ها */}
      <Card title="جمع‌بندی قدرت نفوذ روایت‌ها">
        <div className="space-y-4">
          {narrativePower.map((narrative, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{narrative.name}</h4>
                <span className={`text-sm font-medium ${
                  narrative.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {narrative.trend}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${narrative.power}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-primary-700 w-12 text-left">
                  {narrative.power}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* روند هفتگی */}
      <Card title="روند هفتگی">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="npi" 
              stroke="#0ea5e9" 
              strokeWidth={2} 
              name="شاخص نفوذ (NPI)" 
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="risk" 
              stroke="#ef4444" 
              strokeWidth={2} 
              name="شاخص خطر" 
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* تحلیل جبهه‌ها */}
        <Card title="تحلیل جبهه‌ها">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={frontAnalysis}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="share"
              >
                {frontAnalysis.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* ارزیابی اثرگذاری اقدامات */}
        <Card title="ارزیابی اثرگذاری اقدامات">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={actionImpact}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="action" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="impact" fill="#10b981" name="شاخص اثر" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* خلاصه اجرایی */}
      <Card title="خلاصه اجرایی هفتگی">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-primary-50 rounded-lg text-center">
            <TrendingUp className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">میانگین NPI</p>
            <p className="text-2xl font-bold text-primary-700">71</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg text-center">
            <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">میانگین Risk</p>
            <p className="text-2xl font-bold text-red-700">41</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">اقدامات انجام شده</p>
            <p className="text-2xl font-bold text-green-700">8</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg text-center">
            <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">میانگین اثر اقدامات</p>
            <p className="text-2xl font-bold text-purple-700">80</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

