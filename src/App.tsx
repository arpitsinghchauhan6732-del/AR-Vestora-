import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { AdminDashboard } from './components/AdminDashboard';
import { TrustPages } from './components/TrustPages';
import { Product, CartItem } from './types';
import { BookOpen, ShieldCheck, Heart, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState<any>(null);
  const [infoPage, setInfoPage] = useState<string | null>(null);

  // Checkout summary state
  const [checkoutSummary, setCheckoutSummary] = useState({
    subtotal: 0,
    discount: 0,
    shippingFee: 0,
    total: 0,
    appliedCoupon: ''
  });

  // Fetch Cart & Wishlist on mount
  useEffect(() => {
    fetch('/api/cart')
      .then(res => res.json())
      .then(data => setCartItems(data))
      .catch(err => console.error(err));
  }, []);

  const handleAddToCart = (product: Product, quantity = 1, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: product.id, quantity })
    })
      .then(res => res.json())
      .then(() => {
        return fetch('/api/cart');
      })
      .then(res => res.json())
      .then(data => setCartItems(data))
      .catch(err => console.error(err));
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    fetch('/api/cart', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity })
    })
      .then(res => res.json())
      .then(() => fetch('/api/cart'))
      .then(res => res.json())
      .then(data => setCartItems(data))
      .catch(err => console.error(err));
  };

  const handleRemoveCartItem = (productId: string) => {
    fetch(`/api/cart/${productId}`, { method: 'DELETE' })
      .then(res => res.json())
      .then(() => fetch('/api/cart'))
      .then(res => res.json())
      .then(data => setCartItems(data))
      .catch(err => console.error(err));
  };

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    fetch('/api/wishlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId })
    })
      .then(res => res.json())
      .then(data => setWishlist(data.wishlist))
      .catch(err => console.error(err));
  };

  const handleProceedCheckout = (subtotal: number, discount: number, shippingFee: number, total: number, appliedCoupon: string) => {
    setCheckoutSummary({ subtotal, discount, shippingFee, total, appliedCoupon });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      {/* Header */}
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => {}}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onSelectProduct={(p) => setSelectedProductId(p.id)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Navbar */}
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onOpenInfo={(page) => setInfoPage(page)}
      />

      {/* Hero (Only shown when no search and on All or default view) */}
      {!searchQuery && selectedCategory === 'All' && (
        <Hero
          onShopNow={() => {
            const el = document.getElementById('catalog-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onSelectCategory={setSelectedCategory}
        />
      )}

      {/* Product Catalog Grid */}
      <div id="catalog-section" className="flex-1">
        <ProductGrid
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onSelectProduct={(p) => setSelectedProductId(p.id)}
          onAddToCart={(p, e) => handleAddToCart(p, 1, e)}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
        />
      </div>

      {/* Modals & Drawers */}
      {selectedProductId && (
        <ProductDetailModal
          productId={selectedProductId}
          onClose={() => setSelectedProductId(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={wishlist.includes(selectedProductId)}
          onSelectProduct={(p) => setSelectedProductId(p.id)}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedCheckout={handleProceedCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={checkoutSummary.subtotal}
        discount={checkoutSummary.discount}
        shippingFee={checkoutSummary.shippingFee}
        total={checkoutSummary.total}
        appliedCoupon={checkoutSummary.appliedCoupon}
        onOrderSuccess={(order) => {
          setIsCheckoutOpen(false);
          setCartItems([]);
          setSuccessOrder(order);
        }}
      />

      {successOrder && (
        <OrderSuccessModal
          order={successOrder}
          onClose={() => setSuccessOrder(null)}
          onViewOrders={() => setIsOrdersOpen(true)}
        />
      )}

      <OrderHistoryModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
      />

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {infoPage && (
        <TrustPages
          page={infoPage}
          onClose={() => setInfoPage(null)}
        />
      )}

      {/* Professional Footer */}
      <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1E3A8A] rounded-xl flex items-center justify-center text-white">
                  <BookOpen className="w-5 h-5 text-[#F97316]" />
                </div>
                <div>
                  <span className="text-xl font-bold text-white tracking-tight">VESTORA</span>
                  <span className="block text-[10px] uppercase tracking-widest text-[#F97316] font-semibold">Everything You Need to Learn</span>
                </div>
              </div>
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                India's trusted online destination for school textbooks, competitive exam books, stationery supplies, and school bags with fast pan-India delivery.
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>100% Secure Payments (Razorpay & COD) & Verified Quality</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => setSelectedCategory('School Textbooks')} className="hover:text-[#F97316] transition-colors">School Textbooks</button></li>
                <li><button onClick={() => setSelectedCategory('Competitive Exam Books')} className="hover:text-[#F97316] transition-colors">Competitive Exam Books</button></li>
                <li><button onClick={() => setSelectedCategory('Notebooks & Diaries')} className="hover:text-[#F97316] transition-colors">Stationery & Notebooks</button></li>
                <li><button onClick={() => setSelectedCategory('School Bags & Backpacks')} className="hover:text-[#F97316] transition-colors">School Bags & Bottles</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Customer Support</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => setIsOrdersOpen(true)} className="hover:text-[#F97316] transition-colors">Track Your Order</button></li>
                <li><button onClick={() => setInfoPage('contact')} className="hover:text-[#F97316] transition-colors">Contact Us</button></li>
                <li><button onClick={() => setInfoPage('shipping')} className="hover:text-[#F97316] transition-colors">Shipping Policy</button></li>
                <li><button onClick={() => setInfoPage('return')} className="hover:text-[#F97316] transition-colors">Return & Refund Policy</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Legal & About</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => setInfoPage('about')} className="hover:text-[#F97316] transition-colors">About Vestora</button></li>
                <li><button onClick={() => setInfoPage('privacy')} className="hover:text-[#F97316] transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => setInfoPage('terms')} className="hover:text-[#F97316] transition-colors">Terms and Conditions</button></li>
                <li><button onClick={() => setInfoPage('faq')} className="hover:text-[#F97316] transition-colors">FAQ</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 VESTORA E-commerce Private Limited. All rights reserved.</p>
            <p>Designed with professional excellence for Indian students and educators.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
