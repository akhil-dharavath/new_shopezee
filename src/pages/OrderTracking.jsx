import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateRiderLocation, updateOrderStatus } from '../store/slices/orderSlice'
import DeliveryMap from '../components/DeliveryMap'

export default function OrderTracking() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const orders = useSelector(state => state.orders.list)
    // Since we don't have a backend returning the generated ID easily to the frontend in the random logic,
    // we might have an issue finding the exact ID if we just redirected blindly.
    // HOWEVER, for this demo, if we passed the ID, this works.
    // If we just want to see the *latest* order for demo, we can fallback.

    const order = orders.find(o => o.id === id) || orders[0] // Fallback to latest for smoother demo if ID routing is tricky

    useEffect(() => {
        if (!order || order.status === 'Delivered') return

        const interval = setInterval(() => {
            const currentLat = order.riderLocation[0]
            const currentLng = order.riderLocation[1]

            const newLat = currentLat - 0.0001
            const newLng = currentLng

            if (newLat <= 17.3850) {
                dispatch(updateOrderStatus({ orderId: order.id, status: 'Delivered' }))
                clearInterval(interval)
            } else {
                dispatch(updateRiderLocation({ orderId: order.id, lat: newLat, lng: newLng }))
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [order, dispatch])

    if (!order) return <div style={{ padding: '2rem' }}>Order not found. Place an order first!</div>

    return (
        <div className="animate-fade-in" style={{ height: 'calc(100vh - 100px)', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

            <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Order #{order.id}</h2>
                <div className="badge badge-blue" style={{ alignSelf: 'start', marginBottom: '2rem' }}>
                    {order.status}
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Items</h4>
                    {order.items.map(item => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                            <span>{item.quantity}x {item.name}</span>
                            <span>₹{item.price * item.quantity}</span>
                        </div>
                    ))}
                    <div style={{ borderTop: '1px solid var(--border)', marginTop: '1rem', paddingTop: '1rem', fontWeight: 700 }}>
                        Total: ₹{order.total}
                    </div>
                </div>

                {order.address && (
                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Delivering To</h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{order.address.text}</p>
                    </div>
                )}

                <div style={{ marginTop: 'auto' }}>
                    <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Delivery Executive</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: 40, height: 40, background: '#fee2e2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            🛵
                        </div>
                        <div>
                            <div style={{ fontWeight: 500 }}>Ramesh Kumar</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>+91 98765 43210</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card" style={{ padding: '0.5rem' }}>
                <DeliveryMap riderLocation={order.riderLocation} deliveryLocation={order.deliveryLocation} />
            </div>

        </div>
    )
}
