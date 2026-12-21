import { products } from "@/data/products"
import { ProductCard } from "@/components/products/product-card"

export default function CollectionPage({
  collection,
}: {
  collection: string
}) {
  // Filter products by collection
  const collectionProducts = products.filter(
    (p: { category: string; available: boolean }) => p.category === collection && p.available
  )

  return (
    <main className="py-20 bg-white">
      {/* Collection Banner */}
      <section className="border-b border-charcoal/10">
        <div className="max-w-[1600px] mx-auto px-6 py-6 flex items-center">
          <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center mr-4">
            <svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="white"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.15 1.15L12 21.23l7.78-7.78 1.15-1.15a5.5 5.5 0 0 0 0-7.78z" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-serif font-bold text-navy">
              {collection === "hydrate"
                ? "Hydrate"
                : collection === "nourish"
                  ? "Nourish"
                  : collection === "play"
                    ? "Play"
                    : collection === "travel"
                      ? "Travel"
                      : "Comfort"}
            </h1>
            <p className="text-charcoal/60 mt-1 text-sm">
              {collection === "hydrate"
                ? "Everyday hydration essentials."
                : collection === "nourish"
                  ? "Thoughtful feeding accessories."
                  : collection === "play"
                    ? "Made for curious paws and playful moments."
                    : collection === "travel"
                      ? "Essentials for adventures together."
                      : "Comfort for their favourite moments."}
            </p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 bg-ivory">
        <div className="max-w-[1600px] mx-auto px-6">
          {collectionProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {collectionProducts.map((product) => {
                // @ts-ignore
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showPrice
                    showWishlist
                    showAddToCart
                  />
                )
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-charcoal/60 text-sm mb-4">
                No products found in this collection.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Sidebar Filters */}
      <section className="py-12 border-t border-charcoal/10 bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-navy font-medium mb-6 text-sm uppercase tracking-wider">
              Filter
            </h3>
            <div className="space-y-4">
              {/* Sorting */}
              <div>
                <label className="block text-sm text-charcoal mb-2">
                  Sort by
                </label>
                <select className="w-full rounded border border-charcoal/10 px-4 py-2 bg-white text-sm focus:outline-none focus:border-navy transition-colors">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-sm text-charcoal mb-2">
                  Shop by Pet Type
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={`px-3 py-1.5 rounded text-sm font-medium transition-colors bg-navy text-white`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    className={`px-3 py-1.5 rounded text-sm font-medium transition-colors bg-navy text-white`}
                  >
                    Dog
                  </button>
                  <button
                    type="button"
                    className={`px-3 py-1.5 rounded text-sm font-medium transition-colors bg-navy text-white`}
                  >
                    Cat
                  </button>
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm text-charcoal mb-2">
                  Price Range
                </label>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-charcoal/60">$15 - $100</span>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    className="w-24 rounded bg-charcoal/10 appearance-none"
                  />
                </div>
              </div>

              {/* Availability Filter */}
              <div>
                <label className="block text-sm text-charcoal mb-2">
                  Availability
                </label>
                <div className="flex gap-3">
                  <label
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="availability"
                      className="rounded border"
                      defaultChecked
                    />
                    <span>In stock</span>
                  </label>
                  <label
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="availability"
                      className="rounded border"
                    />
                    <span>Out of stock</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}