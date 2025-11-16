'use client'

import Card from '@/components/Card'
import { Calendar, TrendingUp, AlertTriangle, BarChart3, Target, Award } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

export default function MonthlyBrief() {
  // Sample data
  const monthRange = 'اسفند 1402'

  const monthlyTrend = [
    { week: 'هفته 1', npi: 65, risk: 45, actions: 12 },
    { week: 'هفته 2', npi: 68, risk: 42, actions: 15 },
    { week: 'هفته 3', npi: 70, risk: 40, actions: 18 },
    { week: 'هفته 4', npi: 72, risk: 38, actions: 20 },
  ]

  const narrativePower = [
    { name: 'روایت اصلی', startPower: 65, endPower: 72, change: '+7' },
    { name: 'روایت مقابل', startPower: 70, endPower: 68, change: '-2' },
    { name: 'روایت میانه', startPower: 60, endPower: 65, change: '+5' },
    { name: 'روایت نوظهور', startPower: 45, endPower: 55, change: '+10' },
  ]

  const frontEvolution = [
    { week: 'هفته 1', friendly: 52, opposing: 30, gray: 18 },
    { week: 'هفته 2', friendly: 54, opposing: 29, gray: 17 },
    { week: 'هفته 3', friendly: 56, opposing: 28, gray: 16 },
    { week: 'هفته 4', friendly: 57, opposing: 28, gray: 15 },
  ]

  const actionSummary = {
    total: 65,
    completed: 52,
    inProgress: 10,
    planned: 3,
    averageImpact: 78,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">یادداشت روایی ماهانه</h1>
          <p className="text-gray-600 mt-1 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {monthRange}
          </p>
        </div>
      </div>

      {/* روند ماهانه */}
      <Card title="روند ماهانه">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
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
              yAxisId="left"
              type="monotone" 
              dataKey="risk" 
              stroke="#ef4444" 
              strokeWidth={2} 
              name="شاخص خطر" 
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="actions" 
              stroke="#10b981" 
              strokeWidth={2} 
              name="تعداد اقدامات" 
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* جمع‌بندی قدرت نفوذ روایت‌ها */}
      <Card title="جمع‌بندی قدرت نفوذ روایت‌ها (ماهانه)">
        <div className="space-y-4">
          {narrativePower.map((narrative, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{narrative.name}</h4>
                <span className={`px-3 py-1 rounded text-sm font-medium ${
                  narrative.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {narrative.change}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600 mb-1">شروع ماه</p>
                  <p className="text-lg font-bold text-gray-700">{narrative.startPower}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">پایان ماه</p>
                  <p className="text-lg font-bold text-primary-700">{narrative.endPower}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* تکامل جبهه‌ها */}
      <Card title="تکامل جبهه‌ها در طول ماه">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={frontEvolution}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="friendly" stackId="a" fill="#10b981" name="جبهه خودی" />
            <Bar dataKey="opposing" stackId="a" fill="#ef4444" name="جبهه معارض" />
            <Bar dataKey="gray" stackId="a" fill="#6b7280" name="منطقه خاکستری" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* ارزیابی اثرگذاری اقدامات */}
      <Card title="ارزیابی اثرگذاری اقدامات (ماهانه)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">کل اقدامات</span>
                <span className="text-2xl font-bold text-blue-700">{actionSummary.total}</span>
              </div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">انجام شده</span>
                <span className="text-2xl font-bold text-green-700">{actionSummary.completed}</span>
              </div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">در حال انجام</span>
                <span className="text-2xl font-bold text-yellow-700">{actionSummary.inProgress}</span>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">برنامه‌ریزی شده</span>
                <span className="text-2xl font-bold text-gray-700">{actionSummary.planned}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="text-center">
              <Award className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-2">میانگین شاخص اثر</p>
              <p className="text-4xl font-bold text-primary-700">{actionSummary.averageImpact}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* خلاصه اجرایی ماهانه */}
      <Card title="خلاصه اجرایی ماهانه">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-primary-50 rounded-lg text-center">
            <TrendingUp className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">میانگین NPI</p>
            <p className="text-2xl font-bold text-primary-700">69</p>
            <p className="text-xs text-green-600 mt-1">+4 نسبت به ماه قبل</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg text-center">
            <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">میانگین Risk</p>
            <p className="text-2xl font-bold text-red-700">41</p>
            <p className="text-xs text-green-600 mt-1">-4 نسبت به ماه قبل</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">اقدامات انجام شده</p>
            <p className="text-2xl font-bold text-green-700">{actionSummary.completed}</p>
            <p className="text-xs text-gray-600 mt-1">از {actionSummary.total} اقدام</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg text-center">
            <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">میانگین اثر اقدامات</p>
            <p className="text-2xl font-bold text-purple-700">{actionSummary.averageImpact}</p>
            <p className="text-xs text-green-600 mt-1">+5 نسبت به ماه قبل</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

