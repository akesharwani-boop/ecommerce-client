import { api } from '@/services/axios'
import type { Product } from '../types/product.types'

export const getProducts = async (
  limit = 20,
  offset = 0
): Promise<Product[]> => {
  const res = await api.get(`/products?limit=${limit}&offset=${offset}`)
  return res.data
}