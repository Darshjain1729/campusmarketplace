import React from 'react';
import { Pencil, ShoppingCart, PlusCircle, Compass } from 'lucide-react';

interface HeaderProps {
  onNavigateToForm: () => void;
  onNavigateToListings: () => void;
  totalListingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigateToForm,
  onNavigateToListings,
  totalListingsCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAFBFC]/95 backdrop-blur-md border-b-2 border-[#C9E2F5] px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand logo with pencil-doodle mark on the left */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-[#FFD93D] text-[#1B3A5C] flex items-center justify-center font-bold text-lg shadow-sm border-2 border-[#1B3A5C] group-hover:-rotate-3 transition-transform">
              <Pencil className="w-5 h-5 text-[#1B3A5C] -rotate-12" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-xl text-[#1B3A5C] tracking-tight">
                  CampusCart
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFD93D] text-[#1B3A5C] border border-[#1B3A5C]/30 shadow-2xs">
                  Notebook
                </span>
              </div>
              <p className="text-xs text-[#1B3A5C]/70 font-semibold hidden sm:block font-handwriting">
                peer-to-peer student quad
              </p>
            </div>
          </a>
        </div>

        {/* Live campus status badge in sticky-note style */}
        <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAFBFC] text-[#1B3A5C] text-xs font-bold border-2 border-[#1B3A5C]/20 shadow-2xs">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E63946] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E63946]"></span>
          </span>
          <span>{totalListingsCount} Active Student Listings</span>
        </div>

        {/* Header Action CTAs with Cart Icon on right & notebook-red pill button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateToListings}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#1B3A5C] hover:bg-[#C9E2F5]/30 rounded-full transition-all cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#1B3A5C]" />
            <span className="hidden sm:inline">Browse</span>
          </button>

          <button
            onClick={onNavigateToForm}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-full text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer border-2 border-[#1B3A5C]/20"
          >
            <PlusCircle className="w-4 h-4 text-white" />
            <span>Sell Item</span>
            <ShoppingCart className="w-4 h-4 text-amber-200 ml-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
