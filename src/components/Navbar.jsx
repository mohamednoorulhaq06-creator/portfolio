import { useEffect, useRef, useState } from 'react'
import { CodeXml, Menu, Moon, Sun, X } from 'lucide-react'
import { ExternalLink } from './Shared'

const navigation = [ ['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact'] ]

export default function Navbar({ data, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  useEffect(() => {
    if (!open) return
    function escape(event) {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus() }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])
  return <header className="site-header">
    <div className="container nav-inner">
      <a className="monogram" href="#top" aria-label={`${data.name}, back to top`} onClick={() => setOpen(false)}>{data.monogram}</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        {data.links.github && <ExternalLink href={data.links.github} className="nav-github"><CodeXml size={17} aria-hidden="true" /> <span>GitHub</span></ExternalLink>}
        <button className="icon-button" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button ref={menuButton} className="icon-button menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </div>
    <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
      {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
  </header>
}
