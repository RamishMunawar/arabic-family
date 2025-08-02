'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const Hero = () => {
  const { language } = useLanguage()

  const content = {
    AR: {
      title: 'عن العائلة',
      subtitle: 'الرئيسية | عن العائلة'
    },
    EN: {
      title: 'About Family',
      subtitle: 'Home | About Family'
    }
  }

  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {content[language].title}
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            {content[language].subtitle}
          </p>
        </div>
      </div>

      {/* Decorative Star */}
      <div className="absolute top-8 right-8 text-accent-gold text-3xl">
        ⭐
      </div>
    </section>
  )
}

export default Hero 