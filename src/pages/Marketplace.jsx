import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addItem } from '../store/slices/cartSlice'
import { Plus } from 'lucide-react'

export default function Marketplace() {
    const products = useSelector(state => state.products.items).filter(p => !p.isBlocked)
    const dispatch = useDispatch()

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Fresh Drops</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Order now, receive within 2 hours.</p>
                </div>
            </header>

            <div className="grid-products">
                {products.map(product => (
                    <div key={product.id} className="card">
                        <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                            <img
                                src={product.image}
                                alt={product.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '100%',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                                padding: '1rem',
                                color: 'white'
                            }}>
                                <span style={{ fontSize: '0.8rem', fontWeight: 500, opacity: 0.9 }}>{product.seller || 'ShopEzee'}</span>
                            </div>
                        </div>

                        <div style={{ padding: '1.25rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                <a href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, cursor: 'pointer' }}>{product.name}</h3>
                                </a>
                                <span style={{ fontWeight: 700, color: 'var(--primary-dark)' }}>₹{product.price}</span>
                            </div>

                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem', height: '40px', overflow: 'hidden' }}>
                                {product.description}
                            </p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                <a href={`/product/${product.id}`} className="btn btn-outline" style={{ textAlign: 'center', textDecoration: 'none', fontSize: '0.9rem' }}>View</a>
                                <button
                                    onClick={() => dispatch(addItem(product))}
                                    className="btn btn-primary"
                                    style={{ width: '100%', fontSize: '0.9rem' }}
                                >
                                    <Plus size={18} /> Add
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
