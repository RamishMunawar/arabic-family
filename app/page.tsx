import Header from '@/components/Header'
import Hero from '@/components/Hero'
import FamilyNameSection from '@/components/FamilyNameSection'
import FamilyTreeSection from '@/components/FamilyTreeSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FamilyNameSection />
      <FamilyTreeSection />
      <Footer />
    </main>
  )
} 