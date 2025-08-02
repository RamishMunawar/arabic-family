'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { useEffect } from 'react'

export const DynamicLayout = ({ children }: { children: React.ReactNode }) => {
  const { language } = useLanguage()

  useEffect(() => {
    // Update HTML lang and dir attributes based on language
    document.documentElement.lang = language === 'AR' ? 'ar' : 'en'
    document.documentElement.dir = language === 'AR' ? 'rtl' : 'ltr'
  }, [language])

  return <>{children}</>
} 