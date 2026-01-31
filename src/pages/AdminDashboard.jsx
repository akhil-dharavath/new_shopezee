import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { addUser, removeUser, toggleBlockUser } from '../store/slices/userSlice'
import { removeProduct, toggleBlockProduct, addProduct } from '../store/slices/productSlice'
import { addReply } from '../store/slices/reviewsSlice'
import { Trash2, Ban, CheckCircle, UserPlus, Search, ArrowUpDown, ChevronLeft, ChevronRight, Star, MessageSquare } from 'lucide-react'
import Avatar from '../components/Avatar'
import L from 'leaflet'
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

export default function AdminDashboard() {
    const dispatch = useDispatch()
    const orders = useSelector(state => state.orders.list)
    const users = useSelector(state => state.users.list)
    const products = useSelector(state => state.products.items)
    const reviews = useSelector(state => state.reviews.list)

    const [activeTab, setActiveTab] = useState('overview')
    const [newSeller, setNewSeller] = useState({ username: '', name: '', password: '', logoUrl: '' })
    const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', image: '', seller: '' })
    const [replyText, setReplyText] = useState({}) // { reviewId: text }

    // --- Users Table State ---
    const [userSearch, setUserSearch] = useState('')
    const [userSort, setUserSort] = useState('name') // name, role
    const [userPage, setUserPage] = useState(1)
    const usersPerPage = 5

    // --- Stats Logic ---
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)

    // Top Sellers
    const sellerSales = {}
    orders.forEach(o => {
        o.items.forEach(item => {
            const seller = item.seller || 'Unknown'
            if (!sellerSales[seller]) sellerSales[seller] = 0
            sellerSales[seller] += (item.price * item.quantity)
        })
    })
    const topSellers = Object.entries(sellerSales).sort(([, a], [, b]) => b - a).slice(0, 3)

    // Top Products
    const productSales = {}
    orders.forEach(o => {
        o.items.forEach(item => {
            if (!productSales[item.name]) productSales[item.name] = 0
            productSales[item.name] += item.quantity
        })
    })
    const topProducts = Object.entries(productSales).sort(([, a], [, b]) => b - a).slice(0, 5)


    // --- User Table Logic ---
    const filteredUsers = users
        .filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.username.includes(userSearch))
        .sort((a, b) => userSort === 'name' ? a.name.localeCompare(b.name) : a.role.localeCompare(b.role))

    const totalUserPages = Math.ceil(filteredUsers.length / usersPerPage)
    const paginatedUsers = filteredUsers.slice((userPage - 1) * usersPerPage, userPage * usersPerPage)

    // Handlers
    const handleAddSeller = () => {
        if (!newSeller.username || !newSeller.password) return
        dispatch(addUser({ ...newSeller, role: 'seller' }))
        setNewSeller({ username: '', name: '', password: '', logoUrl: '' })
        alert('Seller added!')
    }

    const handleAdminAddProduct = () => {
        if (!newProduct.name || !newProduct.seller) return alert('Fill all fields')
        dispatch(addProduct({ ...newProduct, price: Number(newProduct.price) }))
        setNewProduct({ name: '', price: '', description: '', image: '', seller: '' })
        alert('Product Added!')
    }

    const handleReply = (reviewId) => {
        if (!replyText[reviewId]) return
        dispatch(addReply({ reviewId, reply: replyText[reviewId] }))
        setReplyText({ ...replyText, [reviewId]: '' })
    }

    return (
        <div className="animate-fade-in" style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', overflowX: 'auto' }}>
                {['overview', 'users', 'products', 'reviews', 'map'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            padding: '0.5rem 1.5rem',
                            borderRadius: '2rem',
                            border: 'none',
                            background: activeTab === tab ? 'var(--primary)' : 'transparent',
                            color: activeTab === tab ? 'white' : 'var(--text-muted)',
                            fontWeight: 600,
                            cursor: 'pointer',
                            textTransform: 'capitalize',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div style={{ flex: 1, overflowY: 'auto', paddingRight: '1rem' }}>

                {/* OVERVIEW */}
                {activeTab === 'overview' && (
                    <div style={{ display: 'grid', gap: '2rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Revenue</h3>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-dark)' }}>₹{totalRevenue}</div>
                            </div>
                            <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Orders</h3>
                                <div style={{ fontSize: '2rem', fontWeight: 700 }}>{orders.length}</div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div className="card" style={{ padding: '2rem' }}>
                                <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Top Sellers</h3>
                                {topSellers.map(([name, sales], idx) => (
                                    <div key={name} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                                        <span style={{ fontWeight: 600 }}>#{idx + 1} {name}</span>
                                        <span style={{ fontWeight: 700 }}>₹{sales}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="card" style={{ padding: '2rem' }}>
                                <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Top Products Sold</h3>
                                {topProducts.map(([name, qty], idx) => (
                                    <div key={name} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                                        <span style={{ fontWeight: 600 }}>{name}</span>
                                        <span style={{ fontWeight: 700 }}>{qty} units</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* USERS TABLE */}
                {activeTab === 'users' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '2rem' }}>
                        <div className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <h3 style={{ fontWeight: 700 }}>All Users</h3>
                                <div style={{ position: 'relative' }}>
                                    <Search size={16} style={{ position: 'absolute', left: 10, top: 10, color: '#999' }} />
                                    <input
                                        className="input"
                                        style={{ paddingLeft: '2rem', width: 200 }}
                                        placeholder="Search..."
                                        value={userSearch}
                                        onChange={e => { setUserSearch(e.target.value); setUserPage(1); }}
                                    />
                                </div>
                            </div>

                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border)' }}>
                                        <th style={{ padding: '1rem' }}>User</th>
                                        <th style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => setUserSort(userSort === 'role' ? 'name' : 'role')}>
                                            Role <ArrowUpDown size={14} />
                                        </th>
                                        <th style={{ padding: '1rem' }}>Status</th>
                                        <th style={{ padding: '1rem' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedUsers.map(u => (
                                        <tr key={u.username} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <Avatar src={u.logoUrl} name={u.name} size={36} />
                                                <div>
                                                    <div style={{ fontWeight: 600 }}>{u.name}</div>
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>@{u.username}</div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1rem' }}><span className="badge">{u.role}</span></td>
                                            <td style={{ padding: '1rem' }}>
                                                {u.isBlocked ? <span style={{ color: 'red', fontWeight: 600 }}>Blocked</span> : <span style={{ color: 'green' }}>Active</span>}
                                            </td>
                                            <td style={{ padding: '1rem' }}>
                                                {u.role !== 'admin' && (
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <button onClick={() => dispatch(toggleBlockUser(u.username))} className="btn btn-outline" style={{ padding: '0.4rem' }}>
                                                            {u.isBlocked ? <CheckCircle size={16} /> : <Ban size={16} />}
                                                        </button>
                                                        <button onClick={() => dispatch(removeUser(u.username))} className="btn btn-outline" style={{ padding: '0.4rem', color: 'red', borderColor: 'red' }}>
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem', alignItems: 'center' }}>
                                <button className="btn btn-outline" disabled={userPage === 1} onClick={() => setUserPage(p => p - 1)}><ChevronLeft size={16} /></button>
                                <span>Page {userPage} of {totalUserPages}</span>
                                <button className="btn btn-outline" disabled={userPage === totalUserPages} onClick={() => setUserPage(p => p + 1)}><ChevronRight size={16} /></button>
                            </div>
                        </div>

                        <div className="card" style={{ padding: '1.5rem', height: 'fit-content' }}>
                            <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Add Seller</h3>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <input className="input" placeholder="Name" value={newSeller.name} onChange={e => setNewSeller({ ...newSeller, name: e.target.value })} />
                                <input className="input" placeholder="Username" value={newSeller.username} onChange={e => setNewSeller({ ...newSeller, username: e.target.value })} />
                                <input className="input" type="password" placeholder="Password" value={newSeller.password} onChange={e => setNewSeller({ ...newSeller, password: e.target.value })} />
                                <input className="input" placeholder="Logo URL (Optional)" value={newSeller.logoUrl} onChange={e => setNewSeller({ ...newSeller, logoUrl: e.target.value })} />
                                <button onClick={handleAddSeller} className="btn btn-primary" style={{ marginTop: '0.5rem' }}><UserPlus size={16} /> Create</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* PRODUCTS & REVIEWS */}
                {activeTab === 'products' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                        <div className="card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Product Catalog</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                                {products.map(p => (
                                    <div key={p.id} className="card" style={{ border: p.isBlocked ? '2px solid red' : '1px solid var(--border)' }}>
                                        <img src={p.image} style={{ height: 120, width: '100%', objectFit: 'cover' }} />
                                        <div style={{ padding: '1rem' }}>
                                            <div style={{ fontWeight: 600 }}>{p.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.seller}</div>
                                            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                                <button onClick={() => dispatch(toggleBlockProduct(p.id))} className="btn btn-outline" style={{ flex: 1, padding: '0.2rem', fontSize: '0.7rem' }}>
                                                    {p.isBlocked ? 'Unblock' : 'Block'}
                                                </button>
                                                <button onClick={() => dispatch(removeProduct(p.id))} className="btn btn-outline" style={{ padding: '0.2rem', color: 'red' }}>
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="card" style={{ padding: '1.5rem', height: 'fit-content' }}>
                            <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Admin Upload</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Add product for any seller</p>
                            <div style={{ display: 'grid', gap: '0.8rem' }}>
                                <input className="input" placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
                                <input className="input" placeholder="Price" type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
                                <input className="input" placeholder="Image URL" value={newProduct.image} onChange={e => setNewProduct({ ...newProduct, image: e.target.value })} />

                                {/* Seller Select */}
                                <select className="input" value={newProduct.seller} onChange={e => setNewProduct({ ...newProduct, seller: e.target.value })}>
                                    <option value="">Select Seller...</option>
                                    <option value="ShopEzee Admin">ShopEzee Admin (Self)</option>
                                    {users.filter(u => u.role === 'seller').map(u => (
                                        <option key={u.username} value={u.name}>{u.name}</option>
                                    ))}
                                </select>

                                <textarea className="input" rows="2" placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} />
                                <button onClick={handleAdminAddProduct} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Upload Product</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* REVIEWS TAB */}
                {activeTab === 'reviews' && (
                    <div className="card" style={{ padding: '1.5rem', maxWidth: '800px' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Customer Reviews</h3>
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            {reviews.map(r => (
                                <div key={r.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                            <Avatar name={r.userName} size={30} />
                                            <span style={{ fontWeight: 600 }}>{r.userName}</span>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>on Product #{r.productId}</span>
                                        </div>
                                        <div style={{ display: 'flex' }}>
                                            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < r.rating ? 'orange' : 'none'} color={i < r.rating ? 'orange' : '#ccc'} />)}
                                        </div>
                                    </div>
                                    <p style={{ marginTop: '0.5rem' }}>{r.comment}</p>

                                    {r.reply ? (
                                        <div style={{ marginTop: '0.5rem', padding: '0.5rem', background: '#f0fdf4', fontSize: '0.9rem' }}>
                                            <strong>Replied:</strong> {r.reply}
                                        </div>
                                    ) : (
                                        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                                            <input
                                                className="input"
                                                style={{ padding: '0.4rem', fontSize: '0.9rem' }}
                                                placeholder="Write a reply..."
                                                value={replyText[r.id] || ''}
                                                onChange={e => setReplyText({ ...replyText, [r.id]: e.target.value })}
                                            />
                                            <button onClick={() => handleReply(r.id)} className="btn btn-sm btn-outline"><MessageSquare size={14} /> Reply</button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* MAP */}
                {activeTab === 'map' && (
                    <div style={{ height: '100%' }}>
                        <MapContainer center={[17.3850, 78.4867]} zoom={12} style={{ height: '100%', width: '100%', borderRadius: 'var(--radius)' }}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            {orders.filter(o => o.status !== 'Delivered').map(order => (
                                <Marker key={order.id} position={order.riderLocation} icon={DefaultIcon}>
                                    <Popup>
                                        <strong>Order #{order.id}</strong><br />
                                        Status: {order.status}
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>
                    </div>
                )}

            </div>
        </div>
    )
}
