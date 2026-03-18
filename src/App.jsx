import React from 'react'
import LandingPage from './pages/LandingPage'
import { Route, Routes } from 'react-router'
import Projects from './pages/Projects'
import TechStack from './pages/TechStack'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/tech-stack' element={<TechStack />} />
      </Routes>
    </>
  )
}

export default App