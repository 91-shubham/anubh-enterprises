// src/pages/ShopPage.jsx

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

import { useState } from 'react'

import { useTheme } from '../context/ThemeContext'

export default function ShopPage() {

  const { darkMode } = useTheme()

  const [selectedCategory, setSelectedCategory] = useState('All')

  const [search, setSearch] = useState('')

  const categories = [
    'All',
    'Earrings',
    'Rings',
    'Bracelets',
    'Necklaces',
  ]

  // CATEGORY FILTER
  const categoryFilteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        )

  // SEARCH FILTER
  const filteredProducts =
    categoryFilteredProducts.filter((product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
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
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          <div>

            <h1
              className={`text-3xl sm:text-5xl font-black

              ${
                darkMode
                  ? 'text-white'
                  : 'text-black'
              }`}
            >

              Shop Collection

            </h1>

            <p
              className={`mt-3

              ${
                darkMode
                  ? 'text-zinc-400'
                  : 'text-zinc-500'
              }`}
            >

              Explore premium jewellery collection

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

            {filteredProducts.length} Products

          </p>

        </div>

        {/* SEARCH */}
        <div className="mt-10">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full rounded-2xl px-6 py-4 outline-none transition duration-300 border

            ${
              darkMode
                ? 'bg-[#111] border-zinc-800 text-white placeholder:text-zinc-500 focus:border-yellow-500'
                : 'bg-white border-zinc-200 text-black placeholder:text-zinc-500 focus:border-yellow-500'
            }`}
          />

        </div>

        {/* CATEGORY FILTER */}
        <div className="flex gap-4 overflow-x-auto mt-8 pb-2">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-2xl font-semibold transition whitespace-nowrap cursor-pointer

              ${
                selectedCategory === category
                  ? 'bg-yellow-500 text-black shadow-lg'
                  : darkMode
                  ? 'bg-[#111] text-white hover:bg-zinc-900 border border-zinc-800'
                  : 'bg-white text-black hover:bg-zinc-100'
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* NO PRODUCT */}
        {filteredProducts.length === 0 && (

          <div
            className={`rounded-3xl p-10 mt-10 text-center shadow-sm

            ${
              darkMode
                ? 'bg-[#111]'
                : 'bg-white'
            }`}
          >

            <div className="text-6xl">
              😢
            </div>

            <h2
              className={`text-3xl font-bold mt-6

              ${
                darkMode
                  ? 'text-white'
                  : 'text-black'
              }`}
            >

              No Products Found

            </h2>

            <p
              className={`mt-4

              ${
                darkMode
                  ? 'text-zinc-400'
                  : 'text-zinc-500'
              }`}
            >

              Try searching another product.

            </p>

          </div>
        )}

        {/* PRODUCTS */}
        {filteredProducts.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">

            {filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
              />

            ))}

          </div>
        )}

      </section>

      <Footer />

    </div>
  )
}