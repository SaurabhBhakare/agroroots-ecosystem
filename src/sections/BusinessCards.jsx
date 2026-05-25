import { Link } from 'react-router-dom'
import { Milk, Sprout, Waves, Wind, ArrowRight } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import businessData from '../data/business.json'

const iconMap = { Milk, Sprout, Waves, Wind }

const colorMap = {
  soil: 'border-soil-100 hover:border-soil',
  leaf: 'border-leaf-100 hover:border-leaf',
  gold: 'border-gold/20 hover:border-gold',
}

export default function BusinessCards() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="bg-cream-dark section-padding">
      <div className="container-max">
        <div className="text-center">
          <SectionHeading
            label="Our Verticals"
            title="What We Build & Grow"
            subtitle="Each venture is a self-sustaining domain within the AgroRoots ecosystem, with its own identity, purpose, and growth roadmap."
          />
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {businessData.map((biz, i) => {
            const Icon = iconMap[biz.icon] || Sprout
            return (
              <div
                key={biz.id}
                className={`group bg-cream rounded-2xl border-2 p-6 flex flex-col transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${colorMap[biz.color]} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    biz.color === 'leaf' ? 'bg-leaf-50' : biz.color === 'gold' ? 'bg-gold-50' : 'bg-soil-50'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      biz.color === 'leaf' ? 'text-leaf' : biz.color === 'gold' ? 'text-gold' : 'text-soil'
                    }`} />
                  </div>
                  <Badge status={biz.status} label={biz.statusLabel} />
                </div>

                <h3 className="font-serif text-xl font-semibold text-bark mb-2">{biz.name}</h3>
                <p className="font-sans text-sm text-bark/60 leading-relaxed mb-4 flex-1">{biz.tagline}</p>

                <Link
                  to={`/verticals#${biz.id}`}
                  className="inline-flex items-center gap-1 font-sans text-sm font-medium text-leaf group-hover:gap-2 transition-all duration-200"
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-10">
          <Link to="/verticals" className="btn-outline">
            View All Business Verticals <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
