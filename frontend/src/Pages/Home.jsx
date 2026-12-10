import { useCallback, useEffect, useState } from 'react'
import Hero from '../Components/HeroComponent/Hero'
import Overview from '../Components/HeroComponent/Overview'
import Services from '../Components/HeroComponent/Services'
import Serve from '../Components/HeroComponent/Serve'
import AssembleTeam from '../Components/HeroComponent/AssembleTeam'
import AcademyIntro from '../Components/HeroComponent/AcademyIntro'
import TechMarquee from '../Components/HeroComponent/TechMarquee'
import LatestInsights from '../Components/HeroComponent/LatestInsights'
import GoogleReviews from '../Components/ScrollPage/GoogleRews'
import Contactus from '../Components/HeroComponent/Contactus'
import Cta from '../Components/HeroComponent/Cta'
import Branding from '../Components/HeroComponent/Branding'
import AcademyPromotionModal from '../Components/AcademyComponent/AcademyPromotionModal'

const Home = () => {

  const [isPromoOpen, setIsPromoOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPromoOpen(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const handleClosePromo = useCallback(() => {
    setIsPromoOpen(false)
  }, [])

  return (
    <>
      <main id="main-content">
        <Hero />
        <Overview />
        <Services />
        <Branding />
        <Serve />
        <AssembleTeam />
        <AcademyIntro />
        <TechMarquee />
        <GoogleReviews />
        <Contactus />
        <LatestInsights />
        <Cta />
      </main>

      {isPromoOpen && (
        <AcademyPromotionModal
          isOpen={isPromoOpen}
          onClose={handleClosePromo}
        />
      )}
    </>
  )
}

export default Home