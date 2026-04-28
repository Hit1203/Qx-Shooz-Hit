import React from 'react'
import { Link } from 'react-router-dom'

function Wishlist() {
  return (
    <div className="mt-50">
        <div className="">
            <Link className="text-orange-500 ml-10" to="/">Home</Link> / <span className="text-gray-500">Wishlist</span>
        </div>
        <div className=''>
            <h1 className='text-2xl font-semibold text-center'>Wishlist</h1>
        </div>
        <div className="flex justify-center items-center mt-20">
            <h1 className=" flex gap-2.5 px-3 py-2 bg-orange-200  absolute justify-center items-center">There are no products in your Wishlish!</h1>
        </div>
    </div>
  )
}

export default Wishlist
