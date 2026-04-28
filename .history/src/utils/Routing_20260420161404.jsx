import React from 'react'
import { Routes } from 'react-router-dom'

function Routing() {
  return (
    <div>
      <Routes>
        <Routes path='/' element={<h1>Home</h1>} />
      </Routes>
    </div>
  )
}

export default Routing
