import type { Metadata } from 'next'
import { Caveat, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import ScrollProgress from '@/components/ScrollProgress'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })
const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
})

const caveat = Caveat({ variable: '--font-caveat', subsets: ['latin'], weight: ['500', '700'] })

export const metadata: Metadata = {
  title: {
    default: 'Internship Copilot — know exactly where your CV stands',
    template: '%s · Internship Copilot',
  },
  description:
    'Upload your CV and get an evidence-based match score against a job description or the roles you are targeting, with gaps, strengths and a plan backed by real, current sources.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="grain flex min-h-full flex-col">
        <ScrollProgress />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  )
}
