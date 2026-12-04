import Loader from './components/Loader'
import ProgressBar from './components/ProgressBar'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Work from './components/Work'
import About from './components/About'
import Stack from './components/Stack'
import Contact from './components/Contact'
import { go } from './components/go'

export default function App() {
  return (
    <>
      <Loader />
      <ProgressBar />
      <Cursor />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <About />
        <Stack />
        <Contact />
      </main>
      <footer className="foot mono">
        <span>© {new Date().getFullYear()} Vijay</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); go('top') }}>Back to top ↑</a>
      </footer>
    </>
  )
}
