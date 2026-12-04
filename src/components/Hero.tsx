import React from 'react';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Award } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onSelectCategory: (cat: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onSelectCategory }) => {
  return (
    <div className="relative bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#0F172A] text-white py-16 lg:py-24 overflow-hidden">
      {/* Background Decorative Graphic */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F97316_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#F97316]/20 border border-[#F97316]/40 px-3 py-1.5 rounded-full text-[#F97316] text-xs font-semibold">
              <span>India's #1 Educational Store</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Everything You Need <br />
              <span className="text-[#F97316]">To Learn & Succeed.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Discover verified School Textbooks, JEE/NEET competitive exam guides, premium Classmate notebooks, backpacks, and school supplies delivered straight to your doorstep across India.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onShopNow}
                className="bg-[#F97316] hover:bg-[#ea580c] text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center gap-2 text-base group"
              >
                <span>Shop Catalog Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onSelectCategory('Competitive Exam Books')}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-4 rounded-xl border border-white/20 transition-all text-base"
              >
                Competitive Exam Prep
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-700/60">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#F97316] shrink-0" />
                <span className="text-xs text-slate-300">Fast Pan-India Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-xs text-slate-300">100% Genuine Products</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#F97316] shrink-0" />
                <span className="text-xs text-slate-300">NCERT & CBSE Aligned</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-xs text-slate-300">Easy 7-Day Returns</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#F97316] to-[#1E3A8A] rounded-2xl blur-lg opacity-40 animate-pulse"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80"
                  alt="Vestora Educational Store"
                  className="w-full h-[380px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <span className="text-[#F97316] text-xs font-bold uppercase tracking-wider">Featured Collection</span>
                  <h3 className="text-xl font-bold text-white">Academic Excellence 2026</h3>
                  <p className="text-xs text-slate-300 mt-1">Up to 30% OFF on school textbook bundles and competitive exam sets.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
