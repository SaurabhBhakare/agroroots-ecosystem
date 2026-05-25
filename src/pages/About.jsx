import { useEffect } from 'react'
import { MapPin, Calendar, Users, Leaf } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import SectionHeading from '../components/ui/SectionHeading'

export default function About() {
  useEffect(() => {
    document.title = 'About — AgroRoots Ecosystem'
    window.scrollTo(0, 0)
  }, [])

  const { ref, isVisible } = useScrollAnimation()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-bark py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&q=80"
            alt="AgroRoots fields"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bark/90 to-bark/60" />
        </div>
        <div className="container-max section-padding relative">
          <div className="max-w-2xl">
            <span className="section-label text-gold block mb-4">Our Story</span>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-cream mb-6 leading-tight">
              An Ecosystem Born from One Family's Vision
            </h1>
            <p className="font-sans text-cream/70 text-lg leading-relaxed">
              What started as a single dairy operation in the heartland of Beed district has grown into a multi-domain rural enterprise with a clear mission: build something that lasts, nourishes the land, and uplifts the people.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-cream section-padding">
        <div className="container-max">
          <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div>
              <SectionHeading label="The Beginning" title="From the Soil of Beed" align="left" />
              <div className="space-y-4 font-sans text-bark/70 leading-relaxed">
                <p>Nestled in Jawalban village in the Kaij taluka of Beed district, Maharashtra, AgroRoots began with a simple belief: the land can provide more if we work with nature, not against it.</p>
                <p>Starting with a small dairy herd and a commitment to natural farming, the founders discovered that each challenge presented an opportunity — cattle waste became premium compost, and the rural landscape became a canvas for sericulture.</p>
                <p>Today, AgroRoots Ecosystem stands as a testament to what patient, purposeful rural entrepreneurship can achieve — multiple interconnected ventures, each feeding into the other, creating a resilient and self-sustaining agro-economy.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Calendar, label: 'Established', value: '2018' },
                { icon: MapPin, label: 'Location', value: 'Beed, MH' },
                { icon: Leaf, label: 'Verticals', value: '4 Active' },
                { icon: Users, label: 'Families Supported', value: 'Growing' },
              ].map(({ icon: Icon, label, value }, i) => (
                <div key={i} className="bg-cream-dark rounded-2xl p-6 text-center">
                  <Icon className="w-6 h-6 text-leaf mx-auto mb-3" />
                  <div className="font-serif text-2xl font-semibold text-bark mb-1">{value}</div>
                  <div className="font-sans text-xs text-bark/50">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-dark section-padding">
        <div className="container-max">
          <div className="text-center">
            <SectionHeading label="What Guides Us" title="Our Core Values" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Purity First', desc: 'We never compromise on natural processes. Whether it is milk, compost, or silk — purity is our non-negotiable standard.' },
              { title: 'Sustainability', desc: 'Every decision considers long-term impact on land, water, and community. We build to last, not just to grow fast.' },
              { title: 'Rural Dignity', desc: 'We believe rural work and rural workers deserve respect, fair income, and opportunity for growth.' },
              { title: 'Circular Economy', desc: 'Waste from one venture becomes input for another. Nothing is wasted; everything contributes.' },
              { title: 'Community Impact', desc: 'Our success is measured not just in yield, but in the number of rural families we empower and uplift.' },
              { title: 'Future Ready', desc: 'We honor traditional agricultural wisdom while embracing modern techniques, technology, and market access.' },
            ].map((v, i) => (
              <div key={i} className="bg-cream rounded-2xl p-7 border border-cream-dark">
                <div className="w-8 h-1 bg-leaf rounded mb-4" />
                <h3 className="font-serif text-lg font-semibold text-bark mb-3">{v.title}</h3>
                <p className="font-sans text-sm text-bark/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-leaf section-padding">
        <div className="container-max text-center">
          <span className="section-label text-gold block mb-4">Find Us</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream font-semibold mb-4">Rooted in Jawalban, Beed</h2>
          <p className="font-sans text-cream/70 max-w-lg mx-auto leading-relaxed">
            Our operations are based in Jawalban village, Kaij taluka, Beed district — the agricultural heartland of Marathwada, Maharashtra.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 bg-cream/10 border border-cream/20 px-6 py-3 rounded-full">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="font-sans text-sm text-cream">Jawalban, Kaij, Beed — 431 723, Maharashtra</span>
          </div>
        </div>
      </section>
    </div>
  )
}
