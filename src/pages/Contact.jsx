import { useEffect } from 'react'
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import siteData from '../data/site.json'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact — AgroRoots Ecosystem'
    window.scrollTo(0, 0)
  }, [])

  const { brand } = siteData

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const subject = encodeURIComponent(`Partnership Inquiry from ${formData.get('name')}`)
    const body = encodeURIComponent(
      `Name: ${formData.get('name')}\nPhone: ${formData.get('phone')}\nInterest: ${formData.get('interest')}\n\nMessage:\n${formData.get('message')}`
    )
    window.location.href = `mailto:${brand.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-cream-dark py-16 md:py-24 border-b border-cream">
        <div className="container-max section-padding text-center">
          <SectionHeading
            label="Get In Touch"
            title="Let's Build Something Together"
            subtitle="Whether you're a farmer, buyer, entrepreneur, or investor — we'd love to hear from you. Every collaboration starts with a conversation."
          />
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-cream section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans text-xs font-medium text-bark/50 uppercase tracking-widest mb-2">
                      Full Name *
                    </label>
                    <input
                      name="name"
                      required
                      type="text"
                      placeholder="Your full name"
                      className="w-full bg-cream-light border border-cream-dark rounded-xl px-4 py-3 font-sans text-sm text-bark placeholder-bark/30 focus:outline-none focus:border-leaf transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-medium text-bark/50 uppercase tracking-widest mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+91 ..."
                      className="w-full bg-cream-light border border-cream-dark rounded-xl px-4 py-3 font-sans text-sm text-bark placeholder-bark/30 focus:outline-none focus:border-leaf transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-bark/50 uppercase tracking-widest mb-2">
                    Area of Interest
                  </label>
                  <select
                    name="interest"
                    className="w-full bg-cream-light border border-cream-dark rounded-xl px-4 py-3 font-sans text-sm text-bark focus:outline-none focus:border-leaf transition-colors appearance-none"
                  >
                    <option value="">Select one...</option>
                    <option>Dairy Products / Partnership</option>
                    <option>Organic Compost — Farming Use</option>
                    <option>Silk / Sericulture Collaboration</option>
                    <option>Investment &amp; Business Partnership</option>
                    <option>Employment / Joining the Team</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-bark/50 uppercase tracking-widest mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us a little about yourself and what you have in mind..."
                    className="w-full bg-cream-light border border-cream-dark rounded-xl px-4 py-3 font-sans text-sm text-bark placeholder-bark/30 focus:outline-none focus:border-leaf transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message via Email
                </button>
                <p className="font-sans text-xs text-bark/40 text-center">
                  This will open your email client. Alternatively, WhatsApp us directly.
                </p>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-cream-dark rounded-2xl p-6">
                <h3 className="font-serif text-xl font-semibold text-bark mb-5">Contact Details</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-leaf-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-leaf" />
                    </div>
                    <div>
                      <div className="font-sans text-xs text-bark/40 mb-0.5">Location</div>
                      <div className="font-sans text-sm text-bark">{brand.location.full}</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-leaf-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-leaf" />
                    </div>
                    <div>
                      <div className="font-sans text-xs text-bark/40 mb-0.5">Phone</div>
                      <a href={`tel:${brand.contact.phone}`} className="font-sans text-sm text-bark hover:text-leaf transition-colors">
                        {brand.contact.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-leaf-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-leaf" />
                    </div>
                    <div>
                      <div className="font-sans text-xs text-bark/40 mb-0.5">Email</div>
                      <a href={`mailto:${brand.contact.email}`} className="font-sans text-sm text-bark hover:text-leaf transition-colors break-all">
                        {brand.contact.email}
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <a
                href={`https://wa.me/${brand.contact.whatsapp.replace(/\D/g, '')}?text=Hello%2C%20I%20want%20to%20know%20more%20about%20AgroRoots`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white rounded-2xl p-5 font-sans text-sm font-medium hover:bg-[#22BF5B] transition-colors w-full"
              >
                <MessageCircle className="w-5 h-5 flex-shrink-0" />
                Chat with us on WhatsApp
              </a>

              <div className="bg-soil-50 rounded-2xl p-6 border border-soil-100">
                <h4 className="font-serif text-base font-semibold text-bark mb-2">We Welcome</h4>
                <ul className="space-y-1.5">
                  {['Dairy product buyers', 'Compost bulk orders', 'Silk & cocoon buyers', 'Investment discussions', 'Media & press inquiries', 'Farmer collaboration'].map(i => (
                    <li key={i} className="font-sans text-xs text-bark/60 flex items-center gap-2">
                      <div className="w-1 h-1 bg-soil rounded-full" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
