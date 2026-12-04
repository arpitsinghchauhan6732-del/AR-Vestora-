import React from 'react';
import { X, ShieldCheck, Mail, Phone, MapPin, HelpCircle, BookOpen } from 'lucide-react';

interface TrustPagesProps {
  page: string;
  onClose: () => void;
}

export const TrustPages: React.FC<TrustPagesProps> = ({ page, onClose }) => {
  const getTitle = () => {
    switch (page) {
      case 'about': return 'About Vestora';
      case 'contact': return 'Contact Customer Support';
      case 'privacy': return 'Privacy Policy';
      case 'terms': return 'Terms and Conditions';
      case 'shipping': return 'Shipping & Delivery Policy';
      case 'return': return 'Return & Refund Policy';
      case 'faq': return 'Frequently Asked Questions (FAQ)';
      default: return 'Vestora Information';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 relative">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#F97316]" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{getTitle()}</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {page === 'about' && (
            <>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Everything You Need to Learn.</h3>
              <p>VESTORA is India's premier educational e-commerce platform specializing in verified school textbooks, college reference books, competitive exam guides (JEE, NEET, UPSC), premium Classmate stationery, notebooks, school bags, and durable water bottles.</p>
              <p>Founded with a commitment to academic excellence and student empowerment, Vestora ensures every book and stationery item delivered to students meets strict publishing quality standards.</p>
            </>
          )}

          {page === 'contact' && (
            <div className="space-y-4">
              <p>We are here to assist students, parents, and schools across India.</p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <Phone className="w-5 h-5 text-[#F97316]" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">Customer Support Helpline</h4>
                    <p className="text-xs text-slate-500">+91 (080) 4589-VESTORA / Mon-Sat (9 AM - 7 PM)</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <Mail className="w-5 h-5 text-[#F97316]" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">Email Assistance</h4>
                    <p className="text-xs text-slate-500">support@vestora-india.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <MapPin className="w-5 h-5 text-[#F97316]" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">Headquarters</h4>
                    <p className="text-xs text-slate-500">Vestora Logistics & Fulfillment Hub, MG Road, Bengaluru, Karnataka - 560001</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {page === 'shipping' && (
            <>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Fast Pan-India Delivery</h3>
              <p>We dispatch all orders within 24 hours through trusted courier partners (Shiprocket network). Standard delivery takes 3 to 5 business days across major cities and towns in India.</p>
              <p>Enjoy <strong className="text-[#F97316]">FREE delivery</strong> on all orders above ₹499.</p>
            </>
          )}

          {page === 'return' && (
            <>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">7-Day Easy Returns</h3>
              <p>If you receive damaged, defective, or incorrect books or stationery, you are eligible for a 100% refund or replacement within 7 days of delivery.</p>
              <p>Refunds are processed back to your original payment method or bank account within 3-5 business days upon item inspection.</p>
            </>
          )}

          {page === 'faq' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">Q: Are all school textbooks official and CBSE aligned?</h4>
                <p className="text-xs text-slate-500 mt-1">A: Yes! 100% of our school textbooks are official NCERT and trusted academic publisher prints.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">Q: Is Cash on Delivery (COD) available for my PIN code?</h4>
                <p className="text-xs text-slate-500 mt-1">A: COD is available across over 25,000 PIN codes in India. You can verify at checkout.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">Q: How do I track my order delivery?</h4>
                <p className="text-xs text-slate-500 mt-1">A: Click on the 'Orders' icon in the top header to view real-time tracking statuses.</p>
              </div>
            </div>
          )}

          {['privacy', 'terms'].includes(page) && (
            <>
              <p>Vestora is committed to protecting your personal data and privacy in accordance with Indian information technology regulations. All transactions are securely encrypted.</p>
              <p>By using Vestora, you agree to fair usage policies and secure payment verification standards.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
