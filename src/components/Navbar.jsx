// src/components/Navbar.jsx

import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useTheme } from '../context/ThemeContext'

import MobileMenu from './MobileMenu'

import { useState } from 'react'

export default function Navbar() {

  const { cartItems } = useCart()

  const { wishlistItems } = useWishlist()

  const { user, logout } = useAuth()

  const { darkMode, toggleDarkMode } = useTheme()

  const [search, setSearch] = useState('')

  const [isOpen, setIsOpen] = useState(false)

  const navigate = useNavigate()

  const handleSearch = () => {

    if (search.trim() !== '') {

      navigate('/shop')
    }
  }

  const handleLogout = () => {

    logout()

    navigate('/')
  }

  return (

    <>

      {/* MOBILE MENU */}
      <MobileMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      {/* TOP BAR */}
      <div className="bg-black text-white text-xs sm:text-sm py-2 px-4 sm:px-8 flex flex-col sm:flex-row justify-between gap-2">

        <p>⭐ Premium Quality</p>

        <p>🚚 Free Delivery above ₹999</p>

        <p>🔒 Secure Payments</p>

      </div>

      {/* NAVBAR */}
      <nav className="bg-[#111] text-white px-4 sm:px-8 py-4 flex items-center justify-between gap-5 shadow-lg">

        {/* LOGO */}
        <Link to="/" className="text-center">

          <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-yellow-500">
            ANUBH
          </h1>

          <p className="text-xs sm:text-sm text-zinc-400">
            ENTERPRISES
          </p>

        </Link>

        {/* SEARCH */}
        <div className="hidden lg:flex w-[45%]">

          <input
            type="text"
            placeholder="Search jewellery..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-l-lg outline-none bg-white text-black placeholder:text-zinc-500"
          />

          <button
            onClick={handleSearch}
            className="bg-yellow-500 px-5 rounded-r-lg text-black font-semibold hover:bg-yellow-400 transition duration-300"
          >
            Search
          </button>

        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden lg:flex items-center gap-6 text-base">

          <Link
            to="/"
            className="hover:text-yellow-500 transition"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="hover:text-yellow-500 transition"
          >
            Shop
          </Link>

          <Link
            to="/wishlist"
            className="hover:text-yellow-500 transition"
          >
            Wishlist ({wishlistItems.length})
          </Link>

          <Link
            to="/cart"
            className="hover:text-yellow-500 transition"
          >
            Cart ({cartItems.length})
          </Link>

          {/* DARK MODE BUTTON */}
          <button
            onClick={toggleDarkMode}
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black transition duration-300 text-xl flex items-center justify-center"
          >

            {darkMode ? '☀️' : '🌙'}

          </button>

          {/* USER */}
          {!user ? (

            <Link
              to="/login"
              className="border border-zinc-700 px-5 py-2 rounded-lg hover:bg-white hover:text-black transition"
            >
              Login
            </Link>

          ) : (

            <div className="flex items-center gap-4">

              <p className="text-yellow-500 text-sm">
                {user.email}
              </p>

              <button
                onClick={handleLogout}
                className="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
              >
                Logout
              </button>

            </div>

          )}

        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex lg:hidden items-center gap-4">

          {/* DARK MODE */}
          <button
            onClick={toggleDarkMode}
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black transition duration-300 text-xl flex items-center justify-center"
          >

            {darkMode ? '☀️' : '🌙'}

          </button>

          {/* MENU BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className="text-4xl hover:text-yellow-500 transition"
          >
            ☰
          </button>

        </div>

      </nav>

      {/* MENU BAR */}
      <div className="bg-black text-white px-4 sm:px-8 py-4 hidden lg:flex gap-10 overflow-x-auto whitespace-nowrap border-t border-zinc-800">

        <button className="text-yellow-500 font-semibold">
          Home
        </button>

        <button className="hover:text-yellow-500 transition">
          Earrings
        </button>

        <button className="hover:text-yellow-500 transition">
          Rings
        </button>

        <button className="hover:text-yellow-500 transition">
          Bracelets
        </button>

        <button className="hover:text-yellow-500 transition">
          Necklaces
        </button>

        <button className="hover:text-yellow-500 transition">
          Bangles
        </button>

        <button className="hover:text-yellow-500 transition">
          Offers
        </button>

      </div>

    </>
  )
}