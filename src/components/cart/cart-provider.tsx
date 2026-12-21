"use client"

import { createContext, useContext, ReactNode, useState } from "react"
import type { Product } "@/types/product"

interface CartItem {
  product: Product
  quantity: number
}

interface CartContextType {
  cartItems: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  increaseQuantity: (productId: string) => void
  decreaseQuantity: (productId: string) => void
  total: number
  itemCount: number
  clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem("petworth-cart")
    return stored ? JSON.parse(stored) : []
  })

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
    localStorage.setItem("petworth-cart", JSON.stringify(cartItems))
  }

  const removeFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
    localStorage.setItem("petworth-cart", JSON.stringify(cartItems))
  }

  const increaseQuantity = (productId: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
    localStorage.setItem("petworth-cart", JSON.stringify(cartItems))
  }

  const decreaseQuantity = (productId: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? item.quantity <= 1
            ? prev.filter((i) => i.product.id !== productId)
            : { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
    localStorage.setItem("petworth-cart", JSON.stringify(cartItems))
  }

  const clearCart = () => {
    setCartItems([])
    localStorage.removeItem("petworth-cart")
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    total,
    itemCount,
    clearCart,
  }

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  )
}

export const useCart = (): CartContextType => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}