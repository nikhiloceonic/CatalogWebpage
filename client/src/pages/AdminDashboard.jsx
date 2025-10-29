import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([
    { _id: '1', name: 'Château Margaux 2015', category: 'wine', price: 899.99, stock: 12 },
    { _id: '2', name: 'Macallan 25 Year', category: 'whisky', price: 1299.99, stock: 5 }
  ]);
  const [orders, setOrders] = useState([
    { _id: '1', customer: 'John Doe', total: 1149.99, status: 'pending', date: '2025-10-28' },
    { _id: '2', customer: 'Jane Smith', total: 249.99, status: 'shipped', date: '2025-10-27' }
  ]);
  const [users, setUsers] = useState([
    { _id: '1', name: 'John Doe', email: 'john@example.com', isAdmin: false },
    { _id: '2', name: 'Jane Smith', email: 'jane@example.com', isAdmin: false }
  ]);

  if (!user || !user.isAdmin) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gradient mb-8">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card-luxury">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Products</p>
                <p className="text-3xl font-bold text-gold-500">{products.length}</p>
              </div>
              <svg className="w-12 h-12 text-gold-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>

          <div className="card-luxury">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Orders</p>
                <p className="text-3xl font-bold text-gold-500">{orders.length}</p>
              </div>
              <svg className="w-12 h-12 text-gold-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>

          <div className="card-luxury">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-gold-500">{users.length}</p>
              </div>
              <svg className="w-12 h-12 text-gold-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>

          <div className="card-luxury">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Revenue</p>
                <p className="text-3xl font-bold text-gold-500">$12.5K</p>
              </div>
              <svg className="w-12 h-12 text-gold-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card-luxury">
          <div className="flex border-b border-gold-500/30 mb-6">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'products' 
                  ? 'text-gold-500 border-b-2 border-gold-500' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'orders' 
                  ? 'text-gold-500 border-b-2 border-gold-500' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Orders
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'users' 
                  ? 'text-gold-500 border-b-2 border-gold-500' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Users
            </button>
          </div>

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Manage Products</h2>
                <button className="btn-gold">Add New Product</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gold-500/30">
                      <th className="text-left text-gold-500 font-semibold py-3">ID</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Name</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Category</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Price</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Stock</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id} className="border-b border-gray-800">
                        <td className="py-4 text-gray-400">{product._id}</td>
                        <td className="py-4 text-white">{product.name}</td>
                        <td className="py-4 text-gray-400 capitalize">{product.category}</td>
                        <td className="py-4 text-gold-500 font-semibold">${product.price}</td>
                        <td className="py-4 text-white">{product.stock}</td>
                        <td className="py-4">
                          <button className="text-blue-500 hover:text-blue-400 mr-3">Edit</button>
                          <button className="text-red-500 hover:text-red-400">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Manage Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gold-500/30">
                      <th className="text-left text-gold-500 font-semibold py-3">Order ID</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Customer</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Total</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Status</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Date</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id} className="border-b border-gray-800">
                        <td className="py-4 text-gray-400">{order._id}</td>
                        <td className="py-4 text-white">{order.customer}</td>
                        <td className="py-4 text-gold-500 font-semibold">${order.total}</td>
                        <td className="py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                            order.status === 'shipped' ? 'bg-blue-500/20 text-blue-500' :
                            'bg-green-500/20 text-green-500'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 text-gray-400">{order.date}</td>
                        <td className="py-4">
                          <button className="text-blue-500 hover:text-blue-400 mr-3">View</button>
                          <button className="text-green-500 hover:text-green-400">Update</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Manage Users</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gold-500/30">
                      <th className="text-left text-gold-500 font-semibold py-3">ID</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Name</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Email</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Role</th>
                      <th className="text-left text-gold-500 font-semibold py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u._id} className="border-b border-gray-800">
                        <td className="py-4 text-gray-400">{u._id}</td>
                        <td className="py-4 text-white">{u.name}</td>
                        <td className="py-4 text-gray-400">{u.email}</td>
                        <td className="py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            u.isAdmin ? 'bg-gold-500/20 text-gold-500' : 'bg-gray-700 text-gray-300'
                          }`}>
                            {u.isAdmin ? 'Admin' : 'User'}
                          </span>
                        </td>
                        <td className="py-4">
                          <button className="text-blue-500 hover:text-blue-400 mr-3">Edit</button>
                          <button className="text-red-500 hover:text-red-400">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
