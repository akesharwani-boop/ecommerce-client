import { useProducts } from '../api/product.queries'
import { ProductCard } from '../components/ProductCard'
import type { Product } from '../types/product.types'

export const ProductsPage = () => {
  const { data, isLoading, isError } = useProducts(20, 0)

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error loading products</div>

  return (
    <div className="grid grid-cols-4 gap-4">
      {data?.map((p: Product) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}