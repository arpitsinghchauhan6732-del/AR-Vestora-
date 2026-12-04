import React, { useState, useEffect } from 'react';
import { X, Package, Clock, CheckCircle2, Truck, ShieldCheck, AlertCircle } from 'lucide-react';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({ isOpen, onClose }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetch('/api/orders')
        .then(res => res.json())
        .then(data => {
          setOrders(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 relative">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-[#F97316]" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Customer Order History & Tracking</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map(n => (
                <div key={n} className="h-40 bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Package className="w-16 h-16 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800 dark:text-white">No orders placed yet</h3>
              <p className="text-xs text-slate-500">Your recent orders and tracking timelines will appear here.</p>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.id} className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <span className="text-xs font-bold text-[#F97316]">Order ID: {order.id}</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{order.customerName} ({order.phone})</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-full">
                      {order.status}
                    </span>
                    <span className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {order.items.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-xl shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.name}</h5>
                        <p className="text-[11px] text-slate-500">Qty: {item.quantity} · ₹{item.price} each</p>
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Tracking Timeline */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">Order Tracking Status</h5>
                  <div className="space-y-2">
                    {order.trackingHistory?.map((hist: any, hIdx: number) => (
                      <div key={hIdx} className="flex items-center gap-3 text-xs">
                        <div className="w-4 h-4 rounded-full bg-[#F97316] flex items-center justify-center shrink-0">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{hist.status}</span>
                        <span className="text-slate-400 ml-auto">{new Date(hist.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div className="text-xs text-slate-500">
                    Payment: <strong className="text-slate-800 dark:text-slate-200">{order.paymentMethod} ({order.paymentStatus})</strong>
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Total: <span className="text-[#F97316] tabular-nums">₹{order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
