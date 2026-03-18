import React from 'react'
import LandingPage from './pages/LandingPage'
import { Route, Routes } from 'react-router'
import Projects from './pages/Projects'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/projects' element={<Projects />} />
      </Routes>
    </>
  )
}

export default App