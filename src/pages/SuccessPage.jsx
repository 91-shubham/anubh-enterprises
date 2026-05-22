import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

export default function SuccessPage() {

  return (

    <div className="bg-[#f5f5f5] min-h-screen">

      <Navbar />

      <section className="flex items-center justify-center px-4 py-20">

        <div className="bg-white w-full max-w-2xl rounded-3xl p-10 sm:p-16 shadow-sm text-center">

          {/* ICON */}
          <div className="w-28 h-28 rounded-full bg-green-100 mx-auto flex items-center justify-center text-5xl">

            ✅

          </div>

          <p className="text-green-600 font-semibold mt-8">
            ORDER SUCCESSFUL
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold text-black mt-5 leading-tight">

            Your Order
            <br />
            Has Been Placed

          </h1>

          <p className="text-zinc-500 mt-6 text-lg leading-8">

            Thank you for shopping with ANUBH ENTERPRISES.
            Your premium jewellery order has been confirmed
            and will be delivered soon.

          </p>

          {/* DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">

            <div className="bg-[#f5f5f5] rounded-2xl p-5">

              <h3 className="font-bold text-black">
                Payment
              </h3>

              <p className="text-zinc-500 mt-2 text-sm">
                Successful
              </p>

            </div>

            <div className="bg-[#f5f5f5] rounded-2xl p-5">

              <h3 className="font-bold text-black">
                Delivery
              </h3>

              <p className="text-zinc-500 mt-2 text-sm">
                3-5 Working Days
              </p>

            </div>

            <div className="bg-[#f5f5f5] rounded-2xl p-5">

              <h3 className="font-bold text-black">
                Support
              </h3>

              <p className="text-zinc-500 mt-2 text-sm">
                24×7 Available
              </p>

            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-5 mt-12">

            <Link
              to="/"
              className="flex-1 border border-zinc-300 py-4 rounded-2xl font-semibold text-black bg-white hover:bg-black hover:text-white hover:border-black transition duration-300 cursor-pointer hover:scale-105 active:scale-95"
            >
              Continue Shopping
            </Link>

            <Link
              to="/shop"
              className="flex-1 bg-yellow-500 py-4 rounded-2xl font-semibold hover:bg-yellow-400 transition duration-300 cursor-pointer hover:scale-105 active:scale-95 text-black shadow-md hover:shadow-xl"
            >
              Explore Products
            </Link>

          </div>

        </div>

      </section>

    </div>
  )
}