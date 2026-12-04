import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, ShieldCheck, CreditCard, Truck, MapPin, CheckCircle2 } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  appliedCoupon: string;
  onOrderSuccess: (order: any) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  discount,
  shippingFee,
  total,
  appliedCoupon,
  onOrderSuccess
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Razorpay'>('COD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPincode(val);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(val);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address || !city || !pincode) {
      setError('Please fill in all required delivery fields.');
      return;
    }
    if (phone.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (pincode.length !== 6) {
      setError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setError('');
    setLoading(true);

    const orderPayload = {
      customerName,
      phone,
      email,
      address,
      city,
      state,
      pincode,
      landmark,
      items: cartItems.map(i => ({
        productId: i.productId,
        name: i.product?.name || '',
        price: i.product?.sellingPrice || 0,
        quantity: i.quantity,
        image: i.product?.images[0] || ''
      })),
      subtotal,
      shippingFee,
      discount,
      total,
      paymentMethod
    };

    if (paymentMethod === 'Razorpay') {
      // Simulate Razorpay payment order
      fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total })
      })
        .then(res => res.json())
        .then(rzpOrder => {
          // Verify payment simulation
          return fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ razorpay_order_id: rzpOrder.id, razorpay_payment_id: `pay_${Date.now()}` })
          });
        })
        .then(res => res.json())
        .then(() => {
          // Now place order
          return fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderPayload)
          });
        })
        .then(res => res.json())
        .then(data => {
          setLoading(false);
          if (data.error) {
            setError(data.error);
          } else {
            onOrderSuccess(data.order);
          }
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
          setError('Payment processing failed. Please try COD.');
        });
    } else {
      // Cash on Delivery
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      })
        .then(res => res.json())
        .then(data => {
          setLoading(false);
          if (data.error) {
            setError(data.error);
          } else {
            onOrderSuccess(data.order);
          }
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
          setError('Order placement failed. Please try again.');
        });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 relative">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#F97316]" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Secure Indian Checkout</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-semibold">
              {error}
            </div>
          )}

          {/* Contact & Delivery Details */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#F97316]" /> 1. Delivery Address & Contact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Mobile Number *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-xs font-bold text-slate-400">+91</span>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="9876543210"
                    className="w-full pl-12 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Email (Optional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">House No, Building & Street Address *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat 402, Sunshine Apartments, MG Road"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">City / Town *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Bengaluru"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">State *</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                >
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Other">Other State</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">PIN Code (6 digits) *</label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={handlePincodeChange}
                  placeholder="560001"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Landmark (Optional)</label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="Near Metro Station"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#F97316]" /> 2. Payment Method
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                onClick={() => setPaymentMethod('COD')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${
                  paymentMethod === 'COD'
                    ? 'border-[#F97316] bg-[#F97316]/5'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'COD' ? 'border-[#F97316] bg-[#F97316]' : 'border-slate-400'}`}>
                  {paymentMethod === 'COD' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Cash on Delivery (COD)</h4>
                  <p className="text-xs text-slate-500">Pay cash upon delivery at your doorstep.</p>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod('Razorpay')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${
                  paymentMethod === 'Razorpay'
                    ? 'border-[#F97316] bg-[#F97316]/5'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'Razorpay' ? 'border-[#F97316] bg-[#F97316]' : 'border-slate-400'}`}>
                  {paymentMethod === 'Razorpay' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Razorpay (UPI / Cards / NetBanking)</h4>
                  <p className="text-xs text-slate-500">Instant secure online payment gateway.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Final Summary & Submit */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl space-y-2">
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>Items Total</span>
              <span className="font-bold tabular-nums">₹{subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-xs text-emerald-600">
                <span>Coupon Discount ({appliedCoupon})</span>
                <span className="font-bold tabular-nums">-₹{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>Shipping Fee</span>
              <span className="font-bold tabular-nums">{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
              <span>Total Payable Amount</span>
              <span className="text-[#F97316] tabular-nums">₹{total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F97316] hover:bg-[#ea580c] text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base"
          >
            {loading ? 'Processing Order...' : `Place Order (₹${total.toFixed(2)})`}
          </button>
        </form>
      </div>
    </div>
  );
};
