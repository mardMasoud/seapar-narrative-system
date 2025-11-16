import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, date, data } = body // type: 'daily' | 'weekly' | 'monthly'

    let brief

    switch (type) {
      case 'daily':
        brief = generateDailyBrief(data, date)
        break
      case 'weekly':
        brief = generateWeeklyBrief(data, date)
        break
      case 'monthly':
        brief = generateMonthlyBrief(data, date)
        break
      default:
        return NextResponse.json(
          { success: false, error: 'نوع یادداشت نامعتبر است' },
          { status: 400 }
        )
    }

    return NextResponse.json({
      success: true,
      brief,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'خطا در تولید یادداشت' },
      { status: 500 }
    )
  }
}

function generateDailyBrief(data: any, date: string) {
  return {
    date,
    executiveSummary: {
      overallStatus: 'نظارت',
      keyHighlights: [
        'افزایش 5% در شاخص نفوذ روایت اصلی',
        'ظهور روایت جدید در موضوع اقتصادی',
        'کاهش 3% در شاخص خطر کلی',
      ],
    },
    topicsStatus: [
      {
        name: 'موضوع اقتصادی',
        status: 'فعال',
        dominantNarrative: 'روایت اصلی',
        npi: 72,
        risk: 45,
      },
    ],
    dominantNarratives: [
      {
        name: 'روایت اصلی',
        topic: 'اقتصادی',
        share: 35,
        intensity: 78,
      },
    ],
    alerts: [
      {
        type: 'اقدام',
        message: 'افزایش ناگهانی در روایت معارض',
        time: '08:30',
      },
    ],
    actions: [
      {
        title: 'تولید محتوای تقویت‌کننده',
        priority: 'فوری',
        status: 'در حال انجام',
      },
    ],
  }
}

function generateWeeklyBrief(data: any, date: string) {
  return {
    weekRange: date,
    narrativePower: [
      { name: 'روایت اصلی', power: 72, trend: '+5%' },
      { name: 'روایت مقابل', power: 68, trend: '-3%' },
    ],
    weeklyTrend: [
      { day: 'شنبه', npi: 65, risk: 42 },
      { day: 'جمعه', npi: 71, risk: 39 },
    ],
    frontAnalysis: [
      { name: 'جبهه خودی', share: 57, impact: 71.5 },
      { name: 'جبهه معارض', share: 28, impact: 82 },
    ],
    actionImpact: [
      { action: 'تولید محتوا', impact: 85, status: 'انجام شده' },
    ],
  }
}

function generateMonthlyBrief(data: any, date: string) {
  return {
    monthRange: date,
    monthlyTrend: [
      { week: 'هفته 1', npi: 65, risk: 45 },
      { week: 'هفته 4', npi: 72, risk: 38 },
    ],
    narrativePower: [
      { name: 'روایت اصلی', startPower: 65, endPower: 72, change: '+7' },
    ],
    frontEvolution: [
      { week: 'هفته 1', friendly: 52, opposing: 30 },
      { week: 'هفته 4', friendly: 57, opposing: 28 },
    ],
    actionSummary: {
      total: 65,
      completed: 52,
      averageImpact: 78,
    },
  }
}

