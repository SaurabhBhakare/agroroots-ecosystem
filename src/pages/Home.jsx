import { useEffect } from 'react'
import Hero from '../sections/Hero'
import EcosystemIntro from '../sections/EcosystemIntro'
import BusinessCards from '../sections/BusinessCards'
import VisionMission from '../sections/VisionMission'
import RoadmapPreview from '../sections/RoadmapPreview'
import CTABanner from '../sections/CTABanner'

export default function Home() {
  useEffect(() => {
    document.title = 'AgroRoots Ecosystem | Rooted in Soil. Growing for Tomorrow.'
  }, [])

  return (
    <>
      <Hero />
      <EcosystemIntro />
      <BusinessCards />
      <VisionMission />
      <RoadmapPreview />
      <CTABanner />
    </>
  )
}
