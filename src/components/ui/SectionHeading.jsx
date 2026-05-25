export default function SectionHeading({ label, title, subtitle, align = 'center', light = false }) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto'
  const titleColor = light ? 'text-cream' : 'text-bark'
  const subtitleColor = light ? 'text-cream/70' : 'text-bark/60'

  return (
    <div className={`max-w-2xl mb-12 ${alignClass}`}>
      {label && (
        <span className={`section-label block mb-3 ${light ? 'text-gold' : 'text-leaf'}`}>
          {label}
        </span>
      )}
      <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-4 ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-sans text-base md:text-lg leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
