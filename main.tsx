import React, { useState, useRef } from 'react';
import { Category, Condition, NewListingFormData } from '../types';
import { PlusCircle, Tag, CheckCircle2, BookOpen, Bike, Laptop, MoreHorizontal, Scissors, Upload, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import { compressImageToBase64 } from '../utils/imageCompressor';

interface SellFormSectionProps {
  onSubmitListing: (data: NewListingFormData) => void;
}

export const SellFormSection: React.FC<SellFormSectionProps> = ({ onSubmitListing }) => {
  const [formData, setFormData] = useState<NewListingFormData>({
    name: '',
    category: 'Books',
    price: '',
    condition: 'Like New',
    description: '',
    sellerName: '',
    sellerHostel: '',
    imageBase64: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof NewListingFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [successToast, setSuccessToast] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories: { label: Category; icon: React.FC<{ className?: string }> }[] = [
    { label: 'Books', icon: BookOpen },
    { label: 'Cycles', icon: Bike },
    { label: 'Electronics', icon: Laptop },
    { label: 'Other', icon: MoreHorizontal },
  ];

  const conditions: Condition[] = ['Like New', 'Good', 'Fair'];

  const validate = () => {
    const newErrors: Partial<Record<keyof NewListingFormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Item name is required';
    if (!formData.price.trim() || isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Enter a valid price in rupees';
    }
    if (!formData.description.trim()) newErrors.description = 'Short description is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsCompressing(true);
      const base64 = await compressImageToBase64(file);
      setFormData((prev) => ({ ...prev, imageBase64: base64 }));
    } catch (err) {
      console.error('Failed to compress image:', err);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, imageBase64: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      onSubmitListing(formData);
      setIsSubmitting(false);
      setSuccessToast(true);

      setFormData({
        name: '',
        category: 'Books',
        price: '',
        condition: 'Like New',
        description: '',
        sellerName: '',
        sellerHostel: '',
        imageBase64: '',
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      setTimeout(() => setSuccessToast(false), 3500);
    }, 250);
  };

  return (
    <section id="sell-form" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C9E2F5] bg-graph-paper">
      <div className="max-w-3xl mx-auto">
        {/* Paper-white card with thin dashed cut-out coupon border floating over graph paper */}
        <div className="bg-[#FAFBFC] border-2 border-dashed border-[#1B3A5C]/40 rounded-2xl p-7 sm:p-10 shadow-md relative">
          {/* Scissors cut-out icon in corner */}
          <div className="absolute -top-3.5 right-8 bg-[#FFD93D] text-[#1B3A5C] px-2.5 py-0.5 rounded-md border border-[#1B3A5C] text-[11px] font-bold flex items-center gap-1 shadow-2xs">
            <Scissors className="w-3 h-3 text-[#1B3A5C]" />
            <span>CAMPUS LISTING VOUCHER</span>
          </div>

          <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b-2 border-[#C9E2F5]">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1B3A5C] tracking-tight flex items-center gap-2.5">
                <span>Sell an Item</span>
                <span className="inline-block px-3 py-0.5 rounded-full text-xs font-black bg-[#FFD93D] text-[#1B3A5C] border border-[#1B3A5C]/40">
                  Zero Fees
                </span>
              </h2>
              <p className="text-[#1B3A5C] text-sm font-semibold mt-1">
                Post your item instantly to the live student feed. High contrast, instant visibility.
              </p>
            </div>
            <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-[#FFD93D] border-2 border-[#1B3A5C] text-[#1B3A5C] items-center justify-center shadow-2xs">
              <Tag className="w-6 h-6 text-[#1B3A5C]" />
            </div>
          </div>

          {/* Success Banner */}
          {successToast && (
            <div className="mb-6 p-4 rounded-2xl bg-[#FFD93D] border-2 border-[#1B3A5C] text-[#1B3A5C] flex items-start gap-3 animate-fadeIn shadow-2xs">
              <CheckCircle2 className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-sm">Listing published successfully!</p>
                <p className="text-xs font-bold text-[#1B3A5C] mt-0.5">
                  Your item was added to the top of the campus feed. Check it out below!
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Item Name */}
            <div>
              <label htmlFor="item-name-input" className="block text-sm font-black text-[#1B3A5C] mb-2">
                Item Name <span className="text-[#E63946]">*</span>
              </label>
              <input
                id="item-name-input"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Mechanics Lab Coat (Size L) or Logisys Keyboard"
                className={`w-full px-4 py-3.5 rounded-2xl border-2 ${
                  errors.name ? 'border-[#E63946] bg-red-50/40' : 'border-[#1B3A5C]/30 bg-[#FAFBFC]'
                } text-[#1B3A5C] font-bold text-sm placeholder-[#1B3A5C]/40 focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-[#E63946] transition-all shadow-2xs`}
              />
              {errors.name && <p className="text-[#E63946] text-xs font-extrabold mt-1">{errors.name}</p>}
            </div>

            {/* 2. Category Chips: Tappable pill chips with ink-navy outline, filling notebook-red when selected */}
            <div>
              <label className="block text-sm font-black text-[#1B3A5C] mb-2">
                Category <span className="text-[#E63946]">*</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isSelected = formData.category === cat.label;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => setFormData({ ...formData, category: cat.label })}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 text-xs font-extrabold transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5 ${
                        isSelected
                          ? 'bg-[#E63946] text-white border-[#E63946] ring-2 ring-[#E63946]/30'
                          : 'bg-[#FAFBFC] text-[#1B3A5C] border-[#1B3A5C] hover:bg-[#FFD93D]/30'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#1B3A5C]'}`} />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Price in Rupees & 4. Condition */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Price in Rupees */}
              <div>
                <label htmlFor="price-input" className="block text-sm font-black text-[#1B3A5C] mb-2">
                  Price (in Rupees ₹) <span className="text-[#E63946]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#1B3A5C] font-black text-base">
                    ₹
                  </div>
                  <input
                    id="price-input"
                    type="number"
                    min="1"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="450"
                    className={`w-full pl-9 pr-4 py-3.5 rounded-2xl border-2 ${
                      errors.price ? 'border-[#E63946] bg-red-50/40' : 'border-[#1B3A5C]/30 bg-[#FAFBFC]'
                    } text-[#1B3A5C] font-bold text-sm placeholder-[#1B3A5C]/40 focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-[#E63946] transition-all shadow-2xs`}
                  />
                </div>
                {errors.price && <p className="text-[#E63946] text-xs font-extrabold mt-1">{errors.price}</p>}
              </div>

              {/* Condition Chips: Tappable pill chips with ink-navy outline, selected chip filling notebook-red */}
              <div>
                <label className="block text-sm font-black text-[#1B3A5C] mb-2">
                  Condition <span className="text-[#E63946]">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {conditions.map((cond) => {
                    const isSelected = formData.condition === cond;
                    return (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => setFormData({ ...formData, condition: cond })}
                        className={`flex-1 min-w-[90px] py-2.5 px-3 rounded-full border-2 text-xs font-extrabold transition-all text-center cursor-pointer shadow-2xs hover:-translate-y-0.5 ${
                          isSelected
                            ? 'bg-[#E63946] text-white border-[#E63946] ring-2 ring-[#E63946]/30'
                            : 'bg-[#FAFBFC] text-[#1B3A5C] border-[#1B3A5C] hover:bg-[#FFD93D]/30'
                        }`}
                      >
                        {cond}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 5. Short Description */}
            <div>
              <label htmlFor="short-desc-input" className="block text-sm font-black text-[#1B3A5C] mb-2">
                Short Description <span className="text-[#E63946]">*</span>
              </label>
              <textarea
                id="short-desc-input"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe key features, edition year, accessories included, or reason for selling..."
                className={`w-full px-4 py-3.5 rounded-2xl border-2 ${
                  errors.description ? 'border-[#E63946] bg-red-50/40' : 'border-[#1B3A5C]/30 bg-[#FAFBFC]'
                } text-[#1B3A5C] font-bold text-sm placeholder-[#1B3A5C]/40 focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-[#E63946] transition-all shadow-2xs`}
              />
              {errors.description && <p className="text-[#E63946] text-xs font-extrabold mt-1">{errors.description}</p>}
            </div>

            {/* 6. Photo Upload (Compressed client-side to base64) */}
            <div>
              <label className="block text-sm font-black text-[#1B3A5C] mb-2 flex items-center justify-between">
                <span>Item Photo (Optional)</span>
                <span className="text-xs font-bold text-[#1B3A5C]/60">Auto-compressed client-side</span>
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="hidden"
                id="photo-file-input"
              />

              {isCompressing ? (
                <div className="w-full py-8 px-4 rounded-2xl border-2 border-dashed border-[#1B3A5C]/40 bg-[#FAFBFC] flex flex-col items-center justify-center text-center">
                  <Loader2 className="w-8 h-8 text-[#E63946] animate-spin mb-2" />
                  <p className="text-xs font-black text-[#1B3A5C]">Compressing image client-side...</p>
                  <p className="text-[11px] font-bold text-[#1B3A5C]/60">Optimizing for instant Firestore real-time sync</p>
                </div>
              ) : formData.imageBase64 ? (
                <div className="relative rounded-2xl border-2 border-[#1B3A5C] overflow-hidden bg-[#FAFBFC] p-2 flex items-center gap-4">
                  <img
                    src={formData.imageBase64}
                    alt="Preview"
                    className="w-20 h-20 rounded-xl object-cover border border-[#1B3A5C]/30"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-black text-[#1B3A5C] truncate">Photo selected & compressed!</p>
                    <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Ready for Firestore upload
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="p-2 rounded-full bg-[#E63946] text-white hover:bg-[#d62839] cursor-pointer mr-2 border border-[#1B3A5C]/30"
                    title="Remove photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="photo-file-input"
                  className="w-full py-6 px-4 rounded-2xl border-2 border-dashed border-[#1B3A5C]/40 hover:border-[#1B3A5C] bg-[#FAFBFC] hover:bg-[#FFD93D]/20 transition-all flex flex-col items-center justify-center cursor-pointer group"
                >
                  <Upload className="w-8 h-8 text-[#1B3A5C]/60 group-hover:text-[#E63946] group-hover:scale-110 transition-all mb-2" />
                  <p className="text-xs font-black text-[#1B3A5C]">Click or tap to upload a photo</p>
                  <p className="text-[11px] font-bold text-[#1B3A5C]/60">PNG, JPG or WebP (Auto-compressed for Firestore)</p>
                </label>
              )}
            </div>

            {/* Seller Contact Info */}
            <div className="p-4 rounded-2xl bg-[#C9E2F5]/25 border-2 border-[#1B3A5C]/20 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label htmlFor="seller-name-input" className="block font-black text-[#1B3A5C] mb-1">Your Name / Alias (Optional)</label>
                <input
                  id="seller-name-input"
                  type="text"
                  value={formData.sellerName}
                  onChange={(e) => setFormData({ ...formData, sellerName: e.target.value })}
                  placeholder="e.g. Vikram (ECE '25)"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#1B3A5C]/40 bg-[#FAFBFC] text-[#1B3A5C] font-bold text-xs focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                />
              </div>
              <div>
                <label htmlFor="seller-hostel-input" className="block font-black text-[#1B3A5C] mb-1">Hostel / Campus Pickup (Optional)</label>
                <input
                  id="seller-hostel-input"
                  type="text"
                  value={formData.sellerHostel}
                  onChange={(e) => setFormData({ ...formData, sellerHostel: e.target.value })}
                  placeholder="e.g. Block C, Room 312"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#1B3A5C]/40 bg-[#FAFBFC] text-[#1B3A5C] font-bold text-xs focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                />
              </div>
            </div>

            {/* Submit button: Pill-shaped notebook-red with bold white text and lift on hover */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-8 rounded-full bg-[#E63946] hover:bg-[#d62839] active:bg-[#c1121f] text-white font-extrabold text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer border-2 border-[#1B3A5C]/20 disabled:opacity-60"
            >
              <PlusCircle className="w-5 h-5 text-white" />
              <span>{isSubmitting ? 'Publishing Listing...' : 'List Item Now'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
