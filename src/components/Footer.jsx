import { personalInfo } from '../data/personalInfo'
import { SmartLink } from './ui'

export default function Footer() {
  const p = personalInfo
  const year = new Date().getFullYear()
  const linkCls = 'text-muted transition hover:text-ink'
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="#home" className="text-sm font-bold tracking-[0.14em]">ROHID BAIG</a>
          <p className="mt-2 text-sm text-muted">Designed and developed by Rohid Baig.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li><a href="#home" className={linkCls}>Home</a></li>
            <li><a href="#projects" className={linkCls}>Projects</a></li>
            <li><a href="#contact" className={linkCls}>Contact</a></li>
            <li><SmartLink href={p.github} missing="GitHub link not added yet." className={linkCls}>GitHub</SmartLink></li>
            <li><SmartLink href={p.linkedin} missing="LinkedIn link not added yet." className={linkCls}>LinkedIn</SmartLink></li>
          </ul>
        </nav>
      </div>
      <p className="wrap mt-8 text-xs text-muted/80">© {year} Rohid Baig. All rights reserved.</p>
    </footer>
  )
}
