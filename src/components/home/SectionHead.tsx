import { Link } from 'react-router-dom'
import { Eyebrow, Reveal } from '../ui/Reveal'
export default function SectionHead({ eyebrow, title, link }: { eyebrow: string; title: string; link?: { to: string; label: string } }) {
  return (
    <Reveal className="flex items-end justify-between gap-6 mb-10 md:mb-14">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 font-serif font-light text-[36px] md:text-[56px] leading-[1.02]">{title}</h2>
      </div>
      {link && <Link to={link.to} className="shrink-0 text-[11px] md:text-[12px] uppercase tracking-[0.14em] link-underline pb-1">{link.label}</Link>}
    </Reveal>
  )
}
