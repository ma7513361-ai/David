import React from 'react';
import { Search, ShoppingCart, Menu, MapPin, ChevronDown } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex flex-col w-full">
      {/* Top Nav (Dark) */}
      <div className="bg-slate-900 text-white flex items-center h-16 px-4 gap-6 shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-1 cursor-pointer">
          <div className="text-white font-black text-2xl tracking-tighter">
            DS<span className="text-orange-400 font-medium text-lg ml-0.5">ACCESSORIES</span>
          </div>
        </div>

        {/* Location (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-1 cursor-pointer">
          <MapPin className="h-5 w-5 mt-2" />
          <div className="flex flex-col text-xs">
            <span className="opacity-80">Deliver to</span>
            <span className="font-bold text-sm leading-none">United States</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 flex items-center bg-white rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-orange-400 focus-within:z-10">
          <div className="hidden sm:flex items-center bg-gray-100 text-slate-900 px-3 py-2 text-xs border-r border-gray-300 cursor-pointer hover:bg-gray-200 transition-colors">
            All <ChevronDown className="h-3 w-3 ml-1 text-slate-500" />
          </div>
          <input 
            type="text" 
            placeholder="Search for gadgets, parts, and accessories..." 
            className="flex-1 px-3 py-2 text-sm text-black outline-none w-full"
          />
          <button className="bg-orange-400 hover:bg-orange-500 p-2 rounded-r-sm transition-colors px-5 text-slate-900 flex items-center justify-center">
            <Search className="h-5 w-5" />
          </button>
        </div>

        {/* Account & Lists */}
        <div className="hidden lg:flex flex-col cursor-pointer text-xs">
          <span className="opacity-80">Hello, sign in</span>
          <span className="font-bold text-sm flex items-center leading-none mt-0.5">
            Account & Lists <ChevronDown className="h-4 w-4 ml-1 text-gray-400" />
          </span>
        </div>

        {/* Returns & Orders */}
        <div className="hidden xl:flex flex-col cursor-pointer text-xs">
          <span className="opacity-80">Returns</span>
          <span className="font-bold text-sm leading-none mt-0.5">& Orders</span>
        </div>

        {/* Cart */}
        <div className="flex items-end cursor-pointer gap-1 relative">
          <div className="relative">
            <ShoppingCart className="h-8 w-8" />
            <span className="absolute -top-1 right-0 bg-orange-500 text-slate-900 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </div>
          <span className="font-bold text-sm hidden sm:block leading-none pb-1">Cart</span>
        </div>
      </div>

      {/* Sub Nav (Slightly Lighter Dark) */}
      <div className="bg-slate-800 text-white h-10 flex items-center px-4 gap-6 text-sm overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="flex items-center gap-1 font-bold cursor-pointer hover:border-white border border-transparent px-2 py-1">
          <Menu className="h-5 w-5" /> All
        </div>
        <div className="hover:border-white border border-transparent px-2 py-1 cursor-pointer">Today's Deals</div>
        <div className="hover:border-white border border-transparent px-2 py-1 cursor-pointer">Customer Service</div>
        <div className="hover:border-white border border-transparent px-2 py-1 cursor-pointer">Registry</div>
        <div className="hover:border-white border border-transparent px-2 py-1 cursor-pointer">Gift Cards</div>
        <div className="hover:border-white border border-transparent px-2 py-1 cursor-pointer">Sell</div>
      </div>
    </header>
  );
}
