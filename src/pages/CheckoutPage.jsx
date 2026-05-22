// src/pages/CheckoutPage.jsx

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'

import { useNavigate } from 'react-router-dom'

export default function CheckoutPage() {

  const { cartItems } = useCart()

  const { darkMode } = useTheme()

  const navigate = useNavigate()

  const total = cartItems.reduce((acc, item) => {

    if (!item.selected) return acc

    return (
      acc +
      Number(
        item.price.replace('₹', '').replace(',', '')
      ) * item.quantity
    )

  }, 0)

  const selectedItems = cartItems.filter(
    (item) => item.selected
  )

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
        <div className="flex items-center justify-between flex-wrap gap-4">

          <div>

            <h1
              className={`text-4xl sm:text-6xl font-black

              ${
                darkMode
                  ? 'text-white'
                  : 'text-black'
              }`}
            >

              Checkout

            </h1>

            <p
              className={`mt-4 text-lg

              ${
                darkMode
                  ? 'text-zinc-400'
                  : 'text-zinc-500'
              }`}
            >

              Complete your premium order

            </p>

          </div>

          <p
            className={`text-lg

            ${
              darkMode
                ? 'text-zinc-400'
                : 'text-zinc-500'
            }`}
          >

            {selectedItems.length} Selected Items

          </p>

        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">

          {/* LEFT */}
          <div
            className={`lg:col-span-2 rounded-[40px] p-6 sm:p-10 transition duration-500

            ${
              darkMode
                ? 'bg-[#111] border border-zinc-800'
                : 'bg-white shadow-sm'
            }`}
          >

            {/* DELIVERY */}
            <div>

              <h2
                className={`text-3xl font-black

                ${
                  darkMode
                    ? 'text-white'
                    : 'text-black'
                }`}
              >

                Delivery Details

              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">

                <input
                  type="text"
                  placeholder="First Name"
                  className={`rounded-2xl px-5 py-4 outline-none border transition duration-300

                  ${
                    darkMode
                      ? 'bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-500 focus:border-yellow-500'
                      : 'bg-white border-zinc-200 text-black placeholder:text-zinc-500 focus:border-yellow-500'
                  }`}
                />

                <input
                  type="text"
                  placeholder="Last Name"
                  className={`rounded-2xl px-5 py-4 outline-none border transition duration-300

                  ${
                    darkMode
                      ? 'bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-500 focus:border-yellow-500'
                      : 'bg-white border-zinc-200 text-black placeholder:text-zinc-500 focus:border-yellow-500'
                  }`}
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className={`sm:col-span-2 rounded-2xl px-5 py-4 outline-none border transition duration-300

                  ${
                    darkMode
                      ? 'bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-500 focus:border-yellow-500'
                      : 'bg-white border-zinc-200 text-black placeholder:text-zinc-500 focus:border-yellow-500'
                  }`}
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className={`sm:col-span-2 rounded-2xl px-5 py-4 outline-none border transition duration-300

                  ${
                    darkMode
                      ? 'bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-500 focus:border-yellow-500'
                      : 'bg-white border-zinc-200 text-black placeholder:text-zinc-500 focus:border-yellow-500'
                  }`}
                />

                <textarea
                  rows="5"
                  placeholder="Full Address"
                  className={`sm:col-span-2 rounded-2xl px-5 py-4 outline-none border transition duration-300

                  ${
                    darkMode
                      ? 'bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-500 focus:border-yellow-500'
                      : 'bg-white border-zinc-200 text-black placeholder:text-zinc-500 focus:border-yellow-500'
                  }`}
                />

              </div>

            </div>

            {/* PAYMENT */}
            <div className="mt-14">

              <h2
                className={`text-3xl font-black

                ${
                  darkMode
                    ? 'text-white'
                    : 'text-black'
                }`}
              >

                Payment Method

              </h2>

              <div className="flex flex-col gap-5 mt-8">

                <label
                  className={`rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition duration-300

                  ${
                    darkMode
                      ? 'bg-[#1a1a1a] border border-zinc-800'
                      : 'bg-[#f5f5f5]'
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    defaultChecked
                    className="accent-yellow-500"
                  />

                  <span
                    className={`font-semibold

                    ${
                      darkMode
                        ? 'text-white'
                        : 'text-black'
                    }`}
                  >

                    Cash On Delivery

                  </span>

                </label>

                <label
                  className={`rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition duration-300

                  ${
                    darkMode
                      ? 'bg-[#1a1a1a] border border-zinc-800'
                      : 'bg-[#f5f5f5]'
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    className="accent-yellow-500"
                  />

                  <span
                    className={`font-semibold

                    ${
                      darkMode
                        ? 'text-white'
                        : 'text-black'
                    }`}
                  >

                    UPI / Card Payment

                  </span>

                </label>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div
            className={`rounded-[40px] p-8 h-fit sticky top-5 transition duration-500

            ${
              darkMode
                ? 'bg-[#111] border border-zinc-800'
                : 'bg-white shadow-sm'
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

            {/* ITEMS */}
            <div className="flex flex-col gap-5 mt-8">

              {selectedItems.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-4"
                >

                  <img
                    src={item.image}
                    alt=""
                    className="w-16 h-16 rounded-2xl object-cover"
                  />

                  <div className="flex-1">

                    <h3
                      className={`font-bold

                      ${
                        darkMode
                          ? 'text-white'
                          : 'text-black'
                      }`}
                    >

                      {item.name}

                    </h3>

                    <p
                      className={`text-sm mt-1

                      ${
                        darkMode
                          ? 'text-zinc-400'
                          : 'text-zinc-500'
                      }`}
                    >

                      {item.price} × {item.quantity}

                    </p>

                  </div>

                </div>
              ))}

            </div>

            {/* TOTAL */}
            <div
              className={`border-t mt-8 pt-6

              ${
                darkMode
                  ? 'border-zinc-800'
                  : 'border-zinc-200'
              }`}
            >

              <div className="flex items-center justify-between">

                <p
                  className={`text-lg

                  ${
                    darkMode
                      ? 'text-zinc-400'
                      : 'text-zinc-600'
                  }`}
                >

                  Total

                </p>

                <p className="text-4xl font-black text-yellow-500">

                  ₹{total}

                </p>

              </div>

            </div>

            {/* BUTTON */}
            <button
              onClick={() => navigate('/success')}
              className="w-full mt-10 bg-yellow-500 py-5 rounded-2xl font-bold hover:bg-yellow-400 transition duration-300 cursor-pointer hover:scale-105 active:scale-95 text-black shadow-xl"
            >

              Place Order 🚀

            </button>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  )
}