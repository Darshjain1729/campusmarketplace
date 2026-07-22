import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Listing } from '../types';
import { MessageSquare, MapPin, Clock, Search, Sparkles, Tag, Pin, Heart, Send, BookOpen, Bike, Laptop, Package, Share2, Check } from 'lucide-react';

interface ListingsSectionProps {
  listings: Listing[];
  onMessageSeller: (listing: Listing) => void;
  newListingId?: string | null;
}

export const ListingsSection: React.FC<ListingsSectionProps> = ({
  listings,
  onMessageSeller,
  newListingId,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'favourites'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Favourites state with localStorage persistence
  const [favourites, setFavourites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('campus_cart_favourites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('campus_cart_favourites', JSON.stringify(favourites));
    } catch (e) {
      console.error('Failed to save favourites to localStorage', e);
    }
  }, [favourites]);

  const toggleFavourite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const handleShare = async (item: Listing, e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}${window.location.pathname}?item=${item.id}#listings-grid`;
    const shareText = `${item.name} — ₹${item.price.toLocaleString('en-IN')}, ${item.condition}. Check it out on Campus Cart: ${shareUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${item.name} on Campus Cart`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 3000);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  
  // Requirement: Animated counter above grid that visibly counts up from 0 to total number of live listings.
  const [displayedCount, setDisplayedCount] = useState(0);

  const targetCount = listings.length;

  useEffect(() => {
    if (targetCount === 0) {
      setDisplayedCount(0);
      return;
    }

    let current = displayedCount;
    if (current > targetCount) {
      setDisplayedCount(targetCount);
      return;
    }

    const interval = setInterval(() => {
      current += 1;
      setDisplayedCount(current);
      if (current >= targetCount) {
        clearInterval(interval);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [targetCount]);

  // Filtered listings by tab, category, and live search input
  const filteredListings = listings.filter((item) => {
    const matchesTab = activeTab === 'all' || favourites.includes(item.id);
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCategory && matchesSearch;
  });

  const categories = ['All', 'Books', 'Cycles', 'Electronics', 'Other'];

  const getConditionBadgeClass = (condition: string) => {
    switch (condition) {
      case 'Like New':
        return 'bg-[#FFD93D] text-[#1B3A5C] border-[#1B3A5C]';
      case 'Good':
        return 'bg-[#C9E2F5] text-[#1B3A5C] border-[#1B3A5C]';
      case 'Fair':
        return 'bg-[#FAFBFC] text-[#1B3A5C] border-[#1B3A5C]';
      default:
        return 'bg-[#FAFBFC] text-[#1B3A5C] border-[#1B3A5C]';
    }
  };

  // Card rotational angles for pinned notebook effect
  const tilts = ['-rotate-1', 'rotate-1', '-rotate-0.5', 'rotate-0.5', '-rotate-1.5'];

  const getCategoryPlaceholderIcon = (category: string) => {
    switch (category) {
      case 'Books':
        return <BookOpen className="w-12 h-12 text-[#1B3A5C]/70 stroke-[2]" />;
      case 'Cycles':
        return <Bike className="w-12 h-12 text-[#1B3A5C]/70 stroke-[2]" />;
      case 'Electronics':
        return <Laptop className="w-12 h-12 text-[#1B3A5C]/70 stroke-[2]" />;
      default:
        return <Package className="w-12 h-12 text-[#1B3A5C]/70 stroke-[2]" />;
    }
  };

  return (
    <section id="listings-grid" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-graph-paper border-b-2 border-[#C9E2F5]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header with "All listings" & "My favourites" Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b-2 border-[#C9E2F5]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E63946] animate-pulse"></span>
              <span className="text-xs font-black uppercase tracking-wider text-[#1B3A5C]">Verified Campus Exchange</span>
            </div>
            
            {/* View Tabs: "All listings" & "My favourites" */}
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <button
                onClick={() => setActiveTab('all')}
                className={`font-display font-extrabold text-2xl sm:text-3xl tracking-tight transition-all cursor-pointer ${
                  activeTab === 'all'
                    ? 'text-[#1B3A5C] underline decoration-[#E63946] decoration-4 underline-offset-4'
                    : 'text-[#1B3A5C]/40 hover:text-[#1B3A5C]'
                }`}
              >
                All listings
              </button>

              <span className="text-2xl text-[#1B3A5C]/30 font-light">/</span>

              <button
                onClick={() => setActiveTab('favourites')}
                className={`px-4 py-1.5 rounded-full text-base sm:text-xl font-black transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'favourites'
                    ? 'bg-[#FFD93D] text-[#1B3A5C] border-2 border-[#1B3A5C] shadow-2xs'
                    : 'bg-[#FAFBFC] text-[#1B3A5C]/60 hover:text-[#1B3A5C] border-2 border-[#1B3A5C]/30'
                }`}
              >
                <Heart className={`w-5 h-5 ${favourites.length > 0 ? 'text-[#E63946] fill-[#E63946]' : 'text-[#1B3A5C]'}`} />
                <span>My favourites</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-black bg-[#E63946] text-white">
                  {favourites.length}
                </span>
              </button>
            </div>
          </div>

          {/* EXACT PROMPT REQUIREMENT: Counter above grid visibly counting up from 0 to total live listings */}
          <div className="flex items-center gap-3 bg-[#FAFBFC] px-4 py-2.5 rounded-2xl border-2 border-[#1B3A5C] shadow-2xs self-start md:self-auto">
            <div className="w-10 h-10 rounded-xl bg-[#E63946] text-white flex items-center justify-center font-mono font-black text-xl shadow-2xs">
              {displayedCount}
            </div>
            <div>
              <p className="text-[11px] font-black text-[#1B3A5C]/70 uppercase tracking-wider">Live Counter</p>
              <p className="text-xs font-black text-[#1B3A5C]">
                {displayedCount === 1 ? '1 item listed' : `${displayedCount} items listed`}
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar & Category Filter Chips */}
        <div className="flex flex-col items-center gap-4 mb-10 max-w-2xl mx-auto w-full">
          {/* 1. Search Bar: Paper-white pill shape matching the theme */}
          <div className="relative w-full">
            <Search className="w-5 h-5 text-[#1B3A5C] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for books, cycles, electronics…"
              className="w-full pl-12 pr-4 py-3.5 rounded-full border-2 border-[#1B3A5C] bg-[#FAFBFC] text-sm font-bold text-[#1B3A5C] placeholder-[#1B3A5C]/50 focus:outline-none focus:ring-2 focus:ring-[#E63946] shadow-2xs transition-all"
            />
          </div>

          {/* 2. Category Filter Chips directly below search bar */}
          <div className="flex items-center justify-center gap-2 flex-wrap w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer shadow-2xs ${
                  selectedCategory === cat
                    ? 'bg-[#E63946] text-white border-2 border-[#E63946]'
                    : 'bg-[#FAFBFC] text-[#1B3A5C] border-2 border-[#1B3A5C]/40 hover:bg-[#FFD93D]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Empty Search / Filter / Favourites State */}
        {filteredListings.length === 0 && (
          <div className="text-center py-16 bg-[#FAFBFC] rounded-2xl border-2 border-dashed border-[#1B3A5C]/40 p-8 max-w-md mx-auto shadow-2xs">
            {activeTab === 'favourites' ? (
              <>
                <Heart className="w-10 h-10 text-[#E63946] mx-auto mb-3" />
                <h3 className="font-black text-[#1B3A5C] text-lg">No favourites yet</h3>
                <p className="text-xs font-semibold text-[#1B3A5C]/80 mt-1 mb-4">
                  Tap the heart icon on any listing card to save it to your favourites list.
                </p>
                <button
                  onClick={() => setActiveTab('all')}
                  className="px-5 py-2.5 rounded-full bg-[#E63946] text-white font-extrabold text-xs cursor-pointer border-2 border-[#1B3A5C]/20 shadow-2xs"
                >
                  Browse All Listings
                </button>
              </>
            ) : (
              <>
                <Tag className="w-10 h-10 text-[#1B3A5C]/50 mx-auto mb-3" />
                <h3 className="font-black text-[#1B3A5C] text-lg">No listings found</h3>
                <p className="text-xs font-semibold text-[#1B3A5C]/80 mt-1 mb-4">
                  Try adjusting your category filter or search terms.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#E63946] text-white font-extrabold text-xs cursor-pointer border-2 border-[#1B3A5C]/20 shadow-2xs"
                >
                  Reset Filters
                </button>
              </>
            )}
          </div>
        )}

        {/* Listings Cards Grid - Pinned Index Card Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredListings.map((item, idx) => {
              const isNewlyAdded = item.id === newListingId || item.isNew;
              const isFav = favourites.includes(item.id);
              const tiltClass = tilts[idx % tilts.length];

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`bg-[#FAFBFC] rounded-2xl border-2 border-[#1B3A5C] transition-all duration-300 hover:shadow-xl flex flex-col justify-between overflow-hidden relative group transform ${tiltClass} hover:rotate-0 hover:-translate-y-1 ${
                    isNewlyAdded
                      ? 'ring-4 ring-[#E63946]/40 shadow-xl'
                      : 'shadow-md'
                  }`}
                >
                  {/* Decorative Pin at top center */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 text-[#E63946] drop-shadow-xs">
                    <Pin className="w-5 h-5 fill-[#E63946] text-[#1B3A5C]" />
                  </div>

                  {/* Newly added banner ribbon */}
                  {isNewlyAdded && (
                    <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#E63946] text-white font-black text-[11px] flex items-center gap-1 shadow-md animate-bounce border border-[#1B3A5C]">
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                      <span>JUST ADDED</span>
                    </div>
                  )}

                  {/* Card Image Header */}
                  <div>
                    <div className="relative h-48 sm:h-52 w-full bg-[#C9E2F5]/30 overflow-hidden border-b-2 border-[#1B3A5C]">
                      {item.isUploading ? (
                        <div className="w-full h-full bg-[#FAFBFC] flex flex-col items-center justify-center gap-2 p-4 text-center">
                          <Send className="w-8 h-8 text-[#E63946] animate-bounce" />
                          <span className="text-xs font-black text-[#1B3A5C]">Uploading to Firestore…</span>
                        </div>
                      ) : (item.imageBase64 || item.imageUrl) ? (
                        <img
                          src={item.imageBase64 || item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#FFD93D]/25 bg-graph-paper flex flex-col items-center justify-center gap-2 p-4">
                          {getCategoryPlaceholderIcon(item.category)}
                          <span className="text-[10px] font-black uppercase tracking-wider text-[#1B3A5C]/70">
                            {item.category} Placeholder
                          </span>
                        </div>
                      )}

                      {/* Top Right Condition Badge, Heart Button, & Share Paper-Plane Button */}
                      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                        <span className={`px-3 py-1 rounded-full text-[11px] font-black border-2 shadow-2xs ${getConditionBadgeClass(item.condition)}`}>
                          {item.condition}
                        </span>

                        {/* Share Paper-Plane Button */}
                        <button
                          type="button"
                          onClick={(e) => handleShare(item, e)}
                          title="Share listing"
                          className="w-8 h-8 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C] flex items-center justify-center hover:bg-[#FFD93D] hover:scale-110 active:scale-95 transition-all shadow-md cursor-pointer text-[#1B3A5C]"
                        >
                          {copiedId === item.id ? (
                            <Check className="w-4 h-4 text-emerald-600 font-extrabold" />
                          ) : (
                            <Send className="w-3.5 h-3.5 text-[#E63946]" />
                          )}
                        </button>

                        {/* Heart / Favourite Icon (Hand-drawn doodle style) */}
                        <button
                          type="button"
                          onClick={(e) => toggleFavourite(item.id, e)}
                          title={isFav ? 'Remove from favourites' : 'Add to favourites'}
                          className="w-8 h-8 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C] flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-md cursor-pointer group/heart"
                        >
                          <Heart
                            className={`w-4 h-4 transition-colors ${
                              isFav
                                ? 'text-[#E63946] fill-[#E63946]'
                                : 'text-[#1B3A5C] group-hover/heart:text-[#E63946] fill-none'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Toast notification when share link copied to clipboard */}
                      {copiedId === item.id && (
                        <div className="absolute top-14 right-3 z-20 bg-[#1B3A5C] text-white px-3 py-1.5 rounded-xl text-[11px] font-black shadow-lg border border-[#FFD93D] animate-fadeIn flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#FFD93D]" />
                          <span>Copied to clipboard!</span>
                        </div>
                      )}


                      {/* Sticky-Note-Yellow Category Tag in corner with ink-navy text */}
                      <div className="absolute bottom-3 left-3 z-10">
                        <span className="px-3 py-1 rounded-md text-xs font-black bg-[#FFD93D] text-[#1B3A5C] border-2 border-[#1B3A5C] shadow-2xs sticky-note-shadow inline-block transform -rotate-1">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-5">
                      {/* Price in Notebook-Red */}
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="font-display font-black text-2xl text-[#E63946] tracking-tight">
                          ₹{item.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[11px] text-[#1B3A5C]/70 font-bold flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#1B3A5C]" />
                          {item.timeAgo}
                        </span>
                      </div>

                      {/* Item Name */}
                      <h3 className="font-extrabold text-[#1B3A5C] text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#E63946] transition-colors">
                        {item.name}
                      </h3>

                      {/* Short Description */}
                      <p className="text-[#1B3A5C] font-semibold text-xs leading-relaxed line-clamp-3 mb-4">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer with Seller details & CTA */}
                  <div className="px-5 pb-5 pt-3 border-t-2 border-[#C9E2F5] bg-[#FAFBFC] mt-auto flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs text-[#1B3A5C] font-bold">
                      <span className="font-extrabold text-[#1B3A5C] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#E63946]"></span>
                        {item.sellerName || 'Verified Student'}
                      </span>
                      {item.sellerHostel && (
                        <span className="text-[11px] text-[#1B3A5C]/80 flex items-center gap-0.5 font-bold">
                          <MapPin className="w-3 h-3 text-[#1B3A5C]" />
                          {item.sellerHostel}
                        </span>
                      )}
                    </div>

                    {/* Action buttons: "Message seller" and "Share" */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onMessageSeller(item)}
                        className="flex-1 py-3 px-4 rounded-full bg-[#E63946] hover:bg-[#d62839] active:bg-[#c1121f] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-2xs hover:shadow transition-all cursor-pointer border-2 border-[#1B3A5C]/20 hover:-translate-y-0.5 active:translate-y-0"
                      >
                        <MessageSquare className="w-4 h-4 text-white" />
                        <span>Message seller</span>
                      </button>

                      <button
                        onClick={(e) => handleShare(item, e)}
                        title="Share listing"
                        className="py-3 px-3.5 rounded-full bg-[#FAFBFC] hover:bg-[#FFD93D] active:bg-[#FFD93D] text-[#1B3A5C] font-extrabold text-xs flex items-center justify-center gap-1.5 border-2 border-[#1B3A5C] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shrink-0"
                      >
                        <Send className="w-4 h-4 text-[#E63946]" />
                        <span className="hidden sm:inline">Share</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

