import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Loader2, Monitor, Smartphone, Tablet, X } from 'lucide-react'

const devices = [
  { id: 'desktop', label: 'Desktop', Icon: Monitor, width: '100%' },
  { id: 'tablet', label: 'Tablet', Icon: Tablet, width: '820px' },
  { id: 'mobile', label: 'Mobile', Icon: Smartphone, width: '390px' },
]

export default function PreviewModal({ project, onClose }) {
  const [device, setDevice] = useState('desktop')
  const [loading, setLoading] = useState(true)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!project) return
    setLoading(true)
    setDevice(window.innerWidth < 768 ? 'mobile' : 'desktop')
    const prev = document.activeElement
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [project, onClose])

  const width = devices.find((d) => d.id === device).width

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/60 p-0 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} website preview`}
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full max-w-7xl flex-col overflow-hidden bg-paper sm:h-[92vh] sm:rounded-3xl sm:shadow-2xl"
          >
            {/* browser-style toolbar */}
            <div className="flex items-center gap-3 border-b border-line bg-white px-4 py-3">
              <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
                <span className="size-3 rounded-full bg-[#ff5f57]" />
                <span className="size-3 rounded-full bg-[#febc2e]" />
                <span className="size-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{project.name}</p>
                <p className="truncate text-xs text-muted">
                  {project.category} · {project.label?.toLowerCase() ?? 'concept demo for a fictional business'}
                </p>
              </div>
              <div className="hidden items-center rounded-full bg-paper p-1 md:flex" role="group" aria-label="Preview size">
                {devices.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setDevice(id)}
                    aria-pressed={device === id}
                    title={label}
                    className={`grid size-8 place-items-center rounded-full transition ${device === id ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'}`}
                  >
                    <Icon className="size-4" />
                    <span className="sr-only">{label}</span>
                  </button>
                ))}
              </div>
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-dark !px-4 !py-2 text-xs">
                <span className="hidden sm:inline">Open in new tab</span>
                <ArrowUpRight className="size-4" />
              </a>
              <button ref={closeRef} onClick={onClose} className="grid size-9 place-items-center rounded-full hover:bg-paper" aria-label="Close preview">
                <X className="size-5" />
              </button>
            </div>

            <div className="relative flex flex-1 justify-center overflow-hidden bg-[#ebe7df]">
              {loading && (
                <div className="absolute inset-0 grid place-items-center text-muted">
                  <Loader2 className="size-6 animate-spin" />
                </div>
              )}
              <iframe
                key={project.id}
                src={project.demoUrl}
                title={`${project.name} website preview`}
                onLoad={() => setLoading(false)}
                className="h-full bg-white transition-[width] duration-500 ease-out"
                style={{ width, maxWidth: '100%', boxShadow: device === 'desktop' ? 'none' : '0 20px 50px -20px rgba(0,0,0,.35)' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
