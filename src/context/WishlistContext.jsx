import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {

  const [wishlistItems, setWishlistItems] = useState(() => {

    const savedWishlist =
      localStorage.getItem('wishlistItems')

    return savedWishlist
      ? JSON.parse(savedWishlist)
      : []
  })

  // SAVE TO LOCAL STORAGE
  useEffect(() => {

    localStorage.setItem(
      'wishlistItems',
      JSON.stringify(wishlistItems)
    )

  }, [wishlistItems])

  // ADD / REMOVE
  const toggleWishlist = (product) => {

    const exists = wishlistItems.find(
      (item) => item.id === product.id
    )

    if (exists) {

      setWishlistItems(

        wishlistItems.filter(
          (item) => item.id !== product.id
        )
      )

    } else {

      setWishlistItems([
        ...wishlistItems,
        product,
      ])
    }
  }

  // CHECK
  const isInWishlist = (id) => {

    return wishlistItems.some(
      (item) => item.id === id
    )
  }

  return (

    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
        isInWishlist,
      }}
    >

      {children}

    </WishlistContext.Provider>
  )
}

export function useWishlist() {

  return useContext(WishlistContext)
}