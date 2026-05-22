// src/components/ProductCard.jsx

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

import toast from 'react-hot-toast'

export default function ProductCard({
  id,
  image,
  name,
  price,
}) {

  const { addToCart } = useCart()

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist()

  const handleAdd = () => {

    addToCart({
      id,
      image,
      name,
      price,
    })

    toast.success('Successfully added to cart')
  }

  const inWishlist = isInWishlist(id)

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 40,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.5,
      }}

      whileHover={{
        y: -10,
      }}

      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition duration-500 group relative border border-transparent hover:border-yellow-200"
    >

      {/* HEART */}
      <button
        onClick={() =>
          toggleWishlist({
            id,
            image,
            name,
            price,
          })
        }
        className={`absolute top-4 right-4 z-10 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-md transition duration-300 cursor-pointer backdrop-blur-md

        ${
          inWishlist
            ? 'bg-red-500 text-white scale-110'
            : 'bg-white/90 text-black hover:bg-red-500 hover:text-white'
        }`}
      >

        ❤️

      </button>

      {/* IMAGE */}
      <Link
        to={`/product/${id}`}
        className="overflow-hidden block"
      >

        <div className="overflow-hidden">

          <motion.img
            whileHover={{
              scale: 1.12,
            }}

            transition={{
              duration: 0.5,
            }}

            src={image}
            alt={name}
            className="w-full h-80 object-cover"
          />

        </div>

      </Link>

      {/* DETAILS */}
      <div className="p-6">

        <div className="flex text-yellow-500 text-sm">
          ⭐⭐⭐⭐⭐
        </div>

        <h3 className="text-2xl font-bold text-black mt-4">
          {name}
        </h3>

        <p className="text-yellow-600 text-3xl font-black mt-3">
          {price}
        </p>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-6">

          <motion.button

            whileTap={{
              scale: 0.95,
            }}

            onClick={handleAdd}
            className="flex-1 border border-zinc-300 py-3 rounded-2xl font-semibold text-black bg-white hover:bg-black hover:text-white hover:border-black transition duration-300 cursor-pointer"
          >
            Cart
          </motion.button>

          <Link
            to={`/product/${id}`}
            className="flex-1"
          >

            <motion.div

              whileTap={{
                scale: 0.95,
              }}

              className="bg-yellow-500 py-3 rounded-2xl font-semibold hover:bg-yellow-400 transition duration-300 text-center cursor-pointer text-black shadow-md hover:shadow-xl"
            >

              Buy

            </motion.div>

          </Link>

        </div>

      </div>

    </motion.div>
  )
}