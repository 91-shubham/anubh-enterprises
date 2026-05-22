import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'
import { useWishlist } from '../context/WishlistContext'

export default function WishlistPage() {

  const { wishlistItems } = useWishlist()

  return (

    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-yellow-50">

      <Navbar />

      <section className="px-4 sm:px-8 py-10">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl sm:text-5xl font-bold text-black">
              Your Wishlist ❤️
            </h1>

            <p className="text-zinc-500 mt-3">
              Your favorite jewellery collection
            </p>

          </div>

          <p className="text-zinc-500 text-lg">
            {wishlistItems.length} Items
          </p>

        </div>

        {/* EMPTY */}
        {wishlistItems.length === 0 && (

          <div className="bg-white rounded-3xl p-10 mt-10 text-center shadow-sm">

            <div className="text-7xl">
              💔
            </div>

            <h2 className="text-3xl font-bold text-black mt-6">
              Wishlist is Empty
            </h2>

            <p className="text-zinc-500 mt-4">
              Save your favorite products here.
            </p>

          </div>
        )}

        {/* PRODUCTS */}
        {wishlistItems.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">

            {wishlistItems.map((product) => (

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

    </div>
  )
}