import { Link } from 'react-router-dom'
import { Leaf, Mail, Phone, MapPin } from 'lucide-react'
import siteData from '../../data/site.json'

export default function Footer() {
  const { brand, nav } = siteData

  return (
    <footer className="bg-bark text-cream-dark">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-leaf rounded-full flex items-center justify-center">
                <Leaf className="w-4 h-4 text-cream" />
              </div>
              <span className="font-serif text-lg font-semibold text-cream">{brand.name}</span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-cream-dark/70 max-w-xs mb-6">
              {brand.description}
            </p>
            <p className="font-serif text-gold italic text-sm">"{brand.tagline}"</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-widest uppercase text-cream/50 mb-4">Navigate</h4>
            <ul className="space-y-2">
              {nav.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-sans text-sm text-cream-dark/70 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-widest uppercase text-cream/50 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-leaf mt-0.5 flex-shrink-0" />
                <span className="font-sans text-sm text-cream-dark/70">{brand.location.full}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-leaf flex-shrink-0" />
                <a href={`tel:${brand.contact.phone}`} className="font-sans text-sm text-cream-dark/70 hover:text-gold transition-colors">
                  {brand.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-leaf flex-shrink-0" />
                <a href={`mailto:${brand.contact.email}`} className="font-sans text-sm text-cream-dark/70 hover:text-gold transition-colors">
                  {brand.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream/30">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p className="font-sans text-xs text-cream/30">
            Est. {brand.established} · Jawalban, Beed, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  )
}
