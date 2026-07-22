import React, { useState, useEffect } from 'react';
import { Listing, NewListingFormData } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SellFormSection } from './components/SellFormSection';
import { ListingsSection } from './components/ListingsSection';
import { MessageSellerModal } from './components/MessageSellerModal';
import { Footer } from './components/Footer';
import { seedInitialListingsIfEmpty, subscribeToListings, createFirestoreListing } from './lib/firestoreService';

export default function App() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [activeMessageListing, setActiveMessageListing] = useState<Listing | null>(null);
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    // Seed default sample listings if collection is empty
    seedInitialListingsIfEmpty();

    // Real-time listener for Firestore listings collection
    const unsubscribe = subscribeToListings((updatedListings) => {
      setListings(updatedListings);
    });

    return () => unsubscribe();
  }, []);

  // Smooth scroll helper
  const scrollToSection = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle new listing creation directly to Firestore
  const handleCreateListing = async (formData: NewListingFormData) => {
    try {
      const docId = await createFirestoreListing(formData);
      setNewlyAddedId(docId);

      // Smooth-scroll to top of listings grid
      setTimeout(() => {
        scrollToSection('listings-grid');
      }, 100);

      // Clear new listing highlight after 6 seconds
      setTimeout(() => {
        setNewlyAddedId(null);
      }, 6000);
    } catch (err) {
      console.error('Failed to publish listing to Firestore:', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-graph-paper text-[#1B3A5C] font-sans antialiased selection:bg-[#FFD93D] selection:text-[#1B3A5C]">
      {/* Header Bar */}
      <Header
        onNavigateToForm={() => scrollToSection('sell-form')}
        onNavigateToListings={() => scrollToSection('listings-grid')}
        totalListingsCount={listings.length}
      />

      <main className="flex-grow">
        {/* (1) Hero Section */}
        <HeroSection
          onBrowseClick={() => scrollToSection('listings-grid')}
          onSellClick={() => scrollToSection('sell-form')}
        />

        {/* (2) "Sell an Item" Form */}
        <SellFormSection onSubmitListing={handleCreateListing} />

        {/* (3) Live Listings Grid with Counter */}
        <ListingsSection
          listings={listings}
          onMessageSeller={(item) => setActiveMessageListing(item)}
          newListingId={newlyAddedId}
        />
      </main>

      {/* Message Seller Interactive Modal */}
      <MessageSellerModal
        listing={activeMessageListing}
        onClose={() => setActiveMessageListing(null)}
      />

      {/* (4) Footer */}
      <Footer />
    </div>
  );
}
