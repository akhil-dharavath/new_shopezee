import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem, clearCart, selectCartTotal } from '../store/slices/cartSlice'
import { createOrder } from '../store/slices/orderSlice'
import { addAddress, selectAddress } from '../store/slices/addressSlice'
import { Trash2, ArrowRight, MapPin, Plus } from 'lucide-react'

// Helper to load script dynamically
const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

export default function Cart() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { items } = useSelector(state => state.cart)
    const total = useSelector(selectCartTotal)
    const user = useSelector(state => state.auth.user)
    const { savedAddresses, selectedAddressId } = useSelector(state => state.address)

    const [showAddressForm, setShowAddressForm] = useState(false)
    const [newAddress, setNewAddress] = useState({ label: '', text: '' })

    // Filter addresses for current user
    const myAddresses = savedAddresses.filter(a => a.user === user.username)

    const handleAddAddress = () => {
        if (!newAddress.label || !newAddress.text) return
        dispatch(addAddress({ ...newAddress, user: user.username }))
        setNewAddress({ label: '', text: '' })
        setShowAddressForm(false)
    }

    const handlePayment = async () => {
        if (items.length === 0) return
        if (!selectedAddressId) return alert('Please select a delivery address')

        const res = await loadRazorpayScript();

        if (!res) {
            alert('Razorpay SDK failed to load. Are you online?');
            return;
        }

        // Dummy options for Razorpay Test Mode
        const options = {
            key: "rzp_test_1234567890", // Mock Key, wouldn't work in reality without valid key
            amount: total * 100, // Amount in paise
            currency: "INR",
            name: "ShopEzee",
            description: "Test Transaction",
            image: "https://example.com/logo.png",
            handler: function (response) {
                // Success Callback
                // In real app, verify signature on backend
                // Here, just assume success
                dispatch(createOrder({
                    items,
                    total,
                    customerName: user.name,
                    address: myAddresses.find(a => a.id === selectedAddressId)
                }))

                // Getting the latest order ID is tricky with Redux synchronous flow without backend return
                // For now, we just redirect to order tracking list or assume 'latest' ID logic 
                // Simplified: Navigate to a generic orders page or find the order we just made
                // We'll navigate to 'market' and show a success toast, or a dedicated 'My Orders' page.
                // Let's create a specialized redirect.
                dispatch(clearCart())
                navigate('/market')
                alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`)
            },
            prefill: {
                name: user.name,
                email: "test@example.com",
                contact: "9999999999"
            },
            theme: {
                color: "#10B981"
            }
        };

        // To simulate without a real key erroring out, we might just bypass for this demo if key is invalid
        // But let's try to instantiate. If it fails due to invalid key, we catch it.
        // For this specific demo request, USER asked for Razorpay. 
        // Since we don't have a real Key ID, I will simulate the "Success" flow manually if the user clicks "Pay" 
        // so they can see the app working without needing a merchant account.

        // SIMULATION MODE
        const isSimulation = true;
        if (isSimulation) {
            const confirmPay = window.confirm("Simulating Razorpay Payment Gateway...\n\nAmount: ₹" + total + "\n\nClick OK to complete payment.");
            if (confirmPay) {
                options.handler({ razorpay_payment_id: "pay_simulated_123" })
            }
        } else {
            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        }
    }

    if (items.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <h2 style={{ color: 'var(--text-muted)' }}>Your bag is empty</h2>
                <button onClick={() => navigate('/market')} className="btn btn-outline" style={{ marginTop: '1rem' }}>
                    Continue Shopping
                </button>
            </div>
        )
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gap: '2rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Checkout</h1>

            {/* Items Section */}
            <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Order Summary</h3>
                {items.map(item => (
                    <div key={item.id} style={{
                        display: 'flex',
                        gap: '1rem',
                        marginBottom: '1rem',
                        paddingBottom: '1rem',
                        borderBottom: '1px solid var(--border)',
                        alignItems: 'center'
                    }}>
                        <img src={item.image} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8 }} />
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 500 }}>{item.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                        </div>
                        <div style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</div>
                        <button onClick={() => dispatch(removeItem(item.id))} style={{ color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer' }}>
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem' }}>
                    <span>Total to Pay</span>
                    <span>₹{total}</span>
                </div>
            </div>

            {/* Address Section */}
            <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Delivery Address</h3>

                <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
                    {myAddresses.map(addr => (
                        <div
                            key={addr.id}
                            onClick={() => dispatch(selectAddress(addr.id))}
                            style={{
                                padding: '1rem',
                                border: selectedAddressId === addr.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                                borderRadius: 'var(--radius)',
                                cursor: 'pointer',
                                background: selectedAddressId === addr.id ? 'rgba(16, 185, 129, 0.05)' : 'white'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                                <MapPin size={16} /> {addr.label}
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{addr.text}</p>
                        </div>
                    ))}
                </div>

                {showAddressForm ? (
                    <div style={{ padding: '1rem', background: 'var(--bg-main)', borderRadius: 'var(--radius)' }}>
                        <input
                            className="input"
                            placeholder="Label (e.g. Home, Work)"
                            value={newAddress.label}
                            onChange={e => setNewAddress({ ...newAddress, label: e.target.value })}
                            style={{ marginBottom: '0.5rem' }}
                        />
                        <textarea
                            className="input"
                            placeholder="Full Address"
                            value={newAddress.text}
                            onChange={e => setNewAddress({ ...newAddress, text: e.target.value })}
                            style={{ marginBottom: '0.5rem' }}
                        />
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={handleAddAddress} className="btn btn-primary" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>Save</button>
                            <button onClick={() => setShowAddressForm(false)} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>Cancel</button>
                        </div>
                    </div>
                ) : (
                    <button onClick={() => setShowAddressForm(true)} className="btn btn-outline" style={{ width: '100%' }}>
                        <Plus size={16} /> Add New Address
                    </button>
                )}
            </div>

            <button onClick={handlePayment} className="btn btn-secondary" style={{ padding: '1.25rem', fontSize: '1.1rem' }}>
                Pay Now
            </button>

        </div>
    )
}
