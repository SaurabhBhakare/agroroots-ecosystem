import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function VisionMission() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="bg-leaf section-padding relative overflow-hidden">
      {/* Background grain */}
      <div className="absolute inset-0 bg-grain opacity-20" />

      <div className="container-max relative">
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Vision */}
          <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-cream/20">
            <span className="section-label text-gold mb-4 block">Our Vision</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-cream mb-6 leading-tight">
              A thriving rural ecosystem where the soil sustains generations.
            </h2>
            <p className="font-sans text-cream/70 leading-relaxed">
              We envision a future where rural communities of Maharashtra are not just surviving — but thriving through diversified, sustainable agro-industries that are modern, dignified, and environmentally responsible.
            </p>
          </div>

          {/* Mission */}
          <div className="p-8 md:p-12">
            <span className="section-label text-gold mb-4 block">Our Mission</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-cream mb-6 leading-tight">
              Build, grow, and connect rural ventures with purpose and integrity.
            </h2>
            <p className="font-sans text-cream/70 leading-relaxed">
              To develop multiple complementary agro-businesses that generate sustainable rural livelihoods, produce natural high-quality products, and demonstrate that rural India can lead in innovation — not just tradition.
            </p>
          </div>
        </div>

        {/* Values strip */}
        <div className="mt-12 pt-12 border-t border-cream/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 'Purity', desc: 'Natural processes, no shortcuts' },
              { value: 'Sustainability', desc: 'Built to last, not just grow' },
              { value: 'Dignity', desc: 'Rural work deserves respect' },
              { value: 'Community', desc: 'We rise by lifting others' },
            ].map((v, i) => (
              <div key={i} className="text-center">
                <div className="font-serif text-xl font-semibold text-gold mb-1">{v.value}</div>
                <div className="font-sans text-xs text-cream/50">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
