import { useQuery } from '@tanstack/react-query'
import { getProducts } from './product.service'
import type { Product } from '../types/product.types'

export const useProducts = (limit = 20, offset = 0) => {
  return useQuery<Product[]>({
    queryKey: ['products', limit, offset],
    queryFn: () => getProducts(limit, offset),
    staleTime: 1000 * 60 * 5,   // 5 min fresh
    gcTime: 1000 * 60 * 10      // 10 min cache
  })
}