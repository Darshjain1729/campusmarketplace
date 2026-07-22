import React from 'react';
import { Sparkles, Code2, GraduationCap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAFBFC] text-[#1B3A5C] py-10 px-4 sm:px-6 lg:px-8 border-t-2 border-[#C9E2F5] relative overflow-hidden bg-graph-paper">
      {/* Notebook red accent top margin line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#E63946]"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand statement */}
        <div className="space-y-1">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="font-display font-black text-lg text-[#1B3A5C]">CampusCart AI</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#FFD93D] text-[#1B3A5C] border border-[#1B3A5C]/30">
              Notebook Edition
            </span>
          </div>
          <p className="text-xs text-[#1B3A5C]/80 font-bold max-w-sm">
            Empowering students with instant, safe, peer-to-peer campus trading.
          </p>
        </div>

        {/* Exact Prompt Footer text */}
        <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C] text-[#1B3A5C] font-black text-xs sm:text-sm shadow-2xs sticky-note-shadow">
          <Code2 className="w-4 h-4 text-[#E63946] shrink-0" />
          <span>Built live at the VinnovateIT Vibe Coding Workshop</span>
          <Sparkles className="w-4 h-4 text-[#E63946] shrink-0" />
        </div>

        {/* Copyright & Info */}
        <div className="text-xs text-[#1B3A5C]/80 font-bold flex items-center justify-center md:justify-end gap-1.5">
          <GraduationCap className="w-4 h-4 text-[#1B3A5C]" />
          <span>Campus P2P Exchange • {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
};
