export const metadata = {
  title: "About PETWORTH",
  description: "Learn about PETWORTH - Better Living, Together",
}

export default function AboutPage() {
  return (
    <main className="py-20 bg-white">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-serif font-bold text-navy mb-6">
              "Better living, together."
            </h1>
            <p className="text-charcoal/70 text-lg leading-relaxed mb-8 line-clamp-4">
              "Pets are part of our everyday lives. They make ordinary moments meaningful, bring comfort into our homes and remind us to enjoy the little things."
            </p>
            <p className="text-charcoal/70 text-lg leading-relaxed mb-8 line-clamp-4">
              "PETWORTH was created around a simple idea: everyday products for pets should be thoughtfully selected, practical and enjoyable to use. We believe better everyday moments begin with thoughtful choices."
            </p>
            <div className="mt-8 pt-8 border-t border-charcoal/10">
              <h2 className="text-2xl font-semibold text-navy mb-4">Brand Values</h2>
              <ul className="space-y-3 text-charcoal/70">
                <li className="flex items-start gap-3">
                  <svg
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="navy"
                    strokeWidth={2}
                    className="mt-1"
                  >
                    <path d="M12 2v2m0 16v2m9-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    <line x1="12" y1="2" x2="12.01" y2="2" />
                    <line x1="12" y1="22" x2="12.01" y2="22" />
                  </svg>
                  <span>Thoughtfulness</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="navy"
                    strokeWidth={2}
                    className="mt-1"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="5" x2="21" y2="12" />
                    <line x1="16" y1="12" x2="21" y2="5" />
                  </svg>
                  <span>Quality</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="navy"
                    strokeWidth={2}
                    className="mt-1"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.15 1.15L12 21.23l7.78-7.78 1.15-1.15a5.5 5.5 0 0 0 0-7.78z" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span>Comfort</span>
                </li>
              </ul>
            </div>
          </div>
          <img
            src="/images/about.jpg"
            alt="PETWORTH lifestyle imagery"
            width={600}
            height={400}
            className="rounded-xl object-cover"
          />
        </div>
      </div>
    </main>
  )
}