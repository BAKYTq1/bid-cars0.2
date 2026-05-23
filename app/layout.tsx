import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Header from '@/src/components/layout/Header/Header'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bid.Cars — авто из США',
  description: 'Покупка автомобилей из США с аукционов Copart и IAAI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={geist.className}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}