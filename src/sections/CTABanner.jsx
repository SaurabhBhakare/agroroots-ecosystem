import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="relative bg-soil section-padding overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-30" />
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=40"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container-max relative text-center">
        <span className="section-label text-gold mb-4 block">Get Involved</span>
        <h2 className="font-serif text-3xl md:text-5xl font-semibold text-cream mb-4 leading-tight max-w-2xl mx-auto">
          Want to Partner, Invest, or Collaborate?
        </h2>
        <p className="font-sans text-cream/70 max-w-xl mx-auto mb-8 leading-relaxed">
          We welcome conversations with farmers, buyers, rural entrepreneurs, investors, and anyone who shares our belief in the future of sustainable rural India.
        </p>
        <Link to="/contact" className="btn-gold">
          Start a Conversation <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
