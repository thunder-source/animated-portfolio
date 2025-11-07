import { Inter } from 'next/font/google'
import './globals.css'
import { SmoothScroll } from '@/components/SmoothScroll'
import { AnimatedCursor } from '@/components/Cursor'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-neutral-950 text-white`}>
        <AnimatedCursor />
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}