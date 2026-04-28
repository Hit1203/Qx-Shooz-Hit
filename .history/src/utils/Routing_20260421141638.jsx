import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'


function Routing() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Hom} />
      </Routes>
    </div>
  )
}

export default Routing
