export interface Product {
  id: string
  name: string
  price: number
  compareAtPrice?: number
  image: string
  category: string
  petType: "dog" | "cat" | "both"
  description: string
  featured: boolean
  available: boolean
}