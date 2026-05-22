// src/App.jsx

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductCard from './components/ProductCard'
import products from './data/products'

import { useTheme } from './context/ThemeContext'

export default function App() {

  const { darkMode } = useTheme()

  return (

    <div
      className={`min-h-screen transition duration-500

      ${
        darkMode
          ? 'bg-[#0a0a0a] text-white'
          : 'bg-gradient-to-br from-zinc-100 via-white to-yellow-50 text-black'
      }`}
    >

      <Navbar />

      {/* HERO SECTION */}
      <section className="px-4 sm:px-8 py-10">

        <div className="relative overflow-hidden rounded-[40px] bg-black text-white min-h-[650px] flex items-center shadow-2xl">

          {/* BACKGROUND IMAGE */}
          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1600&auto=format&fit=crop"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

          {/* GLOW */}
          <div className="absolute top-[-100px] right-[-100px] w-[350px] h-[350px] bg-yellow-500/20 blur-[120px] rounded-full" />

          {/* CONTENT */}
          <div className="relative z-10 max-w-3xl px-6 sm:px-16 py-20">

            <p className="text-yellow-500 text-lg font-semibold tracking-[4px] uppercase">

              Luxury Jewellery Collection

            </p>

            <h1 className="text-5xl sm:text-7xl font-black leading-tight mt-6">

              Elevate Your
              <br />
              Fashion Style ✨

            </h1>

            <p className="text-zinc-300 text-lg sm:text-xl leading-9 mt-8 max-w-2xl">

              Discover premium handcrafted jewellery collections
              designed for elegance, luxury, and timeless beauty.
              Perfect for weddings, parties, gifting, and fashion lovers.

            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-5 mt-12">

              <button className="bg-yellow-500 text-black px-10 py-5 rounded-2xl font-bold hover:bg-yellow-400 transition duration-300 cursor-pointer hover:scale-105 active:scale-95 shadow-2xl">

                Shop Now

              </button>

              <button className="border border-white/30 backdrop-blur-md px-10 py-5 rounded-2xl font-bold hover:bg-white hover:text-black transition duration-300 cursor-pointer hover:scale-105 active:scale-95">

                Explore Collection

              </button>

            </div>

          </div>

        </div>

      </section>

      {/* TRENDING */}
      <section className="px-4 sm:px-8 py-10">

        <div className="flex items-center justify-between flex-wrap gap-5">

          <div>

            <p className="text-yellow-600 font-semibold uppercase tracking-[3px]">

              Trending Products

            </p>

            <h2
              className={`text-4xl sm:text-5xl font-black mt-4

              ${
                darkMode
                  ? 'text-white'
                  : 'text-black'
              }`}
            >

              Best Selling Jewellery 🔥

            </h2>

          </div>

          <button className="bg-black text-white px-8 py-4 rounded-2xl hover:bg-yellow-500 hover:text-black transition duration-300 font-semibold cursor-pointer">

            View All

          </button>

        </div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

          {products.map((product) => (

            <ProductCard
              key={product.id}
              id={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
            />

          ))}

        </div>

      </section>

      {/* PREMIUM BANNER */}
      <section className="px-4 sm:px-8 py-10">

        <div className="bg-black text-white rounded-[40px] p-8 sm:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden relative shadow-2xl">

          {/* GLOW */}
          <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-yellow-500/20 blur-[100px] rounded-full" />

          {/* LEFT */}
          <div className="relative z-10 max-w-2xl">

            <p className="text-yellow-500 font-semibold uppercase tracking-[4px]">

              Premium Experience

            </p>

            <h2 className="text-4xl sm:text-6xl font-black leading-tight mt-6">

              Crafted For
              <br />
              Luxury Lifestyle 💎

            </h2>

            <p className="text-zinc-400 text-lg leading-9 mt-8">

              Experience unmatched elegance with premium jewellery
              collections crafted for modern fashion lovers and
              luxury enthusiasts.

            </p>

          </div>

          {/* RIGHT */}
          <div className="relative z-10 grid grid-cols-2 gap-6">

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">

              <h3 className="text-5xl font-black text-yellow-500">
                10K+
              </h3>

              <p className="text-zinc-300 mt-3">
                Happy Customers
              </p>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">

              <h3 className="text-5xl font-black text-yellow-500">
                5★
              </h3>

              <p className="text-zinc-300 mt-3">
                Premium Ratings
              </p>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">

              <h3 className="text-5xl font-black text-yellow-500">
                24×7
              </h3>

              <p className="text-zinc-300 mt-3">
                Customer Support
              </p>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">

              <h3 className="text-5xl font-black text-yellow-500">
                100%
              </h3>

              <p className="text-zinc-300 mt-3">
                Secure Payment
              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  )
}