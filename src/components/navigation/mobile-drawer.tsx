"use client"

import { useEffect, useState } from "react"
import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

export const MobileDrawer: React.FC = {
  name: "MobileDrawer",
} = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { toggleWishlist, wishlistCount } = useWishlist()
  const router = useRouter()

  const handleClose = () => setIsOpen(false)

  // Close drawer on link click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.target instanceof Node && e.target.closest(".mobile-drawer")) return
      if (!e.target.closest(".mobile-nav-link")) {
        setIsOpen(false)
      }
    }
    document.addEventListener("click", handleClose)
    return () => document.removeEventListener("click", handleClose)
  }, [setIsOpen])

  const collections = [
    { key: "home", label: "Home", href: "/" },
    { key: "shop", label: "Shop", href: "/shop" },
    { key: "dogs", label: "Dogs", href: "/dogs" },
    { key: "cats", label: "Cats", href: "/cats" },
    { key: "about", label: "About", href: "/about" },
  ]

  return (
    <div className="fixed inset-0 z-40 hidden">
      <button
        onClick={handleClose}
        aria-label="Close navigation"
        className="absolute top-6 right-6 p-2 rounded-full bg-charcoal/10 hover:bg-charcoal/20 transition-colors"
      >
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <nav className={`mobile-drawer md:hidden fixed inset-0 left-0 z-50 bg-white/95 backdrop-blur-sm transform translate-x-full md:translate-x-0 transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-6 border-b border-charcoal/10">
          <a href="/" className="flex items-center gap-2 text-navy text-xl font-serif tracking-tight">
            <img src="/images/logo.svg" alt="PETWORTH" width={28} height={28} />
            PETWORTH
          </a>
          <button
            onClick={handleClose}
            aria-label="Close navigation"
            className="absolute right-4 top-4 p-2 rounded bg-white hover:bg-charcoal/5 transition-colors"
          >
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <ul className="space-y-4 p-6">
          {collections.map((collection) => (
            <li key={collection.key}>
              <a
                href={collection.href}
                className="mobile-nav-link block py-2 px-0 rounded text-lg text-charcoal hover:text-navy transition-colors"
              >
                {collection.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="p-6 border-t border-charcoal/10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleWishlist("wishlist-toggle")}
              className="flex-1 py-2 rounded hover:bg-navy/5 transition-colors text-sm text-navy"
            >
              Wishlist
              <span className="ml-2 text-navy font-bold" id="wishlist-count">
                {wishlistCount > 0 ? wishlistCount : "0"}
              </span>
            </button>

            <button
              onClick={() => router.push("/cart")}
              className="flex-1 py-2 rounded hover:bg-navy/5 transition-colors text-sm text-navy"
            >
              Cart
              <span className="ml-2 text-navy font-bold" id="cart-count">
                {wishlistCount > 0 ? wishlistCount : "0"}
              </span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}