import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'

function Routing() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<h1>Home</h1>} />
        <Route path='/about' element={<h1>About</h1>} />
        <Route path='/contact' element={<h1>Contact</h1>} />
      </Routes>
    </div>
  )
}

export default Routing
