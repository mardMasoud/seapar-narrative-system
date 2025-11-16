import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topicId, data } = body

    // شبیه‌سازی تحلیل میدان روایت
    const analysis = {
      topicId,
      overview: {
        averageIntensity: 70,
        averageRisk: 42,
        totalNarratives: 4,
      },
      dominantNarratives: [
        {
          id: '1',
          name: 'روایت اصلی',
          share: 35,
          intensity: 78,
          risk: 45,
        },
        {
          id: '2',
          name: 'روایت مقابل',
          share: 28,
          intensity: 82,
          risk: 62,
        },
      ],
      narrativeShare: [
        { name: 'روایت اصلی', value: 35 },
        { name: 'روایت مقابل', value: 28 },
        { name: 'روایت میانه', value: 22 },
        { name: 'روایت نوظهور', value: 15 },
      ],
      intensityData: [
        { name: 'روایت اصلی', intensity: 78, risk: 45 },
        { name: 'روایت مقابل', intensity: 82, risk: 62 },
      ],
      npi: 72,
      risk: 42,
    }

    return NextResponse.json({
      success: true,
      data: analysis,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'خطا در تحلیل میدان' },
      { status: 500 }
    )
  }
}

