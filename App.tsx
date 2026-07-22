import React from 'react';
import { ArrowDownRight, Tag, ShieldCheck, Sparkles, BookOpen, Bike, Laptop, Check } from 'lucide-react';

interface HeroSectionProps {
  onBrowseClick: () => void;
  onSellClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBrowseClick, onSellClick }) => {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C9E2F5] bg-graph-paper">
      {/* Decorative top bookmark tab */}
      <div className="absolute top-0 right-10 w-9 h-16 bg-[#E63946] rounded-b-xl shadow-md hidden sm:block z-10 border-b-2 border-x-2 border-[#1B3A5C]">
        <div className="text-center pt-2 text-[10px] font-black text-white uppercase tracking-widest rotate-90 origin-center whitespace-nowrap">
          CAMPUS NOTEBOOK
        </div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Notebook stamp badge header */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFD93D] text-[#1B3A5C] text-xs font-black tracking-wide uppercase shadow-2xs mb-6 border-2 border-[#1B3A5C]">
          <Sparkles className="w-3.5 h-3.5 text-[#1B3A5C]" />
          <span>Student Peer-To-Peer Marketplace</span>
        </div>

        {/* Hero Title & Scattered Sticky Notes Grid Container */}
        <div className="relative">
          {/* Scattered Sticky Note 1 - Top Right */}
          <div className="absolute -top-4 right-0 sm:right-12 md:right-24 z-20 transform rotate-3 hover:rotate-0 transition-transform duration-300 hidden sm:block">
            <div className="bg-[#FFD93D] text-[#1B3A5C] font-handwriting font-bold text-sm px-3.5 py-1.5 rounded-lg border-2 border-[#1B3A5C] sticky-note-shadow flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E63946]"></span>
              <span>2nd-hand ✓</span>
            </div>
          </div>

          {/* Scattered Sticky Note 2 - Mid Right */}
          <div className="absolute top-24 right-4 md:-right-4 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-300 hidden md:block">
            <div className="bg-[#FFD93D] text-[#1B3A5C] font-handwriting font-bold text-sm px-3.5 py-1.5 rounded-lg border-2 border-[#1B3A5C] sticky-note-shadow flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1B3A5C]"></span>
              <span>No fees</span>
            </div>
          </div>

          {/* Scattered Sticky Note 3 - Lower Floating */}
          <div className="absolute top-44 right-20 md:right-32 z-20 transform rotate-6 hover:rotate-0 transition-transform duration-300 hidden lg:block">
            <div className="bg-[#FFD93D] text-[#1B3A5C] font-handwriting font-bold text-sm px-3.5 py-1.5 rounded-lg border-2 border-[#1B3A5C] sticky-note-shadow flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E63946]"></span>
              <span>Same day pickup</span>
            </div>
          </div>

          {/* Hero Title - Exact Prompt Headline */}
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-[#1B3A5C] tracking-tight leading-[1.08] mb-6">
            Sell it. Find it. <br />
            <span className="relative inline-block text-[#1B3A5C] mt-1">
              Campus only.
              {/* Hand-drawn red marker stroke underline */}
              <svg className="absolute -bottom-2.5 left-0 w-full h-4 text-[#E63946]" viewBox="0 0 240 12" fill="none" preserveAspectRatio="none">
                <path d="M2 8C50 3 150 2 238 9" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          {/* Mobile visible sticky note pills */}
          <div className="flex sm:hidden flex-wrap gap-2 mb-6">
            <span className="bg-[#FFD93D] text-[#1B3A5C] font-handwriting font-bold text-xs px-2.5 py-1 rounded-md border border-[#1B3A5C] shadow-2xs -rotate-1">
              2nd-hand ✓
            </span>
            <span className="bg-[#FFD93D] text-[#1B3A5C] font-handwriting font-bold text-xs px-2.5 py-1 rounded-md border border-[#1B3A5C] shadow-2xs rotate-2">
              No fees
            </span>
            <span className="bg-[#FFD93D] text-[#1B3A5C] font-handwriting font-bold text-xs px-2.5 py-1 rounded-md border border-[#1B3A5C] shadow-2xs -rotate-2">
              Same day pickup
            </span>
          </div>

          {/* One-line Subheading - Prompt requirement */}
          <p className="text-base sm:text-lg md:text-xl text-[#1B3A5C] font-semibold max-w-2xl leading-relaxed mb-8">
            The verified peer-to-peer student exchange for textbooks, cycles, lab gear, and dorm essentials right inside your hostel quad.
          </p>

          {/* CTA Button Group - Primary notebook-red pill button with lift */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 max-w-md">
            {/* Exact Prompt CTA button: "Browse listings" - Pill-shaped notebook-red */}
            <button
              onClick={onBrowseClick}
              className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#E63946] hover:bg-[#d62839] text-white font-extrabold text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all group cursor-pointer border-2 border-[#1B3A5C]/20"
            >
              <span>Browse listings</span>
              <ArrowDownRight className="w-5 h-5 text-white group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={onSellClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#FAFBFC] hover:bg-[#FFD93D] text-[#1B3A5C] font-extrabold text-base border-2 border-[#1B3A5C] shadow-2xs hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Tag className="w-4 h-4 text-[#1B3A5C]" />
              <span>Post a Listing</span>
            </button>
          </div>
        </div>

        {/* Category Fast Badges with Notebook styling */}
        <div className="mt-12 pt-6 border-t-2 border-[#C9E2F5] flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#1B3A5C] font-bold">
          <span className="text-[#1B3A5C]/80 font-black uppercase text-[11px] tracking-wider mr-1">
            Quick Categories:
          </span>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C]/20 text-[#1B3A5C] font-extrabold shadow-2xs">
            <BookOpen className="w-4 h-4 text-[#E63946]" /> Books & Notes
          </span>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C]/20 text-[#1B3A5C] font-extrabold shadow-2xs">
            <Bike className="w-4 h-4 text-[#E63946]" /> Cycles & Rides
          </span>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C]/20 text-[#1B3A5C] font-extrabold shadow-2xs">
            <Laptop className="w-4 h-4 text-[#E63946]" /> Electronics & Calculators
          </span>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[#1B3A5C] font-bold">
            <ShieldCheck className="w-4 h-4 text-[#E63946]" /> 100% Student Verified
          </span>
        </div>
      </div>
    </section>
  );
};
