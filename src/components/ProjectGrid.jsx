import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { filters, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectFilters from './ProjectFilters'
import PreviewModal from './PreviewModal'
import { Reveal } from './ui'

export default function ProjectGrid() {
  const [active, setActive] = useState('all')
  const [preview, setPreview] = useState(null)
  const close = useCallback(() => setPreview(null), [])

  const counts = useMemo(
    () =>
      Object.fromEntries(
        filters.map((f) => [f.id, f.id === 'all' ? projects.length : projects.filter((p) => p.filters.includes(f.id)).length]),
      ),
    [],
  )
  const visible = active === 'all' ? projects : projects.filter((p) => p.filters.includes(active))

  return (
    <section id="projects" className="border-t border-line bg-white/50 py-24 sm:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">Selected work · {projects.length} projects</p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Websites I’ve Designed <em className="text-accent">&amp;</em> Developed
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-muted lg:pb-2">
              Exploring digital experiences for restaurants, cafés, hotels, clinics, coaching centres and local businesses.
              <span className="mt-2 block text-xs text-muted/80">
                Concept demos for fictional brands, built to show what your business website could look like. One personal web app is included too.
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-10">
          <ProjectFilters filters={filters} active={active} counts={counts} onChange={setActive} />
        </Reveal>

        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} onPreview={setPreview} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <PreviewModal project={preview} onClose={close} />
    </section>
  )
}
