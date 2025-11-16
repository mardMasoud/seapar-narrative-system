export function formatDate(date: string): string {
  // تبدیل تاریخ به فرمت فارسی
  // در اینجا می‌توانید از کتابخانه‌های تاریخ شمسی استفاده کنید
  return date
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

