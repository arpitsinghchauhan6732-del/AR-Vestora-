import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Search, Heart, User, ShieldCheck, Sparkles, X, BookOpen } from 'lucide-react';
import { Product } from '../types';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
  onOpenAdmin: () => void;
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
  onOpenAdmin,
  onSelectProduct,
  searchQuery,
  setSearchQuery
}) => {
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      fetch(`/api/products?search=${encodeURIComponent(searchQuery)}`)
        .then(res => res.json())
        .then(data => {
          setSuggestions(data.slice(0, 5));
          setShowSuggestions(true);
        })
        .catch(err => console.error(err));
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs">
      {/* Announcement Bar */}
      <div className="bg-[#0F172A] text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#F97316] animate-pulse" />
        <span>Free Delivery Across India on Orders Above ₹499! Use Code <strong className="text-[#F97316]">VESTORA10</strong> for 10% OFF</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 shrink-0 group">
          <div className="w-11 h-11 bg-[#0F172A] rounded-xl flex items-center justify-center text-white shadow-md group-hover:bg-[#1E3A8A] transition-colors">
            <BookOpen className="w-6 h-6 text-[#F97316]" />
          </div>
          <div>
            <span className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">VESTORA</span>
            <span className="block text-[10px] uppercase tracking-widest text-[#F97316] font-semibold">Everything You Need to Learn</span>
          </div>
        </a>

        {/* Search Bar */}
        <div ref={searchRef} className="flex-1 max-w-xl relative hidden md:block">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Books, Notebooks, School Bags, Pens & more..."
              className="w-full pl-10 pr-10 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm rounded-xl border border-transparent focus:border-[#F97316] focus:bg-white dark:focus:bg-slate-900 focus:outline-hidden transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50">
              {suggestions.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => {
                    onSelectProduct(prod);
                    setShowSuggestions(false);
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer border-b border-slate-100 dark:border-slate-800 last:border-none"
                >
                  <img src={prod.images[0]} alt={prod.name} className="w-10 h-10 object-cover rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{prod.name}</h4>
                    <p className="text-xs text-slate-500">{prod.category} · <span className="text-[#F97316] font-semibold">₹{prod.sellingPrice}</span></p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onOpenWishlist}
            className="p-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-colors"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#F97316] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenOrders}
            className="p-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-colors flex items-center gap-1.5 text-xs font-medium"
            title="Track Orders"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="hidden lg:inline">Orders</span>
          </button>

          <button
            onClick={onOpenAdmin}
            className="p-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-colors flex items-center gap-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800"
            title="Admin Dashboard"
          >
            <User className="w-5 h-5 text-[#0F172A] dark:text-[#F97316]" />
            <span className="hidden lg:inline font-semibold">Admin</span>
          </button>

          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 bg-[#0F172A] text-white px-4 py-2.5 rounded-xl hover:bg-[#1E3A8A] transition-colors shadow-md shrink-0"
          >
            <ShoppingBag className="w-5 h-5 text-[#F97316]" />
            <span className="text-xs font-bold hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="bg-[#F97316] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="px-4 pb-3 md:hidden">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search books, stationery & school supplies..."
            className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm rounded-xl border border-transparent focus:border-[#F97316] focus:outline-hidden"
          />
        </div>
      </div>
    </header>
  );
};
