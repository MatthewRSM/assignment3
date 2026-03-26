import { useEffect, useState } from 'react'

const STORAGE_KEY = 'a3_products'

/**
 * Custom hook contract (student to implement):
 * Returns: { products, addProduct, updateProduct, deleteProduct, resetStorage }
 * - Initialize products from localStorage on mount
 * - Persist products on change (useEffect)
 * - Wrap JSON ops with try/catch
 */
export default function useProducts() {
  
  const [products, setProducts] = useState([])
  
  // TODO: load from localStorage once on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setProducts(JSON.parse(stored))
      }
    } catch (err) {
      console.error('Failed to load products from localStorage', err)
      setProducts([])
    }
  }, [])

  // TODO: persist to localStorage whenever products change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    } catch (err) {
      console.error('Failed to persist products to localStorage', err)
    }
  }, [products])

  // TODO: implement addProduct(data)
  function addProduct(data) {
    const newProduct = {
      id: crypto.randomUUID(),
      ...data,
    }
    setProducts(prev => [...prev, newProduct])
  }

  // TODO: implement updateProduct(id, patch)
  function updateProduct(id, patch) {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...patch } : p))
  }

  // TODO: implement deleteProduct(id)
  function deleteProduct(id) {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  // TODO: implement resetStorage()
  function resetStorage() {
    localStorage.removeItem(STORAGE_KEY)
    setProducts([])
  }

  return { products, addProduct, updateProduct, deleteProduct, resetStorage }

}
