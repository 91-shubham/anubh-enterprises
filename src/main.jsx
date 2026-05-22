// src/main.jsx

import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import { Toaster } from 'react-hot-toast'

import './index.css'

import App from './App'

import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import LoginPage from './pages/LoginPage'
import CheckoutPage from './pages/CheckoutPage'
import SuccessPage from './pages/SuccessPage'
import WishlistPage from './pages/WishlistPage'

import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import { WishlistProvider } from './context/WishlistContext'
import { ThemeProvider } from './context/ThemeContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <ThemeProvider>

      <AuthProvider>

        <WishlistProvider>

          <CartProvider>

            <BrowserRouter>

              {/* TOAST */}
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: '#111',
                    color: '#fff',
                    borderRadius: '16px',
                    padding: '16px',
                    fontWeight: '600',
                  },
                }}
              />

              <Routes>

                <Route
                  path="/"
                  element={<App />}
                />

                <Route
                  path="/shop"
                  element={<ShopPage />}
                />

                <Route
                  path="/product/:id"
                  element={<ProductPage />}
                />

                <Route
                  path="/cart"
                  element={<CartPage />}
                />

                <Route
                  path="/wishlist"
                  element={<WishlistPage />}
                />

                <Route
                  path="/checkout"
                  element={<CheckoutPage />}
                />

                <Route
                  path="/success"
                  element={<SuccessPage />}
                />

                <Route
                  path="/login"
                  element={<LoginPage />}
                />

              </Routes>

            </BrowserRouter>

          </CartProvider>

        </WishlistProvider>

      </AuthProvider>

    </ThemeProvider>

  </React.StrictMode>,
)