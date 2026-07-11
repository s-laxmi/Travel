import React, { useEffect, useState } from 'react'
import './app.css'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import Main from './Components/Main/Main'
import TempleDetail from './Components/TempleDetail/TempleDetail'
import Contact from './Components/Contact/Contact'
import News from './Components/News/News'
import Reviews from './Components/Reviews/Reviews'
import Packages from './Components/Packages/Packages'
import About from './Components/About/About'
import Footer from './Components/Footer/Footer'
import Chatbot from './Components/Chatbot/Chatbot'

const App = () => {
  const [selectedTemple, setSelectedTemple] = useState(null)
  const [page, setPage] = useState('home')
  const [filters, setFilters] = useState({ destination: '', date: '', maxPrice: 5000 })
  const [savedTemples, setSavedTemples] = useState(() => {
    try {
      const stored = localStorage.getItem('savedTemples')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('savedTemples', JSON.stringify(savedTemples))
    } catch {
      // ignore storage failures
    }
  }, [savedTemples])

  const handleSave = id => {
    setSavedTemples(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const handleShare = temple => {
    const text = `${temple.name} - ${temple.city}, ${temple.state}\nPilgrimage info: ${temple.deity} | Darshan ${temple.darshanTimings}`
    const url = window.location.href
    if (navigator.share) {
      navigator.share({ title: temple.name, text, url })
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${text}\n${url}`)
      alert('Temple details copied to clipboard.')
    } else {
      alert('Share is not supported in this browser.')
    }
  }

  const handleNavigate = pageName => {
    setPage(pageName)
    setSelectedTemple(null)
  }

  return (
     <>
       <Navbar onNavigate={handleNavigate} activePage={page} />
       {selectedTemple ? (
         <TempleDetail
           temple={selectedTemple}
           onBack={() => setSelectedTemple(null)}
           isSaved={savedTemples.includes(selectedTemple.id)}
           onSave={handleSave}
           onShare={handleShare}
         />
       ) : page === 'about' ? (
         <About />
       ) : page === 'contact' ? (
         <Contact />
       ) : page === 'news' ? (
         <News />
       ) : page === 'reviews' ? (
         <Reviews />
       ) : page === 'packages' ? (
         <Packages />
       ) : (
         <>
           <Home filters={filters} onFilterChange={setFilters} />
           <Main
             onSelect={setSelectedTemple}
             filters={filters}
             savedTemples={savedTemples}
             onSave={handleSave}
             onShare={handleShare}
           />
         </>
       )}
       <Chatbot />
       <Footer />
     </>
  )
}

export default App
