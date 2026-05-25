import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import SectionHeading from '../components/ui/SectionHeading'

export default function EcosystemIntro() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="bg-cream section-padding">
      <div className="container-max">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=80"
                alt="AgroRoots farm overview"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bark/30 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-leaf text-cream rounded-xl p-5 shadow-xl max-w-xs hidden sm:block">
              <p className="font-serif text-sm italic leading-relaxed">"From one acre to an ecosystem — every venture rooted in purpose."</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <SectionHeading
              label="Who We Are"
              title="A Rural Innovation Ecosystem"
              subtitle="We are not just a farm. We are a long-term rural business initiative from Jawalban, Beed — building multiple sustainable ventures under one shared vision."
              align="left"
            />
            <div className="space-y-4 mb-8">
              {[
                'Multiple agriculture domains under one ecosystem',
                'Deep commitment to sustainable, natural production',
                'Employment and empowerment for rural communities',
                'Future-focused: more ventures planned and underway',
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-leaf-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-leaf rounded-full" />
                  </div>
                  <p className="font-sans text-sm text-bark/70">{point}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-primary">
              Learn Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
