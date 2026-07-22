import { Listing } from '../types';

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'listing-1',
    name: 'Data Structures & Algorithms in C++ (4th Ed.)',
    category: 'Books',
    price: 450,
    condition: 'Good',
    description: 'Essential textbook for CS201 & placement prep. Clean pages with minor pencil highlights in Trees & Graphs chapters. Includes free handwritten summary sheet!',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Aarav Sharma',
    sellerHostel: 'Hostel 3, Room 214',
    timeAgo: '15 mins ago'
  },
  {
    id: 'listing-2',
    name: 'Hero Hawk Nuage 21-Speed Road Cycle',
    category: 'Cycles',
    price: 3200,
    condition: 'Like New',
    description: 'Purchased last semester for cross-campus commutes. Smooth gear shifts, dual disk brakes, heavy-duty number lock, and comfortable memory foam seat cushion included.',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Ananya Verma',
    sellerHostel: 'Girls Block B, Room 102',
    timeAgo: '1 hour ago'
  },
  {
    id: 'listing-3',
    name: 'Casio FX-991EX ClassWiz Scientific Calculator',
    category: 'Electronics',
    price: 850,
    condition: 'Fair',
    description: 'Must-have for Engineering Maths, Physics & Stats labs. 552 functions, dual solar/battery power. Outer protective sliding cover included. Works 100% perfectly.',
    imageUrl: 'https://images.unsplash.com/photo-1611125832047-1d7ad1e8e48b?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Rohan Gupta',
    sellerHostel: 'Hostel 7, Room 409',
    timeAgo: '3 hours ago'
  }
];

export const CATEGORY_IMAGE_PRESETS: Record<string, string> = {
  Books: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
  Cycles: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80',
  Electronics: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80',
  Other: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80'
};
