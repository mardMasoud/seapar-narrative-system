import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { realTimeData } = body

    // شبیه‌سازی رصد لحظه‌ای
    const watchtowerData = {
      emergingNarratives: [
        {
          id: '1',
          title: 'روایت جدید در موضوع اقتصادی',
          topic: 'اقتصادی',
          emergenceTime: '2 ساعت پیش',
          growthRate: 45,
          alertLevel: 'اقدام',
        },
      ],
      realTimeAlerts: [
        {
          id: 1,
          type: 'اقدام',
          message: 'افزایش 50% در حجم پیام‌های معارض',
          time: '1 دقیقه پیش',
          topic: 'اقتصادی',
        },
      ],
      statistics: {
        totalNarratives: 24,
        emergingNarratives: 3,
        todayAlerts: 12,
        responseTime: 2.3,
      },
    }

    return NextResponse.json({
      success: true,
      data: watchtowerData,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'خطا در رصد لحظه‌ای' },
      { status: 500 }
    )
  }
}

