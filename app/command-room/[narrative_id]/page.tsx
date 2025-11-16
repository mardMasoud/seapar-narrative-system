'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import Card from '@/components/Card'
import { CheckCircle, XCircle, Clock, AlertCircle, Target, TrendingUp } from 'lucide-react'

export default function CommandRoom() {
  const params = useParams()
  const narrativeId = params.narrative_id as string

  const [actions, setActions] = useState([
    {
      id: '1',
      title: 'تولید محتوای تقویت‌کننده روایت',
      priority: 'فوری',
      timeframe: 'کوتاه‌مدت',
      status: 'در حال انجام',
      impact: 85,
      assignedTo: 'تیم محتوا',
      dueDate: '1403/01/15',
    },
    {
      id: '2',
      title: 'بررسی و پاسخ به روایت معارض',
      priority: 'فوری',
      timeframe: 'فوری',
      status: 'انجام شده',
      impact: 92,
      assignedTo: 'تیم تحلیل',
      dueDate: '1403/01/14',
    },
    {
      id: '3',
      title: 'بهینه‌سازی کانال‌های انتشار',
      priority: 'متوسط',
      timeframe: 'بلندمدت',
      status: 'برنامه‌ریزی',
      impact: 68,
      assignedTo: 'تیم رسانه',
      dueDate: '1403/02/01',
    },
    {
      id: '4',
      title: 'تحلیل رقبا و روایت‌های مقابل',
      priority: 'متوسط',
      timeframe: 'کوتاه‌مدت',
      status: 'در حال انجام',
      impact: 75,
      assignedTo: 'تیم تحلیل',
      dueDate: '1403/01/20',
    },
  ])

  const toggleActionStatus = (id: string) => {
    setActions(actions.map(action => {
      if (action.id === id) {
        if (action.status === 'انجام شده') {
          return { ...action, status: 'در حال انجام' }
        } else if (action.status === 'در حال انجام') {
          return { ...action, status: 'انجام شده' }
        }
      }
      return action
    }))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'فوری': return 'bg-red-100 text-red-700 border-red-500'
      case 'متوسط': return 'bg-yellow-100 text-yellow-700 border-yellow-500'
      case 'کم': return 'bg-green-100 text-green-700 border-green-500'
      default: return 'bg-gray-100 text-gray-700 border-gray-500'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'انجام شده': return 'bg-green-100 text-green-700'
      case 'در حال انجام': return 'bg-blue-100 text-blue-700'
      case 'برنامه‌ریزی': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const urgentActions = actions.filter(a => a.priority === 'فوری' && a.status !== 'انجام شده')
  const shortTermActions = actions.filter(a => a.timeframe === 'کوتاه‌مدت')
  const longTermActions = actions.filter(a => a.timeframe === 'بلندمدت')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">اتاق فرمان روایت</h1>
          <p className="text-gray-600 mt-1">هسته تصمیم‌سازی بر اساس روایت‌ها</p>
        </div>
      </div>

      {/* آمار کلی */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <Target className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">اقدامات کل</p>
          <p className="text-2xl font-bold text-primary-700">{actions.length}</p>
        </Card>
        <Card className="text-center">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">اقدامات فوری</p>
          <p className="text-2xl font-bold text-red-700">{urgentActions.length}</p>
        </Card>
        <Card className="text-center">
          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">انجام شده</p>
          <p className="text-2xl font-bold text-green-700">
            {actions.filter(a => a.status === 'انجام شده').length}
          </p>
        </Card>
        <Card className="text-center">
          <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">میانگین اثر</p>
          <p className="text-2xl font-bold text-purple-700">
            {Math.round(actions.reduce((sum, a) => sum + a.impact, 0) / actions.length)}
          </p>
        </Card>
      </div>

      {/* اقدامات فوری */}
      {urgentActions.length > 0 && (
        <Card title="اقدامات فوری">
          <div className="space-y-3">
            {urgentActions.map((action) => (
              <div
                key={action.id}
                className="border border-red-200 rounded-lg p-4 bg-red-50"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-2">{action.title}</h4>
                    <div className="flex items-center gap-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(action.priority)}`}>
                        {action.priority}
                      </span>
                      <span className="text-gray-600">مهلت: {action.dueDate}</span>
                      <span className="text-gray-600">مسئول: {action.assignedTo}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right ml-4">
                      <p className="text-xs text-gray-600">شاخص اثر</p>
                      <p className="text-lg font-bold text-primary-700">{action.impact}</p>
                    </div>
                    <button
                      onClick={() => toggleActionStatus(action.id)}
                      className={`px-3 py-1 rounded text-xs ${getStatusColor(action.status)}`}
                    >
                      {action.status}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* اقدامات کوتاه‌مدت */}
      <Card title="اقدامات کوتاه‌مدت">
        <div className="space-y-3">
          {shortTermActions.map((action) => (
            <div
              key={action.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">{action.title}</h4>
                  <div className="flex items-center gap-3 text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(action.priority)}`}>
                      {action.priority}
                    </span>
                    <span className="text-gray-600">مهلت: {action.dueDate}</span>
                    <span className="text-gray-600">مسئول: {action.assignedTo}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right ml-4">
                    <p className="text-xs text-gray-600">شاخص اثر</p>
                    <p className="text-lg font-bold text-primary-700">{action.impact}</p>
                  </div>
                  <button
                    onClick={() => toggleActionStatus(action.id)}
                    className={`px-3 py-1 rounded text-xs ${getStatusColor(action.status)}`}
                  >
                    {action.status}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* اقدامات بلندمدت */}
      <Card title="اقدامات بلندمدت">
        <div className="space-y-3">
          {longTermActions.map((action) => (
            <div
              key={action.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">{action.title}</h4>
                  <div className="flex items-center gap-3 text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(action.priority)}`}>
                      {action.priority}
                    </span>
                    <span className="text-gray-600">مهلت: {action.dueDate}</span>
                    <span className="text-gray-600">مسئول: {action.assignedTo}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right ml-4">
                    <p className="text-xs text-gray-600">شاخص اثر</p>
                    <p className="text-lg font-bold text-primary-700">{action.impact}</p>
                  </div>
                  <button
                    onClick={() => toggleActionStatus(action.id)}
                    className={`px-3 py-1 rounded text-xs ${getStatusColor(action.status)}`}
                  >
                    {action.status}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* ثبت بازخورد */}
      <Card title="ثبت بازخورد">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              اقدام
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>انتخاب اقدام</option>
              {actions.map(action => (
                <option key={action.id} value={action.id}>{action.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              بازخورد
            </label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={4}
              placeholder="نتیجه و بازخورد اقدام را وارد کنید..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              شاخص اثر اقدام
            </label>
            <input
              type="number"
              min="0"
              max="100"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="0-100"
            />
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            ثبت بازخورد
          </button>
        </form>
      </Card>
    </div>
  )
}

