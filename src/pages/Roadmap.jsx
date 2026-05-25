import { useEffect } from 'react'
import { CheckCircle2, Circle, Clock, Star } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import roadmapData from '../data/roadmap.json'

const statusConfig = {
  completed: { icon: CheckCircle2, color: 'text-leaf', bgColor: 'bg-leaf-50 border-leaf', label: 'Completed' },
  active: { icon: Circle, color: 'text-gold', bgColor: 'bg-gold-50 border-gold', label: 'In Progress' },
  planned: { icon: Clock, color: 'text-soil', bgColor: 'bg-soil-50 border-soil-100', label: 'Planned' },
  vision: { icon: Star, color: 'text-bark/40', bgColor: 'bg-cream-dark border-cream-dark', label: 'Vision' },
}

export default function Roadmap() {
  useEffect(() => {
    document.title = 'Future Roadmap — AgroRoots Ecosystem'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-bark py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-30" />
        <div className="container-max section-padding text-center relative">
          <SectionHeading
            label="Our Roadmap"
            title="Building for Generations"
            subtitle="A transparent look at where we've been, where we stand today, and the ambitious path we're laying for the future of rural agro-enterprise in Maharashtra."
            light
          />
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-cream section-padding">
        <div className="container-max max-w-4xl mx-auto">
          <div className="relative">
            {/* Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-cream-dark md:-translate-x-0.5" />

            <div className="space-y-12">
              {roadmapData.map((phase, i) => {
                const cfg = statusConfig[phase.status]
                const Icon = cfg.icon
                const isRight = i % 2 === 0

                return (
                  <div key={phase.id} className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${isRight ? '' : 'md:flex-row-reverse'}`}>
                    {/* Timeline dot */}
                    <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2 z-10">
                      <div className={`w-12 h-12 rounded-full border-2 bg-cream flex items-center justify-center ${
                        phase.status === 'active' ? 'border-gold shadow-lg shadow-gold/20' : phase.status === 'completed' ? 'border-leaf' : 'border-cream-dark'
                      }`}>
                        <Icon className={`w-5 h-5 ${cfg.color} ${phase.status === 'active' ? 'animate-pulse' : ''}`} />
                      </div>
                    </div>

                    {/* Spacer for center alignment */}
                    <div className="hidden md:block flex-1" />

                    {/* Card */}
                    <div className={`ml-16 md:ml-0 flex-1 ${phase.status === 'active' ? 'ring-1 ring-gold' : ''} bg-cream-light rounded-2xl border border-cream-dark p-6 md:p-8 shadow-sm`}>
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="font-sans text-xs font-semibold tracking-widest uppercase text-leaf">{phase.phase}</span>
                        <span className="font-sans text-xs text-bark/40 border border-cream-dark px-2 py-0.5 rounded-full">{phase.period}</span>
                        {phase.status === 'active' && (
                          <span className="font-sans text-xs bg-gold text-cream px-3 py-0.5 rounded-full">Current Phase</span>
                        )}
                      </div>
                      <h3 className="font-serif text-xl md:text-2xl font-semibold text-bark mb-3">{phase.title}</h3>
                      <p className="font-sans text-sm text-bark/60 leading-relaxed mb-5">{phase.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {phase.milestones.map((m, j) => (
                          <div key={j} className="flex items-start gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${
                              phase.status === 'completed' ? 'bg-leaf' : phase.status === 'active' ? 'bg-gold' : 'bg-bark/20'
                            }`} />
                            <span className="font-sans text-xs text-bark/60">{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Impact vision */}
      <section className="bg-leaf-dark section-padding">
        <div className="container-max text-center max-w-2xl mx-auto">
          <span className="section-label text-gold block mb-4">Ultimate Vision</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream font-semibold mb-4 leading-tight">
            500+ Rural Families. One Ecosystem.
          </h2>
          <p className="font-sans text-cream/70 leading-relaxed">
            By 2032, AgroRoots aims to be a model rural enterprise for Maharashtra — directly supporting over 500 rural families through employment, cooperative sourcing, and farmer empowerment programs, while building a brand synonymous with sustainable rural innovation.
          </p>
        </div>
      </section>
    </div>
  )
}
