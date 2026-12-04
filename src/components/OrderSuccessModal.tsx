import React from 'react';
import { CheckCircle2, Package, ArrowRight, Home } from 'lucide-react';

interface OrderSuccessModalProps {
  order: any;
  onClose: () => void;
  onViewOrders: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, onClose, onViewOrders }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-8 text-center shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">Order Placed Successfully!</span>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">Thank You, {order.customerName}!</h2>
          <p className="text-xs text-slate-500 mt-1">Your order ID is <strong className="text-slate-800 dark:text-slate-200">{order.id}</strong></p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl text-left space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">Payment Method:</span>
            <span className="font-bold text-slate-900 dark:text-white">{order.paymentMethod} ({order.paymentStatus})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Delivery Address:</span>
            <span className="font-medium text-slate-900 dark:text-white text-right max-w-[220px] truncate">{order.address}, {order.city} - {order.pincode}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700 font-bold text-sm">
            <span>Total Paid / Payable:</span>
            <span className="text-[#F97316]">₹{order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              onClose();
              onViewOrders();
            }}
            className="flex-1 bg-[#0F172A] hover:bg-[#1E3A8A] text-white font-bold py-3.5 rounded-xl transition-colors text-xs flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4 text-[#F97316]" />
            <span>Track Order Status</span>
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-3.5 rounded-xl transition-colors text-xs flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
        </div>
      </div>
    </div>
  );
};
