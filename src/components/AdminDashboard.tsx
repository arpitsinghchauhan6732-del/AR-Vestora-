import React, { useState, useEffect } from 'react';
import { X, ShieldAlert, DollarSign, Package, ShoppingBag, Users, AlertTriangle, Plus, Edit, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { Product } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products' | 'coupons'>('overview');
  const [loading, setLoading] = useState(true);
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // New product form state
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('School Textbooks');
  const [categoryType, setCategoryType] = useState('Books');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [brand, setBrand] = useState('Vestora');
  const [mrp, setMrp] = useState(499);
  const [sellingPrice, setSellingPrice] = useState(399);
  const [stock, setStock] = useState(100);

  const fetchAdminData = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/admin/stats').then(res => res.json()),
      fetch('/api/orders').then(res => res.json()),
      fetch('/api/products').then(res => res.json())
    ])
      .then(([statsData, ordersData, productsData]) => {
        setStats(statsData);
        setOrders(ordersData);
        setProducts(productsData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (isOpen) {
      fetchAdminData();
    }
  }, [isOpen]);

  const handleUpdateOrderStatus = (orderId: string, status: string) => {
    fetch(`/api/admin/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    })
      .then(res => res.json())
      .then(() => fetchAdminData())
      .catch(err => console.error(err));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const discount = Math.round(((mrp - sellingPrice) / mrp) * 100);
    fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        sku: sku || `VEST-${Math.floor(1000 + Math.random() * 9000)}`,
        category,
        categoryType,
        images: [image || 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80'],
        description,
        brand,
        mrp: Number(mrp),
        sellingPrice: Number(sellingPrice),
        discountPercentage: discount > 0 ? discount : 0,
        stock: Number(stock),
        specifications: { Publisher: brand, Edition: '2026' }
      })
    })
      .then(res => res.json())
      .then(() => {
        setShowAddProductModal(false);
        setName('');
        setSku('');
        setDescription('');
        fetchAdminData();
      })
      .catch(err => console.error(err));
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
        .then(() => fetchAdminData())
        .catch(err => console.error(err));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-6xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 relative flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-[#0F172A] text-white rounded-t-3xl">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-7 h-7 text-[#F97316]" />
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">VESTORA Secure Admin Dashboard</h2>
              <p className="text-xs text-slate-400">Manage sales, catalog, orders & store operations</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-300 hover:text-white rounded-full">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-6 gap-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-4 text-xs font-bold transition-colors border-b-2 ${
              activeTab === 'overview' ? 'border-[#F97316] text-[#1E3A8A] dark:text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Dashboard Overview
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-4 text-xs font-bold transition-colors border-b-2 ${
              activeTab === 'orders' ? 'border-[#F97316] text-[#1E3A8A] dark:text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Order Management ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`py-4 text-xs font-bold transition-colors border-b-2 ${
              activeTab === 'products' ? 'border-[#F97316] text-[#1E3A8A] dark:text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Product & Inventory ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`py-4 text-xs font-bold transition-colors border-b-2 ${
              activeTab === 'coupons' ? 'border-[#F97316] text-[#1E3A8A] dark:text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Coupons & Banners
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          {loading ? (
            <div className="py-20 text-center font-medium text-slate-500">Loading admin data...</div>
          ) : activeTab === 'overview' && stats ? (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Total Sales Revenue</span>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1 tabular-nums">₹{stats.totalSales.toFixed(2)}</h3>
                  </div>
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-xl">
                    <DollarSign className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Total Orders</span>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1 tabular-nums">{stats.totalOrders}</h3>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 rounded-xl">
                    <Package className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Pending Orders</span>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1 tabular-nums">{stats.pendingOrders}</h3>
                  </div>
                  <div className="p-3 bg-amber-100 dark:bg-amber-950 text-amber-600 rounded-xl">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Low Stock Alerts</span>
                    <h3 className="text-2xl font-black text-rose-600 mt-1 tabular-nums">{stats.lowStockProducts}</h3>
                  </div>
                  <div className="p-3 bg-rose-100 dark:bg-rose-950 text-rose-600 rounded-xl">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Quick actions & recent orders */}
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Quick Store Summary</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Vestora e-commerce platform is fully operational with live Supabase relational database schemas, Razorpay payment verification, and automated Indian PIN code delivery dispatch. Use the tabs above to manage orders and add new books or stationery items.
                </p>
              </div>
            </div>
          ) : activeTab === 'orders' ? (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Orders Management</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-500 uppercase">
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Items</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Payment</th>
                      <th className="py-3 px-4">Status Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                    {orders.map(order => (
                      <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="py-3 px-4 font-bold text-[#F97316]">{order.id}</td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900 dark:text-white">{order.customerName}</div>
                          <div className="text-[11px] text-slate-500">{order.phone} · {order.city}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                          {order.items.length} item(s)
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900 dark:text-white tabular-nums">₹{order.total.toFixed(2)}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded font-medium">{order.paymentMethod}</span>
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            className="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold text-slate-900 dark:text-white cursor-pointer"
                          >
                            <option value="Order Placed">1. Order Placed</option>
                            <option value="Payment Pending">2. Payment Pending</option>
                            <option value="Confirmed">3. Confirmed</option>
                            <option value="Processing">4. Processing</option>
                            <option value="Shipped">5. Shipped</option>
                            <option value="Out for Delivery">6. Out for Delivery</option>
                            <option value="Delivered">7. Delivered</option>
                            <option value="Cancelled">8. Cancelled</option>
                            <option value="Refund Initiated">9. Refund Initiated</option>
                            <option value="Refunded">10. Refunded</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : activeTab === 'products' ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Product Catalog & Inventory</h3>
                <button
                  onClick={() => setShowAddProductModal(true)}
                  className="bg-[#F97316] hover:bg-[#ea580c] text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(prod => (
                  <div key={prod.id} className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex gap-4">
                    <img src={prod.images[0]} alt={prod.name} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase font-bold text-[#1E3A8A] dark:text-blue-400">{prod.category}</span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">{prod.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">Stock: <strong className={prod.stock < 20 ? 'text-rose-500' : 'text-slate-800 dark:text-slate-200'}>{prod.stock} units</strong></p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">₹{prod.sellingPrice}</span>
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Active Coupons & Discounts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-[#F97316]">VESTORA10</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">10% OFF</h4>
                  <p className="text-xs text-slate-500 mt-1">Minimum order: ₹299</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-[#F97316]">SCHOOL20</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">20% OFF</h4>
                  <p className="text-xs text-slate-500 mt-1">Minimum order: ₹999</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-[#F97316]">FREESHIP</span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">Free Delivery</h4>
                  <p className="text-xs text-slate-500 mt-1">All orders across India</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Add Product Modal */}
        {showAddProductModal && (
          <div className="fixed inset-0 z-60 bg-black/70 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add New Vestora Product</h3>
              <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. NCERT Science Class 10"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                    >
                      <option value="School Textbooks">School Textbooks</option>
                      <option value="Competitive Exam Books">Competitive Exam Books</option>
                      <option value="Notebooks & Diaries">Notebooks & Diaries</option>
                      <option value="Pens & Pencils">Pens & Pencils</option>
                      <option value="School Bags & Backpacks">School Bags & Backpacks</option>
                      <option value="Water Bottles & Lunch Boxes">Water Bottles & Lunch Boxes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Category Type</label>
                    <select
                      value={categoryType}
                      onChange={(e) => setCategoryType(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                    >
                      <option value="Books">Books</option>
                      <option value="Stationery">Stationery</option>
                      <option value="School Supplies">School Supplies</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">MRP (₹)</label>
                    <input
                      type="number"
                      required
                      value={mrp}
                      onChange={(e) => setMrp(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Selling Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={sellingPrice}
                      onChange={(e) => setSellingPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Stock</label>
                    <input
                      type="number"
                      required
                      value={stock}
                      onChange={(e) => setStock(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Image URL</label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                  ></textarea>
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-[#F97316] text-white font-bold py-2.5 rounded-xl hover:bg-[#ea580c]"
                  >
                    Save Product
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddProductModal(false)}
                    className="px-4 py-2.5 bg-slate-200 dark:bg-slate-700 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
