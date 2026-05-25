import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import SectionHeading from '../components/ui/SectionHeading'
import roadmapData from '../data/roadmap.json'

const statusIcon = {
  completed: CheckCircle2,
  active: Circle,
  planned: Clock,
  vision: Clock,
}
const statusColor = {
  completed: 'text-leaf',
  active: 'text-gold',
  planned: 'text-bark/30',
  vision: 'text-bark/20',
}

export default function RoadmapPreview() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="bg-cream section-padding">
      <div className="container-max">
        <div className="text-center">
          <SectionHeading
            label="Future Roadmap"
            title="Where We're Headed"
            subtitle="A phased journey from single-farm roots to a multi-vertical rural ecosystem generating sustainable impact for generations."
          />
        </div>

        <div
          ref={ref}
          className={`relative max-w-3xl mx-auto transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-cream-dark hidden md:block" />

          <div className="space-y-6">
            {roadmapData.slice(0, 3).map((phase, i) => {
              const Icon = statusIcon[phase.status]
              return (
                <div
                  key={phase.id}
                  className={`relative flex gap-6 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className={`hidden md:flex w-12 h-12 rounded-full border-2 items-center justify-center flex-shrink-0 bg-cream z-10 ${
                    phase.status === 'completed' ? 'border-leaf' : phase.status === 'active' ? 'border-gold' : 'border-cream-dark'
                  }`}>
                    <Icon className={`w-5 h-5 ${statusColor[phase.status]} ${phase.status === 'active' ? 'animate-pulse' : ''}`} />
                  </div>
                  <div className={`flex-1 p-6 rounded-2xl border-2 ${
                    phase.status === 'active' ? 'border-gold bg-gold-50' : 'border-cream-dark bg-cream-light'
                  }`}>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="font-sans text-xs font-semibold tracking-widest uppercase text-leaf">{phase.phase}</span>
                      <span className="font-sans text-xs text-bark/40">{phase.period}</span>
                      {phase.status === 'active' && (
                        <span className="text-xs bg-gold text-cream px-2 py-0.5 rounded-full font-sans">Current</span>
                      )}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-bark mb-1">{phase.title}</h3>
                    <p className="font-sans text-sm text-bark/60 leading-relaxed">{phase.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link to="/roadmap" className="btn-primary">
            View Full Roadmap <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
