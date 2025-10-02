import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import ColorShowcase from './components/ColorShowcase'
import { performanceMonitor } from './utils/performance'

function App(): React.ReactElement {
  useEffect(() => {
    // Set RTL direction for Persian language
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'fa'
    
    // Initialize performance monitoring and optimization
    performanceMonitor.optimizeForSlowConnection()
  }, [])

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans" dir="rtl">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/showcase" element={<ColorShowcase />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
