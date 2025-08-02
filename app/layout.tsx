import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { DynamicLayout } from '@/components/DynamicLayout'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'شجرة العائلة - Family Tree',
  description: 'موقع شجرة العائلة والنسب - Family Tree and Lineage Website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html>
      <body className={inter.className}>
        <LanguageProvider>
          <DynamicLayout>
            {children}
          </DynamicLayout>
        </LanguageProvider>
      </body>
    </html>
  )
} 