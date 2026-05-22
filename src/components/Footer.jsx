// src/components/Footer.jsx

import { Link } from 'react-router-dom'

export default function Footer() {

  return (

    <footer className="bg-black text-white mt-20 overflow-hidden">

      {/* TOP */}
      <div className="px-4 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* BRAND */}
        <div>

          <h1 className="text-4xl font-black text-yellow-500">
            ANUBH
          </h1>

          <p className="text-zinc-400 mt-2 tracking-[3px]">
            ENTERPRISES
          </p>

          <p className="text-zinc-500 leading-8 mt-8">

            Premium jewellery collections crafted
            for elegance, luxury, and timeless fashion.
            Discover modern styles for every occasion.

          </p>

        </div>

        {/* QUICK LINKS */}
        <div>

          <h2 className="text-2xl font-bold">
            Quick Links
          </h2>

          <div className="flex flex-col gap-4 mt-8 text-zinc-400">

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
              Wishlist
            </Link>

            <Link
              to="/cart"
              className="hover:text-yellow-500 transition"
            >
              Cart
            </Link>

          </div>

        </div>

        {/* SUPPORT */}
        <div>

          <h2 className="text-2xl font-bold">
            Support
          </h2>

          <div className="flex flex-col gap-4 mt-8 text-zinc-400">

            <p className="hover:text-yellow-500 transition cursor-pointer">
              Contact Us
            </p>

            <p className="hover:text-yellow-500 transition cursor-pointer">
              Shipping Policy
            </p>

            <p className="hover:text-yellow-500 transition cursor-pointer">
              Return Policy
            </p>

            <p className="hover:text-yellow-500 transition cursor-pointer">
              Privacy Policy
            </p>

          </div>

        </div>

        {/* CONTACT */}
        <div>

          <h2 className="text-2xl font-bold">
            Contact
          </h2>

          <div className="flex flex-col gap-5 mt-8 text-zinc-400">

            <p>
              📍 Mithapur, India
            </p>

            <p>
              📞 +91 9876543210
            </p>

            <p>
              ✉️ support@anubhenterprises.com
            </p>

          </div>

          {/* SOCIAL */}
          <div className="flex items-center gap-4 mt-10">

            <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black transition duration-300 text-xl">

              📘

            </button>

            <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black transition duration-300 text-xl">

              📸

            </button>

            <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black transition duration-300 text-xl">

              🐦

            </button>

            <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black transition duration-300 text-xl">

              ▶️

            </button>

          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-zinc-800 px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        <p className="text-zinc-500 text-center sm:text-left">

          © 2026 ANUBH ENTERPRISES.
          All Rights Reserved.

        </p>

        <p className="text-zinc-500">

          Designed with ❤️ for premium shopping

        </p>

      </div>

    </footer>
  )
}