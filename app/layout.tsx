import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Kufam, Noto_Sans_Arabic } from 'next/font/google'
import { ScrollTopButton } from '@/components/layout/scroll-top-button'
import { siteName } from '@/lib/copy'
import './globals.css'

const kufam = Kufam({ subsets: ['arabic'], variable: '--font-kufam', display: 'swap' })
const notoArabic = Noto_Sans_Arabic({ subsets: ['arabic'], axes: ['wdth'], variable: '--font-noto-arabic', display: 'swap' })

export const metadata: Metadata = {
  title: { default: `منصة ${siteName} للأحياء`, template: `%s | منصة ${siteName}` },
  description: 'منصة الأستاذ عصام الزيني للأحياء للصف الثالث الثانوي: فيديوهات الشرح والحل والكتب والرسومات التفاعلية.',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F1EEE7' },
    { media: '(prefers-color-scheme: dark)', color: '#0C1412' },
  ],
  viewportFit: 'cover',
}

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar-EG" dir="rtl" suppressHydrationWarning className={`${kufam.variable} ${notoArabic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-ink antialiased selection:bg-carmine selection:text-white">
        {children}
        <ScrollTopButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
