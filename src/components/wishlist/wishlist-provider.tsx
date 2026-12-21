"use client"

import { createContext, useContext, ReactNode, useState } from "react"
import type { Product } "@/types/product"

interface WishlistContextType {
  wishlist: string[]
  toggleWishlist: (productId: string) => void
  wishlistCount: number
}

const WishlistContext = createContext<WishlistContextType | null>(null)

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = localStorage.getItem("petworth-wishlist")
    return stored ? JSON.parse(stored) : []
  })

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId)
      }
      return [...prev, productId]
    })
    localStorage.setItem("petworth-wishlist", JSON.stringify(wishlist))
  }

  const value = {
    wishlist,
    toggleWishlist,
    wishlistCount: wishlist.length,
  }

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  )
}

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}