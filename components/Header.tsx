'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { language, toggleLanguage } = useLanguage()

  // Language content
  const content = {
    AR: {
      home: 'الرئيسية',
      about: 'عن العائلة',
      news: 'أخبار العائلة',
      library: 'المكتبة',
      map: 'خريطة العائلة',
      contact: 'تواصل معنا'
    },
    EN: {
      home: 'Home',
      about: 'About Family',
      news: 'Family News',
      library: 'Library',
      map: 'Family Map',
      contact: 'Contact Us'
    }
  }

  const navItems = [
    { name: content[language].home, href: '#home' },
    { name: content[language].about, href: '#about' },
    { name: content[language].news, href: '#news' },
    { name: content[language].library, href: '#library', icon: '🌳' },
    { name: content[language].map, href: '#map' },
    { name: content[language].contact, href: '#contact' },
  ]



  return (
    <header className="bg-dark-green text-white">
      <div className="container mx-auto px-4">
      <div className="flex items-center justify-between md:justify-center lg:justify-center h-16 gap-2">
    {/* Mobile Menu Button */}
    <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-white/10 rounded-md transition-colors"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center  gap-5">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center  hover:text-accent-gold transition-colors"
              >
                {item.icon && item.icon}
                <span className="text-sm font-medium">{item.name}</span>
              </a>
            ))}
          </nav>
                    {/* Logo and Language Toggle */}
                    <div className="flex items-center space-x-4 space-x-reverse">
            {/* <span className="text-2xl text-accent-gold">🌳</span> */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 space-x-reverse bg-white/10 px-3 py-1 rounded-md hover:bg-white/20 transition-colors mr-3"
            >
              <span className="text-sm font-medium">{language}</span>
            </button>
          </div>

      
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-2 space-x-reverse hover:text-accent-gold transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.icon && item.icon}
                  <span className="text-sm font-medium">{item.name}</span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header 