'use client'

import { useParams } from 'next/navigation'
import Card from '@/components/Card'
import Link from 'next/link'
import { AlertTriangle, Target, TrendingUp, Lightbulb, ArrowRight } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function StrategicPrescriptor() {
  const params = useParams()
  const topicId = params.topic_id as string

  // Sample data
  const riskAnalysis = {
    current: 42,
    projected: 58,
    criticalPoint: 70,
    timeframe: '2 هفته آینده',
  }

  const riskProjection = [
    { day: 'امروز', risk: 42 },
    { day: '+3 روز', risk: 48 },
    { day: '+7 روز', risk: 52 },
    { day: '+14 روز', risk: 58 },
    { day: '+21 روز', risk: 65 },
  ]

  const potentialConsequences = [
    {
      scenario: 'افزایش نفوذ روایت معارض',
      probability: 'بالا',
      impact: 'زیاد',
      description: 'در صورت عدم اقدام، روایت معارض می‌تواند تا 40% از میدان را در اختیار بگیرد',
    },
    {
      scenario: 'کاهش اعتماد عمومی',
      probability: 'متوسط',
      impact: 'زیاد',
      description: 'تداوم وضعیت فعلی می‌تواند منجر به کاهش 15% اعتماد عمومی شود',
    },
    {
      scenario: 'ظهور روایت‌های جدید',
      probability: 'پایین',
      impact: 'متوسط',
      description: 'احتمال ظهور روایت‌های جدید در منطقه خاکستری وجود دارد',
    },
  ]

  const narrativePath = {
    recommended: 'تقویت روایت اصلی از طریق تولید محتوای هدفمند و استفاده از کانال‌های تأثیرگذار',
    steps: [
      'تولید 20 محتوای کلیدی در 7 روز آینده',
      'فعال‌سازی 5 کانال تأثیرگذار',
      'ایجاد هماهنگی با نهادهای مرتبط',
      'پایش لحظه‌ای و تنظیم استراتژی',
    ],
  }

  const counterNarrative = {
    title: 'روایت جایگزین: رشد پایدار و همه‌شمول',
    description: 'روایتی که بر محوریت رشد اقتصادی پایدار، عدالت اجتماعی و مشارکت همه‌جانبه متمرکز است',
    keyMessages: [
      'رشد اقتصادی باید پایدار و همه‌شمول باشد',
      'عدالت اجتماعی در کنار رشد اقتصادی',
      'مشارکت فعال همه بخش‌های جامعه',
      'شفافیت و پاسخگویی در اجرای برنامه‌ها',
    ],
    channels: [
      'رسانه‌های رسمی',
      'شبکه‌های اجتماعی تأثیرگذار',
      'نهادهای مدنی',
      'کانال‌های تخصصی',
    ],
  }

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
          <h1 className="text-3xl font-bold text-gray-900">نسخه‌پرداز راهبردی</h1>
          <p className="text-gray-600 mt-1">راهبرد پیشنهادی بر اساس وضعیت میدان</p>
        </div>
      </div>

      {/* تحلیل ریسک آینده */}
      <Card title="تحلیل ریسک آینده">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600 mb-1">ریسک فعلی</p>
            <p className="text-3xl font-bold text-blue-700">{riskAnalysis.current}</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <p className="text-sm text-gray-600 mb-1">ریسک پیش‌بینی شده</p>
            <p className="text-3xl font-bold text-orange-700">{riskAnalysis.projected}</p>
            <p className="text-xs text-gray-600 mt-1">{riskAnalysis.timeframe}</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <p className="text-sm text-gray-600 mb-1">نقطه بحرانی</p>
            <p className="text-3xl font-bold text-red-700">{riskAnalysis.criticalPoint}</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={riskProjection}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="risk" 
              stroke="#ef4444" 
              strokeWidth={2} 
              name="شاخص خطر" 
            />
            <Line 
              type="monotone" 
              dataKey="70" 
              stroke="#dc2626" 
              strokeWidth={2} 
              strokeDasharray="5 5"
              name="نقطه بحرانی"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* نقطه بحرانی */}
      <Card title="نقطه بحرانی">
        <div className="p-4 bg-red-50 border-r-4 border-red-500 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-700 mt-1" />
            <div>
              <h4 className="font-semibold text-red-900 mb-2">هشدار: نزدیک شدن به نقطه بحرانی</h4>
              <p className="text-sm text-gray-700 mb-3">
                با توجه به روند فعلی، در صورت عدم اقدام فوری، شاخص خطر می‌تواند تا {riskAnalysis.criticalPoint} 
                افزایش یابد که نقطه بحرانی محسوب می‌شود.
              </p>
              <p className="text-sm font-semibold text-red-800">
                زمان باقی‌مانده تا نقطه بحرانی: {riskAnalysis.timeframe}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* پیامدهای احتمالی */}
      <Card title="پیامدهای احتمالی">
        <div className="space-y-4">
          {potentialConsequences.map((consequence, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{consequence.scenario}</h4>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs ${
                    consequence.probability === 'بالا' ? 'bg-red-100 text-red-700' :
                    consequence.probability === 'متوسط' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    احتمال: {consequence.probability}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    consequence.impact === 'زیاد' ? 'bg-red-100 text-red-700' :
                    consequence.impact === 'متوسط' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    اثر: {consequence.impact}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600">{consequence.description}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* پیشنهاد مسیر روایت‌زنی */}
      <Card title="پیشنهاد مسیر روایت‌زنی">
        <div className="mb-4">
          <div className="flex items-start gap-3 mb-4">
            <Lightbulb className="w-6 h-6 text-primary-600 mt-1" />
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">راهبرد پیشنهادی</h4>
              <p className="text-gray-700">{narrativePath.recommended}</p>
            </div>
          </div>
          <div className="space-y-2 pr-8">
            {narrativePath.steps.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-gray-700 pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* پیشنهاد روایت جایگزین (Counter Narrative) */}
      <Card title="پیشنهاد روایت جایگزین (Counter Narrative)">
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">{counterNarrative.title}</h4>
            <p className="text-gray-700 mb-4">{counterNarrative.description}</p>
          </div>
          
          <div>
            <h5 className="font-semibold text-gray-900 mb-2">پیام‌های کلیدی:</h5>
            <ul className="space-y-2 pr-4">
              {counterNarrative.keyMessages.map((message, index) => (
                <li key={index} className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-primary-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{message}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-2">کانال‌های انتشار:</h5>
            <div className="flex flex-wrap gap-2">
              {counterNarrative.channels.map((channel, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* خلاصه اجرایی */}
      <Card title="خلاصه اجرایی">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <Target className="w-6 h-6 text-blue-700 mb-2" />
            <h4 className="font-semibold text-gray-900 mb-2">هدف اصلی</h4>
            <p className="text-sm text-gray-700">
              جلوگیری از رسیدن به نقطه بحرانی و تقویت روایت اصلی
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-green-700 mb-2" />
            <h4 className="font-semibold text-gray-900 mb-2">نتیجه مورد انتظار</h4>
            <p className="text-sm text-gray-700">
              کاهش شاخص خطر به زیر 35 و افزایش سهم روایت اصلی به 45%
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

