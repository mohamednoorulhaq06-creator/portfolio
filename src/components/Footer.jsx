import { ArrowUp } from 'lucide-react'

export default function Footer({ data }) {
  return <footer className="site-footer"><div className="container footer-inner">
    <p>© {new Date().getFullYear()} {data.name}</p>
    <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
  </div></footer>
}
