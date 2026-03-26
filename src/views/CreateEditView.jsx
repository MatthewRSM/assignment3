import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductForm from '../components/ProductForm'

export default function CreateEditView({ products, addProduct, updateProduct }) {
  
  const { id } = useParams()
  const navigate = useNavigate()

  // TODO: if id present, preload data and onSave should update; else create
  const product = id ? products.find(p => p.id === id) : null

  function handleSave(data) {
    if (id) {
      updateProduct(id, data)
    } else {
      addProduct(data)
    }
    navigate('/')
  }

  return (
    <div>
      <h2 className="h5 mb-3">{id ? 'Edit Product' : 'Add Product'}</h2>
      <ProductForm initial={product} onSave={handleSave} onCancel={() => navigate(-1)}/>
    </div>
  )

}
