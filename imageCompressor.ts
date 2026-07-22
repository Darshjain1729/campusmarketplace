import React, { useState } from 'react';
import { Listing } from '../types';
import { X, Send, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';

interface MessageSellerModalProps {
  listing: Listing | null;
  onClose: () => void;
}

export const MessageSellerModal: React.FC<MessageSellerModalProps> = ({ listing, onClose }) => {
  if (!listing) return null;

  const [messageText, setMessageText] = useState(`Hi ${listing.sellerName.split(' ')[0]}! Is your "${listing.name}" still available?`);
  const [isSent, setIsSent] = useState(false);

  const quickPrompts = [
    `Is this still available?`,
    `Can we meet near Central Library today?`,
    `Would you accept ₹${Math.round(listing.price * 0.9)}?`,
    `Can I check the item in person this evening?`,
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    setIsSent(true);
    setTimeout(() => {
      setTimeout(() => {
        setIsSent(false);
        onClose();
      }, 2000);
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3A5C]/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-[#FAFBFC] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-[#1B3A5C] relative animate-scaleUp">
        {/* Modal Header */}
        <div className="bg-[#FAFBFC] p-5 border-b-2 border-[#C9E2F5] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFD93D] text-[#1B3A5C] border-2 border-[#1B3A5C] flex items-center justify-center font-black text-base shadow-2xs">
              {listing.sellerName.charAt(0)}
            </div>
            <div>
              <h3 className="font-extrabold text-[#1B3A5C] text-base flex items-center gap-1.5">
                <span>Contact {listing.sellerName}</span>
                <ShieldCheck className="w-4 h-4 text-[#E63946]" />
              </h3>
              <p className="text-xs font-bold text-[#1B3A5C]/80 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#1B3A5C]" />
                {listing.sellerHostel || 'Campus Quad'} • Fast responder
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C] hover:bg-[#FFD93D] flex items-center justify-center text-[#1B3A5C] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Item Preview Strip */}
        <div className="p-4 bg-[#C9E2F5]/20 border-b-2 border-[#C9E2F5] flex items-center gap-3">
          <img
            src={listing.imageUrl}
            alt={listing.name}
            className="w-12 h-12 rounded-lg object-cover border-2 border-[#1B3A5C]"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 min-w-0">
            <p className="font-extrabold text-[#1B3A5C] text-xs truncate">{listing.name}</p>
            <p className="font-black text-[#E63946] text-sm">₹{listing.price.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5">
          {isSent ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FFD93D] border-2 border-[#1B3A5C] text-[#E63946] flex items-center justify-center mx-auto animate-bounce shadow-2xs">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-black text-[#1B3A5C] text-lg">Message Sent!</h4>
              <p className="text-xs font-bold text-[#1B3A5C]/80 max-w-xs mx-auto">
                {listing.sellerName.split(' ')[0]} has been notified. Check your Campus Student Inbox for replies.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-4">
              {/* Quick Prompt Chips */}
              <div>
                <label className="block text-xs font-black text-[#1B3A5C] uppercase tracking-wider mb-2">
                  Quick Prompts
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((prompt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setMessageText(prompt)}
                      className="px-3 py-1 rounded-full bg-[#FAFBFC] hover:bg-[#FFD93D] text-[#1B3A5C] text-xs font-bold border-2 border-[#1B3A5C]/40 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="modal-message-input" className="block text-xs font-black text-[#1B3A5C] mb-1">
                  Your Message
                </label>
                <textarea
                  id="modal-message-input"
                  rows={3}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-[#1B3A5C]/40 bg-[#FAFBFC] text-[#1B3A5C] font-bold text-xs focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                  placeholder="Write your message..."
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#1B3A5C] hover:bg-[#C9E2F5]/30 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#E63946] hover:bg-[#d62839] text-white font-black text-xs flex items-center gap-1.5 shadow-2xs cursor-pointer border border-[#1B3A5C]/20"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
