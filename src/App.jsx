import { useState } from 'react'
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
import Footer from './components/Footer'

export default function App() {
  const [fh, setFh] = useState(0)
  return (
    <>
      <Loader />
      <ProgressBar />
      <Cursor />
      <Nav />
      <div className="curtain" style={{ marginBottom: fh }}>
        <main id="top">
          <Hero />
          <Marquee />
          <Services />
          <Work />
          <About />
          <Stack />
        </main>
      </div>
      <Footer onHeight={setFh} />
    </>
  )
}
