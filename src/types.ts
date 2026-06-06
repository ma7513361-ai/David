export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  isFastShipping: boolean;
  deliveryText: string;
  brand: string;
  category: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}
