import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Check } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedCheckout: (subtotal: number, discount: number, shippingFee: number, total: number, appliedCoupon: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountAmount: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product?.sellingPrice || 0) * item.quantity, 0);
  const discount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const shippingFee = subtotal >= 499 || subtotal === 0 ? 0 : 49;
  const total = Math.max(0, subtotal - discount + shippingFee);
  const freeShippingThreshold = 499;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setValidatingCoupon(true);
    setCouponError('');

    fetch('/api/coupons/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: couponCode, subtotal })
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setCouponError(data.error);
          setAppliedCoupon(null);
        } else {
          setAppliedCoupon({ code: data.coupon, discountAmount: data.discountAmount });
          setCouponError('');
        }
        setValidatingCoupon(false);
      })
      .catch(err => {
        console.error(err);
        setCouponError('Failed to validate coupon');
        setValidatingCoupon(false);
      });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose}></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-slate-900 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#F97316]" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Shopping Cart ({cartItems.length})</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              <span>
                {subtotal >= 499 ? '🎉 You unlocked Free Delivery!' : `Add ₹${499 - subtotal} more for Free Delivery`}
              </span>
              <span>{Math.round(progressToFreeShipping)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#F97316] transition-all duration-500 rounded-full"
                style={{ width: `${progressToFreeShipping}%` }}
              ></div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">Your cart is empty</h3>
                <p className="text-xs text-slate-500">Explore our books, stationery & school supplies to get started.</p>
                <button
                  onClick={onClose}
                  className="mt-4 bg-[#0F172A] text-white font-bold px-6 py-2.5 rounded-xl text-xs hover:bg-[#1E3A8A]"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const prod = item.product;
                if (!prod) return null;
                return (
                  <div key={item.productId} className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl relative">
                    <img src={prod.images[0]} alt={prod.name} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{prod.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">₹{prod.sellingPrice} each</p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 overflow-hidden">
                          <button
                            onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                            className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                            className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                          ₹{prod.sellingPrice * item.quantity}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.productId)}
                      className="absolute top-3 right-3 text-slate-400 hover:text-rose-500 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer summary & checkout */}
          {cartItems.length > 0 && (
            <div className="border-t border-slate-200 dark:border-slate-800 p-6 space-y-4 bg-slate-50 dark:bg-slate-900">
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute inset-y-0 left-3 my-auto w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon (e.g. VESTORA10)"
                    className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium uppercase"
                  />
                </div>
                <button
                  type="submit"
                  disabled={validatingCoupon}
                  className="bg-[#0F172A] hover:bg-[#1E3A8A] text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  Apply
                </button>
              </form>

              {couponError && <p className="text-xs text-rose-500 font-medium">{couponError}</p>}
              {appliedCoupon && (
                <div className="flex items-center justify-between p-2 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-lg text-xs text-emerald-700 dark:text-emerald-300">
                  <span className="font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Coupon {appliedCoupon.code} applied!
                  </span>
                  <span>-₹{appliedCoupon.discountAmount.toFixed(2)}</span>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900 dark:text-white tabular-nums">₹{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount</span>
                    <span className="font-semibold tabular-nums">-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                    {shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>Final Payable</span>
                  <span className="text-[#F97316] tabular-nums">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => onProceedCheckout(subtotal, discount, shippingFee, total, appliedCoupon?.code || '')}
                className="w-full bg-[#F97316] hover:bg-[#ea580c] text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
