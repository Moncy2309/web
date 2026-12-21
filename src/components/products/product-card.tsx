import { Product } "@/types/product"
import Image from "next/image"
import { WishlistContext } from "@/components/wishlist/wishlist-provider"
import { CartContext } from "@/components/cart/cart-provider"

interface ProductCardProps {
  product: Product
  showPrice?: boolean
  showWishlist?: boolean
  showAddToCart?: boolean
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showPrice = true,
  showWishlist = true,
  showAddToCart = true,
}) => {
  const { toggleWishlist } = React.useContext(WishlistContext)
  const { addToCart, cartItems } = React.useContext(CartContext)

  const handleAddToCart = () => {
    addToCart(product)
  }

  const handleToggleWishlist = () => {
    toggleWishlist(product.id)
  }

  return (
    <div
      className="group relative w-full max-w-sm background-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
    >
      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={400}
        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        priority
      />

      {product.compareAtPrice && (
        <div className="absolute top-2 left-2 text-xs text-charcoal line-through">
          ${product.compareAtPrice}
        </div>
      )}

      <span
        className={`absolute top-2 right-2 flex items-center gap-1 text-xs ${product.featured ? "bg-navy text-white" : "bg-mauve text-white"}`}>
        {product.featured ? "Featured" : "New"}
      </span>

      <div className="p-3">
        <h3 className="font-medium text-charcoal mb-1 line-clamp-2">{product.name}</h3>

        {showPrice && (
          <div className="flex items-baseline gap-1.5 mt-2">
            {product.price !== product.compareAtPrice && (
              <span className="text-navy font-bold text-lg">$ {product.price}</span>
            )}
            {product.compareAtPrice && (
              <span className="text-mauve text-opacity-60">$ {product.compareAtPrice}</span>
            )}
          </div>
        )}

        <div className="mt-3 flex gap-2">
          {showWishlist && (
            <button
              onClick={handleToggleWishlist}
              className="p-1.5 rounded hover:bg-mauve/10 transition-colors"
              aria-label="Add to wishlist"
            >
              <svg
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="transition-transform duration-200"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.15 1.15L12 21.23l7.78-7.78 1.15-1.15a5.5 5.5 0 0 0 0-7.78z" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </button>
          )}

          <button
            onClick={handleAddToCart}
            className="flex-1 py-1.5 rounded text-sm font-medium transition-colors"
            disabled={!product.available}
          >
            {product.available ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  )
}