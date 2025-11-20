import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import HomePage from './pages/HomePage'
import Hosting from './pages/Hosting'
import Domain from './pages/Domain'
import About from './pages/About'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import Navbar from './component/Navbar'
import Footer from './component/Footer'

const App = () => {
  const location = useLocation()
  const hideHeaderFooter = ['/auth'].includes(location.pathname)
  return (
    <div>
      {!hideHeaderFooter && <Navbar/>}
      
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/hosting' element={<Hosting />} />
        <Route path='/domain' element={<Domain />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/auth' element={<Auth />} />
      </Routes>
        {!hideHeaderFooter && <Footer/>}
      
    </div>
  )
}

export default App
