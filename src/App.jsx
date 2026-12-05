import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Collections from './components/Collections.jsx'
import StoneViewer from './components/StoneViewer.jsx'
import Factory from './components/Factory.jsx'
import Supply from './components/Supply.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import MobileCta from './components/MobileCta.jsx'

export default function App() {
  const [product, setProduct] = useState('')
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" data-page className="btn btn-gold fixed left-3 top-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <div id="top-sentinel" aria-hidden="true" className="absolute top-0 h-10 w-px" />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <div data-page className="contents"><Hero /><About /><Collections onEnquire={setProduct} /><StoneViewer onEnquire={setProduct} /><Factory /><Supply /></div>
        <Gallery />
        <div data-page className="contents"><Contact product={product} onProduct={setProduct} /></div>
      </main>
      <div data-page><Footer /></div>
      <MobileCta />
    </MotionConfig>
  )
}
