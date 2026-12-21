"use client"

import { useEffect } from "react"
import { cn } from "@/lib/utils"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useCart } from "@/components/cart/cart-provider"

export const Navigation: React.FC = () => {
  const { toggleWishlist, wishlistCount } = useWishlist()
  const { itemCount } = useCart()

  useEffect(() => {
    document.body.style.scrollBehavior = "smooth"
    return () => {
      document.body.style.scrollBehavior = ""
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-white/95 backdrop-blur-sm">
      <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <a href="/" className="group">
            <img
              src="/images/logo.svg"
              alt="PETWORTH"
              width={32}
              height={32}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-navy text-xl font-serif tracking-tight">PETWORTH</span>
          </a>
        </div>

        {/* Centre: Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            <li>
              <a
                href="/"
                className={`relative text-charcoal transition-colors ${window.location.pathname === "/" ? "text-navy" : ""} after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-nafter after:transition-after`}
                >Home
              </a>
            </li>
            <li>
              <a
                href="/shop"
                className={`relative text-charcoal transition-colors ${window.location.pathname === "/shop" ? "text-navy" : ""} after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-navy after:transition-after`}
                >Shop
              </a>
            </li>
            <li>
              <a
                href="/dogs"
                className={`relative text-charcoal transition-colors ${window.location.pathname === "/dogs" ? "text-navy" : ""} after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-navy after:transition-after`}
                >Dogs
              </a>
            </li>
            <li>
              <a
                href="/cats"
                className={`relative text-charcoal transition-colors ${window.location.pathname === "/cats" ? "text-navy" : ""} after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-navy after:transition-after`}
                >Cats
              </a>
            </li>
            <li>
              <a
                href="/about"
                className={`relative text-charcoal transition-colors ${window.location.pathname === "/about" ? "text-navy" : ""} after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-navy after:transition-after`}
                >About
              </a>
            </li>
          </ul>
        </nav>

        {/* Right: Icons */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Search"
            className="relative p-2 rounded hover:bg-charcoal/5 transition-colors"
          >
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>

          <button
            aria-label="Wishlist"
            onClick={() => window.location.href = "/wishlist"}
            className="relative p-2 rounded hover:bg-charcoal/5 transition-colors flex items-center gap-1"
          >
            <svg
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.15 1.15L12 21.23l7.78-7.78 1.15-1.15a5.5 5.5 0 0 0 0-7.78z" />
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="2" x2="22" y2="22" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-navy text-xs text-white flex items-center justify-center">
              {wishlistCount > 0 ? wishlistCount : ""}
            </span>
          </button>

          <button
            aria-label="Cart"
            onClick={() => window.location.href = "/cart"}
            className="relative p-2 rounded hover:bg-charcoal/5 transition-colors flex items-center gap-1"
          >
            <svg
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="5" x2="21" y2="12" />
              <line x1="16" y1="12" x2="21" y2="5" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-navy text-xs text-white flex items-center justify-center">
              {itemCount > 0 ? itemCount : ""}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}