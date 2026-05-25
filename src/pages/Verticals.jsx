import { useEffect } from 'react'
import { Milk, Sprout, Waves, Wind, CheckCircle } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import businessData from '../data/business.json'

const iconMap = { Milk, Sprout, Waves, Wind }

function VerticalDetail({ biz, reverse }) {
  const { ref, isVisible } = useScrollAnimation()
  const Icon = iconMap[biz.icon] || Sprout

  return (
    <div
      id={biz.id}
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 border-b border-cream-dark last:border-0 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${reverse ? 'lg:grid-flow-dense' : ''}`}
    >
      <div className={reverse ? 'lg:col-start-2' : ''}>
        <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
          <img src={biz.image} alt={biz.name} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-bark/40 to-transparent" />
          <div className="absolute top-4 left-4">
            <Badge status={biz.status} label={biz.statusLabel} />
          </div>
        </div>
      </div>

      <div className={reverse ? 'lg:col-start-1 lg:row-start-1' : ''}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
          biz.color === 'leaf' ? 'bg-leaf-50' : biz.color === 'gold' ? 'bg-gold-50' : 'bg-soil-50'
        }`}>
          <Icon className={`w-6 h-6 ${
            biz.color === 'leaf' ? 'text-leaf' : biz.color === 'gold' ? 'text-gold' : 'text-soil'
          }`} />
        </div>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-bark mb-3">{biz.name}</h2>
        <p className="font-sans text-base font-medium text-leaf italic mb-4">{biz.tagline}</p>
        <p className="font-sans text-sm text-bark/65 leading-relaxed mb-6">{biz.description}</p>

        <div className="mb-6">
          <h4 className="font-sans text-xs font-semibold tracking-widest uppercase text-bark/40 mb-3">Key Highlights</h4>
          <ul className="space-y-2">
            {biz.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-leaf flex-shrink-0 mt-0.5" />
                <span className="font-sans text-sm text-bark/70">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-cream-dark rounded-xl p-4">
          <div className="flex gap-6">
            <div>
              <div className="font-sans text-xs text-bark/40 mb-1">Current Scale</div>
              <div className="font-sans text-sm font-medium text-bark">{biz.currentCapacity}</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-cream">
            <div className="font-sans text-xs text-bark/40 mb-1">Future Plan</div>
            <div className="font-sans text-sm text-bark/70 leading-relaxed">{biz.futurePlan}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Verticals() {
  useEffect(() => {
    document.title = 'Our Verticals — AgroRoots Ecosystem'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-soil-50 border-b border-soil-100 py-20 md:py-28">
        <div className="container-max section-padding text-center">
          <SectionHeading
            label="Business Verticals"
            title="Our Agricultural Domains"
            subtitle="Four distinct, interconnected ventures — each built on natural processes, each contributing to a larger circular economy within the AgroRoots ecosystem."
          />
        </div>
      </section>

      {/* Verticals */}
      <section className="bg-cream section-padding">
        <div className="container-max">
          {businessData.map((biz, i) => (
            <VerticalDetail key={biz.id} biz={biz} reverse={i % 2 !== 0} />
          ))}
        </div>
      </section>
    </div>
  )
}
