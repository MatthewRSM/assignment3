import { useEffect, useState } from 'react'

/**
 * Controlled form with inline validation.
 * Props: { initial, onSave, onCancel }
 */
export default function ProductForm({ initial, onSave, onCancel }) {
  
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: ''
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        price: initial.price != null ? String(initial.price) : '',
        stock: initial.stock != null ? String(initial.stock) : '',
        category: initial.category || '',
        description: initial.description || ''
      })
    }
  }, [initial])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  function validate() {
    const errors = {}

    if (!form.name.trim()) {
      errors.name = 'Name is required'
    }

    if (form.price === '' || isNaN(form.price) || Number(form.price) < 0) {
      errors.price = 'Price must be a positive number or zero' 
    }

    if (form.stock === '' || isNaN(form.stock) || Number(form.stock) < 0 || !Number.isInteger(Number(form.stock))) {
      errors.stock = 'Stock must be a positive integer or zero'
    }

    if (!form.category.trim()) {
      errors.category = 'Category is required'
    }

    return errors
  }

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: validate and call onSave
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      onSave({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      })
    }
  }

  return (
    <form className="row g-3" onSubmit={handleSubmit} noValidate>

      <div className="col-md-6">
        <label className="form-label">Name</label>
        {/* TODO: controlled input + error */}
        <input className={`form-control ${errors.name ? 'is-invalid' : ''}`} name="name" value={form.name} onChange={handleChange} />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div className="col-md-3">
        <label className="form-label">Price</label>
        {/* TODO: controlled input + error */}
        <input className={`form-control ${errors.price ? 'is-invalid' : ''}`} name="price" type="number" value={form.price} onChange={handleChange} />
        {errors.price && <div className="invalid-feedback">{errors.price}</div>}
        <div className="form-text">Format: 12.34</div>
      </div>

      <div className="col-md-3">
        <label className="form-label">Stock</label>
        {/* TODO: controlled input + error */}
        <input className={`form-control ${errors.stock ? 'is-invalid' : ''}`} name="stock" type="number" value={form.stock} onChange={handleChange} />
        {errors.stock && <div className="invalid-feedback">{errors.stock}</div>}
      </div>

      <div className="col-md-6">
        <label className="form-label">Category</label>
        {/* TODO: select + error */}
        <select className={`form-select ${errors.category ? 'is-invalid' : ''}`} name="category" value={form.category} onChange={handleChange}>
          <option value="">Choose…</option>
          <option value="Home">Home</option>
          <option value="Books">Books</option>
          <option value="Clothing">Clothing</option>
          <option value="Electronics">Electronics</option>
        </select>
        {errors.category && <div className="invalid-feedback">{errors.category}</div>}
      </div>

      <div className="col-12">
        <label className="form-label">Description</label>
        {/* TODO: controlled textarea + error */}
        <textarea className={`form-control ${errors.description ? 'is-invalid' : ''}`} name="description" value={form.description} onChange={handleChange} rows="3"></textarea>
        {errors.description && <div className="invalid-feedback">{errors.description}</div>}
      </div>

      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit">Save</button>
        {/* TODO: Cancel button in edit mode */}
        <button className="btn btn-secondary" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
