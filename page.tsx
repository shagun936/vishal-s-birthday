import HeroSection from '@/components/HeroSection'
import Chapter1 from '@/components/Chapter1'
import Chapter2 from '@/components/Chapter2'
import Chapter3 from '@/components/Chapter3'
import CakeSection from '@/components/CakeSection'
import Chapter4 from '@/components/Chapter4'
import Chapter5 from '@/components/Chapter5'

export default function Home() {
  return (
    <main className="relative z-10">
      <HeroSection />
      <Chapter1 />
      <Chapter2 />
      <Chapter3 />
      <CakeSection />
      <Chapter4 />
      <Chapter5 />
    </main>
  )
}
