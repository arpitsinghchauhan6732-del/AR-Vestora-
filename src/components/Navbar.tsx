import React from 'react';
import { Book, PenTool, Backpack, Flame, Sparkles, Phone, Info } from 'lucide-react';

interface NavbarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onOpenInfo: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ selectedCategory, onSelectCategory, onOpenInfo }) => {
  const navItems = [
    { name: 'All Products', category: 'All' },
    { name: 'School Textbooks', category: 'School Textbooks', icon: Book },
    { name: 'Competitive Exams', category: 'Competitive Exam Books', icon: Flame },
    { name: 'Novels & Fiction', category: 'Novels & Fiction' },
    { name: 'Notebooks', category: 'Notebooks & Diaries', icon: PenTool },
    { name: 'Pens & Pencils', category: 'Pens & Pencils' },
    { name: 'School Bags', category: 'School Bags & Backpacks', icon: Backpack },
    { name: 'Water Bottles', category: 'Water Bottles & Lunch Boxes' },
  ];

  return (
    <nav className="bg-[#1E3A8A] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between overflow-x-auto py-3 no-scrollbar gap-6">
          <div className="flex items-center gap-2 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = selectedCategory === item.category;
              return (
                <button
                  key={item.name}
                  onClick={() => onSelectCategory(item.category)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#F97316] text-white shadow-sm'
                      : 'text-slate-100 hover:bg-white/10'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-4 shrink-0 text-xs font-medium text-slate-200">
            <button onClick={() => onOpenInfo('about')} className="hover:text-white transition-colors">
              About Us
            </button>
            <button onClick={() => onOpenInfo('contact')} className="hover:text-white transition-colors">
              Contact Support
            </button>
            <button onClick={() => onOpenInfo('faq')} className="hover:text-white transition-colors">
              FAQ
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
