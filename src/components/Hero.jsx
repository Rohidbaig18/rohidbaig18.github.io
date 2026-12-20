import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Mail, MapPin } from 'lucide-react'
import { links, personalInfo } from '../data/personalInfo'
import { GithubIcon, LinkedinIcon, SmartLink } from './ui'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
})

function Portrait() {
  const p = personalInfo
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease }}
      className="group relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:mx-0 lg:max-w-none"
    >
      {/* offset frame */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border border-ink/15 transition duration-500 group-hover:translate-x-4 group-hover:translate-y-4" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#e9e4da] shadow-[0_30px_60px_-30px_rgba(20,20,20,.35)] lg:aspect-auto lg:h-[min(68vh,620px)]">
        {p.photo ? (
          <img
            src={p.photo}
            alt={p.photoAlt}
            width="960"
            height="1200"
            fetchPriority="high"
            className="h-full w-full object-cover grayscale-[15%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
          />
        ) : (
          // Placeholder until a photo path is set in src/data/personalInfo.js
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-4 transition duration-700 group-hover:scale-[1.03]"
            role="img"
            aria-label="Photo placeholder"
          >
            <svg viewBox="0 0 200 240" className="w-1/2 text-ink/15" aria-hidden="true">
              <circle cx="100" cy="82" r="46" fill="currentColor" />
              <path d="M18 240c4-58 40-92 82-92s78 34 82 92Z" fill="currentColor" />
            </svg>
            <span className="font-serif text-2xl text-ink/40 italic">Your photo here</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      </div>
      <figcaption className="absolute -bottom-4 left-5 flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-medium shadow-sm">
        <MapPin className="size-3.5 text-accent" />
        {p.location}
      </figcaption>
    </motion.figure>
  )
}

export default function Hero() {
  const p = personalInfo
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pt-20 pb-14 lg:pt-16 lg:pb-8">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Portrait />

        <div className="text-center lg:text-left">
          <motion.div {...rise(0.1)} className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {p.availability}
            </span>
          </motion.div>

          <motion.p {...rise(0.18)} className="mt-6 text-sm font-semibold tracking-[0.2em] text-muted uppercase">
            {p.name} <span className="text-accent">·</span> {p.role}
          </motion.p>

          <motion.h1
            {...rise(0.26)}
            className="mt-3 font-serif text-[2.9rem] leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            Building Websites That Help Businesses <em className="text-accent">Grow.</em>
          </motion.h1>

          <motion.p {...rise(0.34)} className="mx-auto mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted lg:mx-0">
            {p.description}
          </motion.p>

          <motion.div {...rise(0.42)} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#projects" className="btn-dark group">
              Explore My Work
              <ArrowDownRight className="size-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="btn-line group">
              Contact Me
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.ul {...rise(0.5)} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted lg:justify-start">
            <li>
              <SmartLink href={p.github} missing="GitHub link not added yet." className="inline-flex items-center gap-2 transition hover:text-ink">
                <GithubIcon className="size-4" /> GitHub
              </SmartLink>
            </li>
            <li>
              <SmartLink href={p.linkedin} missing="LinkedIn link not added yet." className="inline-flex items-center gap-2 transition hover:text-ink">
                <LinkedinIcon className="size-4" /> LinkedIn
              </SmartLink>
            </li>
            <li>
              <SmartLink href={links.email()} missing="Email address not added yet." className="inline-flex items-center gap-2 transition hover:text-ink">
                <Mail className="size-4" /> Email
              </SmartLink>
            </li>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
