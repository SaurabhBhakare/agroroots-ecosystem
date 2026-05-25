import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80"
          alt="Agriculture landscape"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-bark/80 via-bark/60 to-leaf-dark/50" />
        <div className="absolute inset-0 bg-grain opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block font-sans text-xs tracking-widest uppercase text-gold border border-gold/40 px-4 py-1.5 rounded-full mb-6 animate-fade-in">
            Jawalban, Beed, Maharashtra · Est. 2018
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-cream leading-tight mb-6 animate-fade-up">
            Rooted in Soil.
            <br />
            <span className="text-gold">Growing for Tomorrow.</span>
          </h1>

          <p className="font-sans text-base md:text-lg text-cream/80 max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up">
            AgroRoots is a rural innovation ecosystem from Maharashtra's heartland — combining dairy farming, organic production, and silk industries into one sustainable rural enterprise.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up">
            <Link to="/verticals" className="btn-gold">
              Explore Our Ecosystem
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 border-2 border-cream/40 text-cream px-6 py-3 rounded-full font-sans font-medium text-sm tracking-wide transition-all duration-300 hover:border-cream hover:bg-cream/10">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="bg-bark/60 backdrop-blur-sm border-t border-cream/10">
          <div className="container-max px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-cream/10">
              {[
                { value: '4+', label: 'Business Verticals' },
                { value: '50+', label: 'Cattle Heads' },
                { value: '2T', label: 'Compost / Month' },
                { value: '6+', label: 'Years of Growth' },
              ].map((stat, i) => (
                <div key={i} className="py-4 px-4 md:px-8 text-center">
                  <div className="font-serif text-xl md:text-2xl font-semibold text-gold">{stat.value}</div>
                  <div className="font-sans text-xs text-cream/50 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 animate-bounce hidden md:block">
        <ChevronDown className="w-5 h-5 text-cream/40" />
      </div>
    </section>
  )
}
