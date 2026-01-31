import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, setAuthError } from '../store/slices/authSlice'
import { User, Store, ShieldCheck } from 'lucide-react'

export default function Auth() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const error = useSelector(state => state.auth.error)
    const users = useSelector(state => state.users.list)

    const handleLogin = (e) => {
        e.preventDefault()

        // Validate against Dynamic Redux State
        const user = users.find(u => u.username === username && u.password === password)

        if (user) {
            if (user.isBlocked) {
                dispatch(setAuthError('Your account has been blocked by Admin.'))
                return
            }

            dispatch(login(user))
            if (user.role === 'admin') navigate('/admin')
            else if (user.role === 'seller') navigate('/seller')
            else navigate('/market')
        } else {
            dispatch(setAuthError('Invalid credentials.'))
        }
    }

    // Pre-fill helper
    const fillCredentials = (u) => {
        setUsername(u)
        setPassword('123')
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #fff1f2 100%)'
        }}>
            <div className="card" style={{ padding: '3rem', width: '100%', maxWidth: '420px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>ShopEzee</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Login to continue</p>
                </div>

                <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1rem' }}>
                    {error && <div className="badge badge-red" style={{ textAlign: 'center' }}>{error}</div>}

                    <div>
                        <label className="text-sm font-medium">Username</label>
                        <input
                            type="text"
                            className="input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="e.g. john"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Password</label>
                        <input
                            type="password"
                            className="input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="e.g. 123"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        Login
                    </button>
                </form>

                <div style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    <p style={{ marginBottom: '0.5rem' }}>Demo Credentials:</p>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <span onClick={() => fillCredentials('john')} style={{ cursor: 'pointer', textDecoration: 'underline' }}>Cust: john</span>
                        <span onClick={() => fillCredentials('nike_store')} style={{ cursor: 'pointer', textDecoration: 'underline' }}>Sell: nike_store</span>
                        <span onClick={() => fillCredentials('admin')} style={{ cursor: 'pointer', textDecoration: 'underline' }}>Admin: admin</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
