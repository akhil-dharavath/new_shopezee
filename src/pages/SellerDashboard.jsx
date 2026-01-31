import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addProduct } from '../store/slices/productSlice'

export default function SellerDashboard() {
    const dispatch = useDispatch()
    const user = useSelector(state => state.auth.user)
    const products = useSelector(state => state.products.items)

    const [form, setForm] = useState({
        name: '',
        price: '',
        description: '',
        image: ''
    })

    // Filter products for this specific seller
    const myProducts = products.filter(p => p.seller === user.name)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.name || !form.price) return

        dispatch(addProduct({
            ...form,
            price: Number(form.price),
            seller: user.name
        }))

        setForm({ name: '', price: '', description: '', image: '' })
        alert('Product added successfully!')
    }

    return (
        <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

            {/* Add Product Form */}
            <div>
                <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '100px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Add New Item</h2>

                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 500 }}>Product Name</label>
                            <input
                                className="input"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                placeholder="e.g. Vintage Jeans"
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 500 }}>Price (₹)</label>
                            <input
                                type="number"
                                className="input"
                                value={form.price}
                                onChange={e => setForm({ ...form, price: e.target.value })}
                                placeholder="999"
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 500 }}>Image URL</label>
                            <input
                                className="input"
                                value={form.image}
                                onChange={e => setForm({ ...form, image: e.target.value })}
                                placeholder="https://..."
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 500 }}>Description</label>
                            <textarea
                                className="input"
                                rows="3"
                                value={form.description}
                                onChange={e => setForm({ ...form, description: e.target.value })}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                            Upload Product
                        </button>
                    </form>
                </div>
            </div>

            {/* Product List */}
            <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>my Catalog ({myProducts.length})</h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {myProducts.length === 0 ? (
                        <div className="card" style={{ padding: '2rem', color: 'var(--text-muted)' }}>
                            No products yet. Add your first item!
                        </div>
                    ) : (
                        myProducts.map(p => (
                            <div key={p.id} className="card" style={{ display: 'flex', padding: '1rem', gap: '1rem', alignItems: 'center' }}>
                                <img src={p.image} style={{ width: 80, height: 80, borderRadius: 8, objectFit: 'cover' }} />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontWeight: 600 }}>{p.name}</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>₹{p.price}</p>
                                </div>
                                <div className="badge badge-green">Active</div>
                            </div>
                        ))
                    )}
                </div>
            </div>

        </div>
    )
}
