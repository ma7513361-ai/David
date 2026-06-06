import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const wholeNumber = Math.floor(product.price);
  const cents = Math.round((product.price - wholeNumber) * 100).toString().padStart(2, '0');

  // Simple star rendering logic
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        stars.push(
          <span key={i} className={`text-xs ${i <= Math.round(product.rating) ? 'text-orange-400' : 'text-gray-300'}`}>
            ★
          </span>
        );
    }
    return stars;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-200 rounded shadow-sm p-4 relative group hover:shadow-md transition-shadow flex flex-col h-full"
    >
      {/* Product Image */}
      <div className="relative w-full h-40 bg-gray-100 rounded mb-3 flex items-center justify-center cursor-pointer overflow-hidden p-2">
        {/* Badge (Optional) */}
        {product.badge && (
          <div className="absolute top-0 right-0 bg-orange-100 text-orange-700 text-[10px] px-2 py-1 font-bold uppercase z-10">
            {product.badge}
          </div>
        )}
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Main content flexed to push "Add to Cart" down if needed */}
      <div className="flex flex-col flex-1">
        {/* Title */}
        <h2 className="text-sm font-medium leading-tight mb-1 text-blue-700 hover:text-orange-600 cursor-pointer line-clamp-2 transition-colors">
          {product.name}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-1">
          <div className="flex space-x-[-2px]">
            {renderStars()}
          </div>
          <span className="text-gray-400 text-[10px] ml-1">({product.reviewCount.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex flex-col flex-1 justify-end mt-auto">
          <div className="flex items-baseline gap-1 cursor-pointer">
            <span className="text-xs align-top">$</span>
            <span className="text-xl font-bold">{wholeNumber}</span>
            <span className="text-xs">{cents}</span>
            
            {product.originalPrice && (
              <span className="text-gray-500 text-xs line-through ml-2">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Prime & Delivery */}
          {product.isFastShipping && (
            <div className="mt-1">
              <span className="text-blue-500 font-bold italic text-sm tracking-tight flex items-center gap-1">
                <span className="text-[#f69b31] text-lg leading-none font-sans mr-[-2px]">✓</span> 
                prime
              </span>
            </div>
          )}
          
          <div className="text-sm text-gray-800 mt-1">
            {product.deliveryText}
          </div>

          <div className="text-xs text-gray-500 mt-2">
            Ships from and sold by DS Accessories.
          </div>

          <div className="mt-4 pt-1 border-t border-transparent group-hover:border-gray-100 transition-colors">
            <button className="bg-[#ffd814] hover:bg-[#F7CA00] w-full py-2 rounded-full text-sm shadow-sm font-medium transition-colors border border-[#FCD200]">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
