import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'

function Routing() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<h1>Home</h1>} />
      </Routes>
    </div>
  )
}

export default Routing
