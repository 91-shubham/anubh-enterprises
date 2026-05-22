// src/pages/ProductPage.jsx

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'

import products from '../data/products'

import { useParams } from 'react-router-dom'

import toast from 'react-hot-toast'

export default function ProductPage() {

  const { id } = useParams()

  const { addToCart } = useCart()

  const { darkMode } = useTheme()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  if (!product) {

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

        <div className="flex items-center justify-center py-32">

          <h1
            className={`text-4xl font-black

            ${
              darkMode
                ? 'text-white'
                : 'text-black'
            }`}
          >

            Product Not Found

          </h1>

        </div>

        <Footer />

      </div>
    )
  }

  const handleAdd = () => {

    addToCart(product)

    toast.success('Successfully added to cart')
  }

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

      <section className="px-4 sm:px-8 py-10">

        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 rounded-[40px] p-6 sm:p-10 shadow-sm transition duration-500

          ${
            darkMode
              ? 'bg-[#111] border border-zinc-800'
              : 'bg-white'
          }`}
        >

          {/* IMAGE */}
          <div className="overflow-hidden rounded-3xl">

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-cover rounded-3xl hover:scale-110 transition duration-700"
            />

          </div>

          {/* DETAILS */}
          <div className="flex flex-col justify-center">

            <p className="text-yellow-500 font-semibold tracking-[3px] uppercase">

              {product.category}

            </p>

            <h1
              className={`text-4xl sm:text-6xl font-black mt-5 leading-tight

              ${
                darkMode
                  ? 'text-white'
                  : 'text-black'
              }`}
            >

              {product.name}

            </h1>

            <div className="flex text-yellow-500 text-2xl mt-6">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="text-5xl font-black text-yellow-500 mt-8">

              {product.price}

            </p>

            <p
              className={`leading-9 mt-8 text-lg

              ${
                darkMode
                  ? 'text-zinc-400'
                  : 'text-zinc-600'
              }`}
            >

              Premium luxury jewellery crafted with modern elegance
              and timeless design. Perfect for weddings, parties,
              gifting, and premium fashion collections.

            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-5 mt-10">

              <button
                onClick={handleAdd}
                className={`flex-1 py-4 rounded-2xl font-semibold transition duration-300 cursor-pointer hover:scale-105 active:scale-95 border

                ${
                  darkMode
                    ? 'bg-[#1a1a1a] border-zinc-700 text-white hover:bg-white hover:text-black'
                    : 'bg-white border-zinc-300 text-black hover:bg-black hover:text-white'
                }`}
              >

                Add To Cart

              </button>

              <button className="flex-1 bg-yellow-500 py-4 rounded-2xl font-semibold hover:bg-yellow-400 transition duration-300 cursor-pointer hover:scale-105 active:scale-95 text-black shadow-md hover:shadow-xl">

                Buy Now

              </button>

            </div>

            {/* FEATURES */}
            <div className="grid grid-cols-2 gap-5 mt-12">

              <div
                className={`rounded-2xl p-5 transition duration-300

                ${
                  darkMode
                    ? 'bg-[#1a1a1a] border border-zinc-800'
                    : 'bg-[#f5f5f5]'
                }`}
              >

                <h3
                  className={`font-bold

                  ${
                    darkMode
                      ? 'text-white'
                      : 'text-black'
                  }`}
                >

                  Free Delivery

                </h3>

                <p
                  className={`mt-2 text-sm

                  ${
                    darkMode
                      ? 'text-zinc-400'
                      : 'text-zinc-500'
                  }`}
                >

                  On orders above ₹999

                </p>

              </div>

              <div
                className={`rounded-2xl p-5 transition duration-300

                ${
                  darkMode
                    ? 'bg-[#1a1a1a] border border-zinc-800'
                    : 'bg-[#f5f5f5]'
                }`}
              >

                <h3
                  className={`font-bold

                  ${
                    darkMode
                      ? 'text-white'
                      : 'text-black'
                  }`}
                >

                  Secure Payment

                </h3>

                <p
                  className={`mt-2 text-sm

                  ${
                    darkMode
                      ? 'text-zinc-400'
                      : 'text-zinc-500'
                  }`}
                >

                  100% safe checkout

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  )
}