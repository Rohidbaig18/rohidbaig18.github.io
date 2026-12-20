import { motion } from 'framer-motion'

export default function ProjectFilters({ filters, active, counts, onChange }) {
  return (
    <div role="tablist" aria-label="Filter projects by business type" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {filters.map((f) => {
        const on = f.id === active
        return (
          <button
            key={f.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(f.id)}
            className={`relative shrink-0 rounded-full border px-4 py-2 text-sm transition ${
              on ? 'border-ink text-white' : 'border-line bg-white text-muted hover:border-ink/30 hover:text-ink'
            }`}
          >
            {on && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className="relative">
              {f.label} <span className={on ? 'text-white/60' : 'text-muted/60'}>{counts[f.id]}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
