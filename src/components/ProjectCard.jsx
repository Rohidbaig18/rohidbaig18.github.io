import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye } from 'lucide-react'
import { useNotice } from './ui'

const ProjectCard = forwardRef(function ProjectCard({ project, onPreview }, ref) {
  const notice = useNotice()
  const ready = Boolean(project.demoUrl)
  const soon = () => notice(`${project.name} is coming soon.`)

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-[0_1px_2px_rgba(0,0,0,.04)] transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgba(20,20,20,.28)]"
    >
      <button
        onClick={() => (ready ? onPreview(project) : soon())}
        className="relative block aspect-[16/10] overflow-hidden bg-line/50 text-left"
        aria-label={`Preview ${project.name}`}
      >
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.label ? `${project.name}, ${project.category}` : `Homepage of the ${project.name} demo website`}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <span className="grid h-full place-items-center font-serif text-2xl text-muted italic">{project.name}</span>
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition duration-300 group-hover:bg-ink/25 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-lg">
            <Eye className="size-4" /> Quick preview
          </span>
        </span>
        <span className="absolute top-3 left-3 flex gap-1.5">
          {project.featured && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-white">Featured</span>
          )}
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur">
            {ready ? (project.label ?? 'Concept demo') : 'Coming soon'}
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow">{project.category}</p>
        <h3 className="mt-2 font-serif text-[1.7rem] leading-tight">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md bg-paper px-2 py-1 text-[11px] font-medium text-muted">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-5">
          <button onClick={() => (ready ? onPreview(project) : soon())} className="btn-line flex-1 !py-2.5">
            <Eye className="size-4" /> Live Demo
          </button>
          {ready ? (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-dark flex-1 !py-2.5">
              View Website <ArrowUpRight className="size-4" />
            </a>
          ) : (
            <button onClick={soon} className="btn-dark flex-1 !py-2.5 opacity-60">
              View Website <ArrowUpRight className="size-4" />
            </button>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-1 text-center text-sm text-muted underline underline-offset-4 hover:text-ink"
            >
              See the code on GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
})

export default ProjectCard
