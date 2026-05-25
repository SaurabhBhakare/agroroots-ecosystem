const statusConfig = {
  active: { bg: 'bg-leaf-50', text: 'text-leaf', dot: 'bg-leaf' },
  upcoming: { bg: 'bg-gold-50', text: 'text-gold-dark', dot: 'bg-gold' },
  planned: { bg: 'bg-soil-50', text: 'text-soil', dot: 'bg-soil' },
  completed: { bg: 'bg-leaf-50', text: 'text-leaf-dark', dot: 'bg-leaf-dark' },
  vision: { bg: 'bg-cream-dark', text: 'text-bark/70', dot: 'bg-bark/40' },
}

export default function Badge({ status, label }) {
  const config = statusConfig[status] || statusConfig.planned
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-sans font-medium px-3 py-1 rounded-full ${config.bg} ${config.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} ${status === 'active' ? 'animate-pulse' : ''}`} />
      {label}
    </span>
  )
}
