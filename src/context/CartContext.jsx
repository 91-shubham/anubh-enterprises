import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {

    const savedCart = localStorage.getItem('cartItems')

    return savedCart
      ? JSON.parse(savedCart)
      : []
  })

  // SAVE TO LOCAL STORAGE
  useEffect(() => {

    localStorage.setItem(
      'cartItems',
      JSON.stringify(cartItems)
    )

  }, [cartItems])

  // ADD TO CART
  const addToCart = (product) => {

    const existingProduct = cartItems.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {

      const updatedCart = cartItems.map((item) =>

        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )

      setCartItems(updatedCart)

    } else {

      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
          selected: true,
        },
      ])
    }
  }

  // REMOVE
  const removeFromCart = (id) => {

    setCartItems(
      cartItems.filter((item) => item.id !== id)
    )
  }

  // INCREASE
  const increaseQuantity = (id) => {

    setCartItems(

      cartItems.map((item) =>

        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    )
  }

  // DECREASE
  const decreaseQuantity = (id) => {

    setCartItems(

      cartItems.map((item) =>

        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    )
  }

  // CHECKBOX
  const toggleSelect = (id) => {

    setCartItems(

      cartItems.map((item) =>

        item.id === id
          ? {
              ...item,
              selected: !item.selected,
            }
          : item
      )
    )
  }

  return (

    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        toggleSelect,
      }}
    >

      {children}

    </CartContext.Provider>
  )
}

export function useCart() {

  return useContext(CartContext)
}