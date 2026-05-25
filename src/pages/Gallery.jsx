import { useEffect, useState } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import galleryData from '../data/gallery.json'

const categories = ['all', 'farm', 'dairy', 'compost', 'silk']

export default function Gallery() {
  useEffect(() => {
    document.title = 'Gallery — AgroRoots Ecosystem'
    window.scrollTo(0, 0)
  }, [])

  const [active, setActive] = useState('all')

  const filtered = active === 'all' ? galleryData : galleryData.filter(g => g.category === active)

  return (
    <div className="pt-20">
      <section className="bg-cream-dark py-16 md:py-24 border-b border-cream">
        <div className="container-max section-padding text-center">
          <SectionHeading
            label="Visual Journey"
            title="Life at AgroRoots"
            subtitle="An authentic look into our farms, fields, processes, and the natural world that powers everything we do."
          />
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full font-sans text-sm font-medium transition-all capitalize ${
                  active === cat
                    ? 'bg-leaf text-cream'
                    : 'bg-cream border border-cream-dark text-bark/60 hover:border-leaf hover:text-leaf'
                }`}
              >
                {cat === 'all' ? 'All Photos' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream section-padding">
        <div className="container-max">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map(item => (
              <div
                key={item.id}
                className="break-inside-avoid overflow-hidden rounded-xl group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-bark/0 group-hover:bg-bark/30 transition-all duration-300 flex items-end">
                    <div className="p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="font-sans text-sm text-cream font-medium">{item.title}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center font-sans text-sm text-bark/40 mt-12">
            More photos coming as the ecosystem grows.
          </p>
        </div>
      </section>
    </div>
  )
}
