export const MOCK_USERS = [
  // Admins
  { username: 'admin', password: '123', name: 'Super Admin', role: 'admin' },
  { username: 'ops_manager', password: '123', name: 'Ops Manager', role: 'admin' },

  // Sellers
  { username: 'nike_store', password: '123', name: 'Nike Flagship', role: 'seller' },
  { username: 'hm_official', password: '123', name: 'H&M Official', role: 'seller' },

  // Customers
  { username: 'john', password: '123', name: 'John Doe', role: 'customer' },
  { username: 'jane', password: '123', name: 'Jane Smith', role: 'customer' }
];

export const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Classic White Tee",
    price: 499,
    description: "Premium cotton, breathable fabric. Perfect for summer.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
    seller: "Nike Flagship"
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 1299,
    description: "Vintage wash, rugged look. Stylish and durable.",
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=800",
    seller: "H&M Official"
  },
   {
    id: 3,
    name: "Running Sneakers",
    price: 2499,
    description: "High performance running shoes with foam boost.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    seller: "Nike Flagship"
  }
];
