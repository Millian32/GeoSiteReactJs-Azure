import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { galleries } from '../data/galleries.js'
import { jobCategories } from '../data/jobs.js'

const items = [
  { text: 'Home', to: '/' },
  {
    text: 'List of Jobs',
    links: jobCategories.map((c) => ({ text: c.title, to: `/jobs/${c.slug}` })),
  },
  { text: 'Flushing/Purging', to: '/flushing-purging' },
  {
    text: 'Project Photos',
    links: galleries.map((g) => ({ text: g.title, to: `/photos/${g.slug}` })),
  },
  { text: 'What is Geothermal', to: '/what-is-geothermal' },
  { text: 'Contact', to: '/contact' },
  { text: 'What We Do', to: '/what-we-do' },
]

function Dropdown({ text, links }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const mouseOver = useRef(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const closeIfOutside = (e) => !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('pointerdown', closeIfOutside)
    return () => document.removeEventListener('pointerdown', closeIfOutside)
  }, [open])

  const hover = (isOver) => (e) => {
    if (e.pointerType !== 'mouse') return
    mouseOver.current = isOver
    setOpen(isOver)
  }

  return (
    <li
      ref={ref}
      className="dropdown"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => e.relatedTarget && !ref.current.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      {/* A mouse click must not close the menu that hovering just opened. */}
      <button type="button" aria-expanded={open} onClick={() => setOpen(mouseOver.current || !open)}>
        {text} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul>
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} onClick={() => setOpen(false)}>
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Menu() {
  return (
    <nav>
      <ul className="menu">
        {items.map((item) =>
          item.links ? (
            <Dropdown key={item.text} {...item} />
          ) : (
            <li key={item.text}>
              <Link to={item.to}>{item.text}</Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  )
}
