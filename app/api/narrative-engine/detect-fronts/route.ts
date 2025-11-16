import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topicId, narratives } = body

    // شبیه‌سازی تشخیص جبهه‌ها
    const fronts = {
      friendly: {
        name: 'جبهه خودی',
        narratives: narratives.filter((n: any) => n.type === 'friendly'),
        totalShare: 57,
        totalImpact: 71.5,
      },
      opposing: {
        name: 'جبهه معارض',
        narratives: narratives.filter((n: any) => n.type === 'opposing'),
        totalShare: 28,
        totalImpact: 82,
      },
      gray: {
        name: 'منطقه خاکستری',
        narratives: narratives.filter((n: any) => n.type === 'gray'),
        totalShare: 15,
        totalImpact: 55,
      },
      overlap: {
        overlap: 12,
        conflict: 8,
        neutral: 5,
      },
    }

    return NextResponse.json({
      success: true,
      data: fronts,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'خطا در تشخیص جبهه‌ها' },
      { status: 500 }
    )
  }
}

