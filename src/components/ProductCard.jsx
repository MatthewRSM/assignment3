import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product, onDelete }) {
  return (
    <div className="card h-100">
      <div className="card-body">
        {/* TODO: show name, formatted price, stock, description */}
        <h5 className="card-title">{product.name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">${product.price.toFixed(2)}</h6>
        <div className="mb-2 small text-muted">
          Category: {product.category} <br />
          Stock: {product.stock}
        </div>
        <p className="card-text">{product.description}</p>
      </div>
      <div className="card-footer d-flex justify-content-end gap-2">
        {/* TODO: buttons: View / Edit / Delete */}
        <Link to={`/products/${product.id}`} className="btn btn-sm btn-outline-primary">View</Link>
        <Link to={`/edit/${product.id}`} className="btn btn-sm btn-outline-success">Edit</Link>
        <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </div>
  )
}
