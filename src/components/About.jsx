import { Briefcase, GraduationCap } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import { Reveal } from './ui'

const process = [
  ['01', 'Understand', 'Your menu, rooms, customers and what makes your place special.'],
  ['02', 'Design & build', 'A fast, mobile-first website that looks like your brand.'],
  ['03', 'Launch', 'Online and easy for customers to find, call, book or visit.'],
]

export default function About() {
  const p = personalInfo
  return (
    <section id="about" className="border-t border-line py-24 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            A Little <em className="text-accent">About</em> Me
          </h2>
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <GraduationCap className="size-5" />
            </span>
            <div>
              <p className="text-xs font-medium tracking-wide text-muted uppercase">Education</p>
              <p className="mt-1 font-medium">{p.education}</p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Briefcase className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wide text-muted uppercase">Experience</p>
              <ul className="space-y-4">
                {p.experience.map((e) => (
                  <li key={e.company} className="mt-1">
                    <p className="font-medium">{e.title}</p>
                    <p className="text-sm text-ink/80">{e.company}</p>
                    <p className="text-sm text-muted">{e.dates}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{e.work}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal delay={0.05}>
            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">{p.about}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <p className="text-xs font-medium tracking-wide text-muted uppercase">Technical background</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.skills.map((s) => (
                <li key={s} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm transition hover:border-ink/30">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {process.map(([n, t, d]) => (
              <div key={n} className="bg-white p-5">
                <p className="font-serif text-2xl text-accent italic">{n}</p>
                <p className="mt-2 text-sm font-semibold">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
