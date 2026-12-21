"use client"

import { useWishlist } from "@/components/wishlist/wishlist-provider"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface ShopDropdownProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export const ShopDropdown: React.FC<ShopDropdownProps> = ({
  isOpen,
  setIsOpen,
}) => {
  const { toggleWishlist, wishlistCount } = useWishlist()
  const router = useRouter()

  const collections = [
    { key: "shop-all", label: "Shop All", href: "/" },
    { key: "dogs", label: "Dogs", href: "/dogs" },
    { key: "cats", label: "Cats", href: "/cats" },
    { key: "hydrate", label: "Hydrate", href: "/collections/hydrate" },
    { key: "nourish", label: "Nourish", href: "/collections/nourish" },
    { key: "play", label: "Play", href: "/collections/play" },
    { key: "travel", label: "Travel", href: "/collections/travel" },
    { key: "comfort", label: "Comfort", href: "/collections/comfort" },
  ]

  return (
    <div
      className="relative group"
      onClick={() => setIsOpen(!isOpen)}
      role="button"
      aria-haspopup="true"
      aria-expanded={isOpen}
    >
      <svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="shrink-0 transition-transform duration-300 group-open:rotate-180"
      >
        <path d="M6 9l6 6 6-6" />
        <path d="M6 15l6-6 6 6" />
      </svg>

      <ul
        aria-label="Shop dropdown menu"
        className={`absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-50 opacity-0 invisible group-open:opacity-100 group-open:visible-after-legacy transition-all duration-300 ease-out z-50`}
      >
        {collections.map((collection) => (
          <li
            key={collection.key}
            className="px-3 py-2 rounded hover:bg-navy/5 transition-colors cursor-pointer text-sm text-charcoal"
          >
            <a
              href={collection.href}
              onClick={() => setIsOpen(false)}
              className="block hover:text-navy"
            >
              {collection.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}