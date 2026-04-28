import React from 'react'
import { Link } from 'react-router-dom'

function Wishlist() {
  return (
    <div className="mt-50">
        <div className="">
            <Link className="text-orange-500 ml-20" to="/">Home</Link> / <span className="text-gray-500">Wishlist</span>
        </div>
    </div>
  )
}

export default Wishlist
