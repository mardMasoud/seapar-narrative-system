import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          سامانه سپر
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          هوش روایی و پایش میدان روایت
        </p>
        <div className="flex justify-center">
          <Link 
            href="/decision-dashboard"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            ورود به پیشخوان تصمیم
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

