// src/pages/CartPage.jsx

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'

import { useNavigate } from 'react-router-dom'

export default function CartPage() {

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    toggleSelect,
  } = useCart()

  const { darkMode } = useTheme()

  const navigate = useNavigate()

  const total = cartItems.reduce((acc, item) => {

    if (!item.selected) return acc

    const price = Number(
      item.price.replace('₹', '').replace(',', '')
    )

    return acc + price * item.quantity

  }, 0)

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

        {/* HEADER */}
        <div className="flex items-center justify-between">

          <h1
            className={`text-3xl sm:text-5xl font-black

            ${
              darkMode
                ? 'text-white'
                : 'text-black'
            }`}
          >

            Your Cart

          </h1>

          <p
            className={`text-lg

            ${
              darkMode
                ? 'text-zinc-400'
                : 'text-zinc-500'
            }`}
          >

            {cartItems.length} Items

          </p>

        </div>

        {/* EMPTY */}
        {cartItems.length === 0 && (

          <div
            className={`rounded-3xl p-10 mt-10 text-center shadow-sm

            ${
              darkMode
                ? 'bg-[#111]'
                : 'bg-white'
            }`}
          >

            <h2
              className={`text-3xl font-bold

              ${
                darkMode
                  ? 'text-white'
                  : 'text-black'
              }`}
            >

              Cart is Empty

            </h2>

            <p
              className={`mt-4

              ${
                darkMode
                  ? 'text-zinc-400'
                  : 'text-zinc-500'
              }`}
            >

              Add products to continue shopping.

            </p>

          </div>
        )}

        {/* ITEMS */}
        {cartItems.length > 0 && (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

            {/* PRODUCTS */}
            <div className="lg:col-span-2 flex flex-col gap-6">

              {cartItems.map((item, index) => (

                <div
                  key={index}
                  className={`rounded-3xl p-5 flex items-start gap-5 transition duration-300 hover:shadow-2xl

                  ${
                    darkMode
                      ? 'bg-[#111] border border-zinc-800'
                      : 'bg-white'
                  }`}
                >

                  {/* CHECKBOX */}
                  <div className="pt-10">

                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() => toggleSelect(item.id)}
                      className="w-6 h-6 accent-yellow-500 cursor-pointer"
                    />

                  </div>

                  {/* IMAGE */}
                  <img
                    src={item.image}
                    alt=""
                    className="w-full sm:w-40 h-40 object-cover rounded-2xl"
                  />

                  {/* DETAILS */}
                  <div className="flex-1">

                    <h2
                      className={`text-2xl font-bold

                      ${
                        darkMode
                          ? 'text-white'
                          : 'text-black'
                      }`}
                    >

                      {item.name}

                    </h2>

                    <p className="text-yellow-500 text-3xl font-black mt-4">

                      {item.price}

                    </p>

                    {/* QUANTITY */}
                    <div className="flex items-center gap-4 mt-6">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-10 h-10 rounded-xl bg-black text-white hover:bg-yellow-500 hover:text-black transition duration-300 text-xl font-bold cursor-pointer shadow-md hover:scale-110 active:scale-95"
                      >
                        -
                      </button>

                      <p
                        className={`text-xl font-bold

                        ${
                          darkMode
                            ? 'text-white'
                            : 'text-black'
                        }`}
                      >

                        {item.quantity}

                      </p>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="w-10 h-10 rounded-xl bg-black text-white hover:bg-yellow-500 hover:text-black transition duration-300 text-xl font-bold cursor-pointer shadow-md hover:scale-110 active:scale-95"
                      >
                        +
                      </button>

                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-6 border border-red-500 text-red-500 px-5 py-2 rounded-xl hover:bg-red-500 hover:text-white transition duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* SUMMARY */}
            <div
              className={`rounded-3xl p-8 shadow-sm h-fit sticky top-5

              ${
                darkMode
                  ? 'bg-[#111] border border-zinc-800'
                  : 'bg-white'
              }`}
            >

              <h2
                className={`text-3xl font-black

                ${
                  darkMode
                    ? 'text-white'
                    : 'text-black'
                }`}
              >

                Order Summary

              </h2>

              <div className="flex items-center justify-between mt-8 text-lg">

                <p
                  className={`

                  ${
                    darkMode
                      ? 'text-zinc-400'
                      : 'text-zinc-600'
                  }`}
                >

                  Selected Items

                </p>

                <p
                  className={`font-bold

                  ${
                    darkMode
                      ? 'text-white'
                      : 'text-black'
                  }`}
                >

                  {
                    cartItems.filter(
                      (item) => item.selected
                    ).length
                  }

                </p>

              </div>

              <div className="flex items-center justify-between mt-5 text-lg">

                <p
                  className={`

                  ${
                    darkMode
                      ? 'text-zinc-400'
                      : 'text-zinc-600'
                  }`}
                >

                  Total

                </p>

                <p className="font-black text-yellow-500 text-3xl">

                  ₹{total}

                </p>

              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full mt-10 bg-yellow-500 py-4 rounded-2xl font-semibold hover:bg-yellow-400 transition duration-300 cursor-pointer hover:scale-105 active:scale-95 text-black shadow-md hover:shadow-xl"
              >
                Proceed To Checkout
              </button>

            </div>

          </div>
        )}

      </section>

      <Footer />

    </div>
  )
}