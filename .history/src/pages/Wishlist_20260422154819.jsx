import React from 'react'
import { Link } from 'react-router-dom'

function Wishlist() {
  return (
    <div className="mt-50">
        <div className="">
            <Link className="text-orange-500 ml-10" to="/">Home</Link> / <span className="text-gray-500">Wishlist</span>
        </div>
        <div className=''>
            <h1 className='text-3xl font-bold text-center mt-20'>Your Wishlist is Empty</h1>
        </div>
    </div>
  )
}

export default Wishlist
