export type Category = 'Books' | 'Cycles' | 'Electronics' | 'Other';

export type Condition = 'Like New' | 'Good' | 'Fair';

export interface Listing {
  id: string;
  name: string;
  category: Category;
  price: number; // In Rupees (₹)
  condition: Condition;
  description: string;
  imageUrl?: string;
  imageBase64?: string;
  sellerId?: string;
  sellerName: string;
  sellerHostel?: string;
  timeAgo: string;
  createdAt?: any;
  isNew?: boolean;
  isUploading?: boolean;
}

export interface NewListingFormData {
  name: string;
  category: Category;
  price: string;
  condition: Condition;
  description: string;
  sellerName: string;
  sellerHostel: string;
  imageBase64?: string;
  customImage?: string;
}
