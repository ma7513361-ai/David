import React from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import { categories, products } from './data';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-slate-900 font-sans">
      <Header />
      
      {/* Breadcrumb Area */}
      <div className="w-full bg-white border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-4 py-2 text-xs text-gray-500 flex gap-2">
          <span className="hover:underline cursor-pointer">Electronics</span>
          <span>&rsaquo;</span>
          <span className="font-bold text-gray-900">Cell Phones & Accessories</span>
        </div>
      </div>

      {/* Main Layout Grid */}
      <main className="flex-1 w-full max-w-[1500px] mx-auto flex py-4 px-4 gap-6">
        {/* Left Sidebar Filters */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          
          {/* Hero / Top Banner */}
          <div className="w-full bg-slate-900 text-white rounded-md mb-6 p-6 sm:p-10 relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-3xl sm:text-5xl font-bold mb-2 tracking-tight"
              >
                Upgrade Your Tech.
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-300 text-lg sm:text-xl mb-4 max-w-lg"
              >
                Top-rated parts, new devices, and reliable accessories ready to ship.
              </motion.p>
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-[#ff9900] hover:bg-[#e48a00] text-black font-semibold px-6 py-2 rounded-md"
              >
                Shop Deals
              </motion.button>
            </div>
            {/* Abstract Tech Background Shapes */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-blue-900/30 to-transparent pointer-events-none"></div>
          </div>

          {/* Categories Grid (Shop by Category) */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-black mb-4">Shop by Category</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {categories.map((category, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={category.id} 
                  className="bg-white p-3 border border-gray-200 rounded-sm flex flex-col items-center justify-between cursor-pointer hover:shadow-md transition-shadow"
                >
                  <img src={category.image} alt={category.name} className="w-16 h-16 object-contain mix-blend-multiply mb-3" />
                  <span className="text-center text-sm font-medium text-gray-800 leading-tight">{category.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4 sm:gap-0">
            <div>
              <h1 className="text-xl font-bold">Cell Phone Devices & Parts</h1>
              <p className="text-xs text-gray-500 italic">Showing 1-8 of over 10,000 results</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-600">Sort by:</span>
              <select className="border border-gray-300 bg-gray-100 rounded-sm px-2 py-1 outline-none focus:ring-2 focus:ring-orange-400">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Customer Review</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 w-full">
        <a href="#root" className="block w-full bg-slate-700 hover:bg-slate-600 text-center py-4 text-white hover:text-white transition-colors cursor-pointer text-sm font-medium">
          Back to top
        </a>
        <div className="bg-slate-800 text-white py-10">
          <div className="max-w-[1000px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="font-bold mb-3 text-base">Get to Know Us</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">Careers</li>
                <li className="hover:underline cursor-pointer">Blog</li>
                <li className="hover:underline cursor-pointer">About DS Accessories</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-base">Make Money with Us</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">Sell products</li>
                <li className="hover:underline cursor-pointer">Become an Affiliate</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-base">Contact Us</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">
                  <a href="https://wa.me/7722498959" target="_blank" rel="noopener noreferrer">WhatsApp: 7722498959 <span className="text-xs opacity-80 border border-gray-500 rounded px-1 ml-1">Message Only</span></a>
                </li>
                <li className="hover:underline cursor-pointer break-all">
                  <a href="mailto:alnotar1099@gmail.com">Email: alnotar1099@gmail.com</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-base">Let Us Help You</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">Your Account</li>
                <li className="hover:underline cursor-pointer">Your Orders</li>
                <li className="hover:underline cursor-pointer">Shipping Rates & Policies</li>
                <li className="hover:underline cursor-pointer">Returns & Replacements</li>
                <li className="hover:underline cursor-pointer">Help</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 text-center text-xs text-gray-300 py-6">
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="hover:underline cursor-pointer text-white">Conditions of Use</span>
            <span className="hover:underline cursor-pointer text-white">Privacy Notice</span>
            <span className="hover:underline cursor-pointer text-white">Consumer Health Data Privacy Disclosure</span>
          </div>
          <p>© 2026, DS Accessories, Inc. or its affiliates</p>
        </div>
      </footer>
    </div>
  );
}
