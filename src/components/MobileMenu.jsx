// src/components/MobileMenu.jsx

import { Link } from 'react-router-dom'

export default function MobileMenu({
  isOpen,
  setIsOpen,
}) {

  return (

    <div
      className={`fixed top-0 right-0 h-screen w-[300px] bg-black text-white z-50 transition duration-500

      ${
        isOpen
          ? 'translate-x-0'
          : 'translate-x-full'
      }`}
    >

      {/* TOP */}
      <div className="flex items-center justify-between px-6 py-6 border-b border-zinc-800">

        <div>

          <h1 className="text-3xl font-black text-yellow-500">
            ANUBH
          </h1>

          <p className="text-zinc-500 text-sm tracking-[3px]">
            ENTERPRISES
          </p>

        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="text-3xl hover:text-yellow-500 transition"
        >
          ✕
        </button>

      </div>

      {/* LINKS */}
      <div className="flex flex-col px-6 py-10 gap-6 text-lg">

        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="hover:text-yellow-500 transition"
        >
          Home
        </Link>

        <Link
          to="/shop"
          onClick={() => setIsOpen(false)}
          className="hover:text-yellow-500 transition"
        >
          Shop
        </Link>

        <Link
          to="/wishlist"
          onClick={() => setIsOpen(false)}
          className="hover:text-yellow-500 transition"
        >
          Wishlist
        </Link>

        <Link
          to="/cart"
          onClick={() => setIsOpen(false)}
          className="hover:text-yellow-500 transition"
        >
          Cart
        </Link>

        <Link
          to="/login"
          onClick={() => setIsOpen(false)}
          className="hover:text-yellow-500 transition"
        >
          Login
        </Link>

      </div>

    </div>
  )
}