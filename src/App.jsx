import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Layout from './components/Layout'
import Auth from './pages/Auth'
import Marketplace from './pages/Marketplace'
import SellerDashboard from './pages/SellerDashboard'
import Cart from './pages/Cart'
import OrderTracking from './pages/OrderTracking'
import AdminDashboard from './pages/AdminDashboard'
import ProductDetails from './pages/ProductDetails'

// Access Redux state for routing protection
const ProtectedRoute = ({ children, allowedRoles }) => {
  const user = useSelector(state => state.auth.user)
  if (!user) return <Navigate to="/" />
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />
  return children
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />

        <Route element={<Layout />}>
          <Route path="/market" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <Marketplace />
            </ProtectedRoute>
          } />

          <Route path="/product/:id" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <ProductDetails />
            </ProtectedRoute>
          } />

          <Route path="/cart" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <Cart />
            </ProtectedRoute>
          } />

          <Route path="/order/:id?" element={
            // Optional ID param (or fallback)
            <ProtectedRoute allowedRoles={['customer', 'admin']}>
              <OrderTracking />
            </ProtectedRoute>
          } />

          <Route path="/seller" element={
            <ProtectedRoute allowedRoles={['seller']}>
              <SellerDashboard />
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
