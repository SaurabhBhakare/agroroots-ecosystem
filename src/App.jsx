import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Verticals from './pages/Verticals'
import Roadmap from './pages/Roadmap'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center">
        <div className="font-serif text-8xl text-cream-dark font-bold mb-4">404</div>
        <h1 className="font-serif text-2xl text-bark mb-2">Page Not Found</h1>
        <p className="font-sans text-bark/50 mb-6 text-sm">This path doesn't exist in our ecosystem.</p>
        <a href="/agroroots-ecosystem/" className="btn-primary">Return Home</a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename="/agroroots-ecosystem/">
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/verticals" element={<Verticals />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
