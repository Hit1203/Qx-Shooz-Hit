import React, { useState } from "react";
import {
  FaFacebookF,
  FaRegHeart,
  FaRegUser,
  FaSearch,
  FaTwitter,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";

function Nav({ cart = [], wish = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const itemCount1 = wish.reduce((sum, item) => sum + (item.qty || 1), 0);
  const itemCount2 = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  return (
    <>
      <nav className="fixed flex flex-col items-center justify-between w-full top-0 z-50 bg-white shadow-md">
        <div className="flex h-12 text-sm bg-zinc-200 px-4 md:px-15 lg:justify-between w-full items-center justify-center">
          <h1>One Day Delivery Available</h1>
          <div className="hidden lg:flex items-center gap-6">
            <div className="gap-2 flex">
              <a href="" className="hover:text-[#e98030]">
                Login
              </a>
              <span> / </span>
              <a href="" className="hover:text-[#e98030]">
                Register
              </a>
            </div>
            <div className="flex gap-5 ">
              <FaFacebookF
                size={15}
                className="hover:text-[#e98030] cursor-pointer "
              />
              <FaTwitter
                size={15}
                className="hover:text-[#e98030] cursor-pointer"
              />
              <FaInstagram
                size={17}
                className="hover:text-[#e98030] cursor-pointer"
              />
            </div>
          </div>
        </div>
        {/* + */}
        <div className="flex h-20 md:h-25 items-center justify-between w-full px-4 md:px-15">
          <div className="lg:hidden flex items-center">
            <button
              className="text-black text-2xl cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
          <div className="flex-1 flex justify-center md:justify-between lg:justify-between">
            <a className="cursor-pointer md:ml-50 lg:ml-0" href="/">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=250"
                alt="Logo"
                className="w-32 md:w-auto"
              />
            </a>
            <div className="hidden lg:flex">
              <ul className="flex gap-12 font-semibold tracking-wider text-1">
                <li>
                  <a href="/" className="hover:text-[#e98030] hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="" className="hover:text-[#e98030] hover:underline">
                    Shop
                  </a>
                </li>
                <li>
                  <a
                    href="./products"
                    className="hover:text-[#e98030] hover:underline"
                  >
                    Product
                  </a>
                </li>
                <li>
                  <a href="" className="hover:text-[#e98030] hover:underline">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="" className="hover:text-[#e98030] hover:underline">
                    Pages
                  </a>
                </li>
                <li>
                  <a href="" className="hover:text-[#e98030] hover:underline">
                    Buy Now
                  </a>
                </li>
              </ul>
            </div>
            <div className="flex items-center min-[320px]:hidden md:flex gap-4 md:gap-7">
              <FaSearch
                size={21}
                className="hover:text-[#e98030] cursor-pointer"
              />
              <FaRegUser
                size={21}
                className="hover:text-[#e98030] cursor-pointer"
              />
              <div className="relative">
                <Link to="/wishlist">
                  <FaRegHeart
                    size={21}
                    className="hover:text-[#e98030] cursor-pointer"
                  />
                </Link>
                {itemCount1 > 0 && (
                  <span className="absolute top-2.5 -right-1.5 bg-red-500 text-white text-xs px-1 rounded-full">
                    {itemCount1}
                  </span>
                )}
              </div>
              <div className="relative">
                <FiShoppingBag
                  size={21}
                  className="hover:text-[#e98030] cursor-pointer"
                />
                {itemCount2 > 0 && (
                  <span className="absolute top-2.5 -right-1.5 bg-red-500 text-white text-xs px-1 rounded-full">
                    {itemCount2}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Mobile Menu Overlay */}
        <div
          className={`lg:hidden fixed inset-0 top-30 bg-white z-40 transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <ul className="flex flex-col p-6 gap-6 font-semibold tracking-wider text-lg">
            <li>
              <a
                href="/"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#e98030]"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#e98030]"
              >
                Shop
              </a>
            </li>
            <li>
              <a
                href="/products"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#e98030]"
              >
                Product
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#e98030]"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#e98030]"
              >
                Pages
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#e98030]"
              >
                Buy Now
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Nav;
