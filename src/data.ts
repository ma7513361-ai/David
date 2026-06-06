import { Product, Category } from "./types";

export const categories: Category[] = [
  { id: "phones", name: "Unlocked Cell Phones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=200&q=80" },
  { id: "cases", name: "Cases & Covers", image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=200&q=80" },
  { id: "screens", name: "Screen Protectors", image: "https://images.unsplash.com/photo-1588656106606-d588523ae1c2?auto=format&fit=crop&w=200&q=80" },
  { id: "parts", name: "Replacement Parts", image: "https://images.unsplash.com/photo-1597849007452-1d54d92928ae?auto=format&fit=crop&w=200&q=80" },
  { id: "chargers", name: "Cables & Chargers", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=200&q=80" },
  { id: "wearables", name: "Smartwatches", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=200&q=80" },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Apple iPhone 15 Pro, 256GB, Natural Titanium - Unlocked (Renewed Premium)",
    price: 989.99,
    originalPrice: 1099.00,
    rating: 4.6,
    reviewCount: 1245,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery Tomorrow, Oct 24",
    brand: "Apple",
    category: "Phones",
    badge: "Best Seller"
  },
  {
    id: "p2",
    name: "Samsung Galaxy S24 Ultra Cell Phone, 512GB AI Smartphone, Titanium Black",
    price: 1299.99,
    originalPrice: 1419.99,
    rating: 4.8,
    reviewCount: 3450,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery Wed, Oct 25",
    brand: "Samsung",
    category: "Phones",
    badge: "Limited Time Deal"
  },
  {
    id: "p3",
    name: "Anker USB C Charger, 715 Charger (Nano II 65W), GaN II PPS Fast Compact Foldable Charger",
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.9,
    reviewCount: 42100,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery Tomorrow by 10 AM",
    brand: "Anker",
    category: "Chargers"
  },
  {
    id: "p4",
    name: "OtterBox COMMUTER SERIES Case for iPhone 14 Pro Max - Black",
    price: 29.50,
    originalPrice: 39.95,
    rating: 4.5,
    reviewCount: 8903,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery Tomorrow, Oct 24",
    brand: "OtterBox",
    category: "Cases"
  },
  {
    id: "p5",
    name: "iFixit Essential Electronics Toolkit - PC, Laptop, Phone Repair Kit",
    price: 29.99,
    rating: 4.8,
    reviewCount: 21450,
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery Thu, Oct 26",
    brand: "iFixit",
    category: "Parts",
    badge: "Amazon's Choice"
  },
  {
    id: "p6",
    name: "iPhone 13 / 13 Pro Screen Replacement Kit, 6.1 inch OLED Display LCD Touch Screen Digitizer",
    price: 65.99,
    rating: 4.2,
    reviewCount: 134,
    image: "https://images.unsplash.com/photo-1597849007452-1d54d92928ae?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery by Fri, Oct 27",
    brand: "Generic",
    category: "Parts"
  },
  {
    id: "p7",
    name: "amFilm 2+2 Pack OneTouch for iPhone 15 Pro Max Screen Protector 6.7\"",
    price: 11.99,
    originalPrice: 15.99,
    rating: 4.7,
    reviewCount: 65000,
    image: "https://images.unsplash.com/photo-1588656106606-d588523ae1c2?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery Tomorrow, Oct 24",
    brand: "amFilm",
    category: "Screens"
  },
  {
    id: "p8",
    name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones, Auto Noise Canceling Optimizer",
    price: 328.00,
    originalPrice: 398.00,
    rating: 4.6,
    reviewCount: 12500,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=400&q=80",
    isFastShipping: true,
    deliveryText: "FREE delivery Wed, Oct 25",
    brand: "Sony",
    category: "Audio",
    badge: "Great Deal"
  }
];
