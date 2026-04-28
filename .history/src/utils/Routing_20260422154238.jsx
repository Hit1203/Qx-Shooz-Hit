import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Wishlist from '../pages/Wishlist'

function Routing() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/wishlist' element={<Wishlist/>} />
      </Routes>
    </div>
  )
}

export default Routing
