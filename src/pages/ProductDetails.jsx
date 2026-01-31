import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addItem } from '../store/slices/cartSlice'
import { addReview } from '../store/slices/reviewsSlice'
import { Plus, Star, ArrowLeft } from 'lucide-react'
import Avatar from '../components/Avatar'

export default function ProductDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const product = useSelector(state => state.products.items.find(p => p.id === Number(id)))
    const user = useSelector(state => state.auth.user)
    const reviews = useSelector(state => state.reviews.list.filter(r => r.productId === Number(id)))

    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState('')

    if (!product) return <div style={{ padding: '2rem' }}>Product not found</div>

    const handleAddReview = () => {
        if (!comment) return
        dispatch(addReview({
            productId: product.id,
            userId: user.username,
            userName: user.name,
            rating,
            comment
        }))
        setComment('')
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '1rem', border: 'none', paddingLeft: 0 }}>
                <ArrowLeft size={20} /> Back
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '4rem' }}>
                {/* Image */}
                <div style={{ borderRadius: 'var(--radius)', overflow: 'hidden', maxHeight: '500px' }}>
                    <img src={product.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                {/* Info */}
                <div>
                    <div style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{product.seller || 'ShopEzee'}</div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>{product.name}</h1>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        {product.description}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-dark)' }}>₹{product.price}</span>
                        <button onClick={() => dispatch(addItem(product))} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                            <Plus size={20} /> Add to Bag
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Ratings & Reviews</h2>

                {/* Write Review */}
                <div style={{ background: 'var(--bg-main)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
                    <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Write a Review</h4>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                        {[1, 2, 3, 4, 5].map(star => (
                            <Star
                                key={star}
                                size={24}
                                fill={star <= rating ? '#F59E0B' : 'none'}
                                color={star <= rating ? '#F59E0B' : '#ccc'}
                                onClick={() => setRating(star)}
                                style={{ cursor: 'pointer' }}
                            />
                        ))}
                    </div>
                    <textarea
                        className="input"
                        rows="3"
                        placeholder="Tell us what you liked..."
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                    ></textarea>
                    <button onClick={handleAddReview} className="btn btn-secondary" style={{ marginTop: '1rem' }}>Submit Review</button>
                </div>

                {/* List */}
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {reviews.map(r => (
                        <div key={r.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <Avatar name={r.userName} size={32} />
                                    <span style={{ fontWeight: 600 }}>{r.userName}</span>
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{r.date}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.5rem' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill={i < r.rating ? '#F59E0B' : 'none'} color={i < r.rating ? '#F59E0B' : '#ccc'} />
                                ))}
                            </div>
                            <p style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>{r.comment}</p>

                            {r.reply && (
                                <div style={{ marginLeft: '1rem', background: '#f0fdf4', padding: '1rem', borderRadius: '8px', marginTop: '1rem' }}>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary-dark)', marginBottom: '0.25rem' }}>Response from Admin/Seller:</div>
                                    <p style={{ fontSize: '0.9rem' }}>{r.reply}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
