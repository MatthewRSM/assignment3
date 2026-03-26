import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

export default function ListView({ products, deleteProduct /*, ...toolbar handlers*/}) {
  
  // TODO: search/filter/sort UI and derived list
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState('')

  let filtered = [...products]

  if (search) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  }

  if (filter) {
    filtered = filtered.filter(p => p.category === filter)
  }

  if (sort === 'name') {
    filtered = filtered.sort((a, b) => a.name.localeCompare(b.name))
  }
  else if (sort === 'price') {
    filtered = filtered.sort((a, b) => a.price - b.price)
  }

  return (
    <div>
      <div className="d-flex gap-2 align-items-center mb-3">
        {/* TODO: Search input, Category filter, Sort controls */}
        <input text="text" className="form-control" placeholder="Search by name..." value={search} onChange={(e) => setSearch(e.target.value)} />
        
        <select className="form-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Home">Home</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
        </select>

        <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">No Sort</option>
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </div>

      {/* TODO: empty state if none */}
      {filtered.length === 0 && (
        <div className="alert alert-info">No products found.</div>
      )}

      <div className="row g-3">
        {/* TODO: map derived products to ProductCard elements */}
        {filtered.map(product => (
          <div className="col-md-4" key={product.id}>
            <ProductCard product={product} onDelete={deleteProduct} />
          </div>
        ))}
      </div>
    </div>
  )
}
