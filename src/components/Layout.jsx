import React from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import { ShoppingBag, LogOut } from 'lucide-react'

const Navbar = () => {
    const { user } = useSelector(state => state.auth)
    const cartItems = useSelector(state => state.cart.items)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        navigate('/')
    }

    if (!user) return null

    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--border)'
        }}>
            <div className="container" style={{
                height: '64px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: 32,
                            height: 32,
                            background: 'var(--primary)',
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold'
                        }}>S</div>
                        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>ShopEzee</span>
                    </Link>

                    <span className={`badge ${user.role === 'admin' ? 'badge-red' : user.role === 'seller' ? 'badge-blue' : 'badge-green'}`}>
                        {user.role}
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    {user.role === 'customer' && (
                        <Link to="/cart" style={{ position: 'relative', color: 'var(--text-main)' }}>
                            <ShoppingBag size={24} />
                            {cartItems.length > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: -8,
                                    right: -8,
                                    background: 'var(--secondary)',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    width: 18,
                                    height: 18,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Hello, {user.name}</span>
                        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem' }}>
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default function Layout() {
    return (
        <>
            <Navbar />
            <main className="container" style={{ paddingBottom: '4rem', paddingTop: '2rem' }}>
                <Outlet />
            </main>
        </>
    )
}
