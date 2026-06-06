import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 pr-6 hidden lg:block bg-white border-r border-gray-200 overflow-y-auto p-4 pt-0 mt-4 mr-4 shrink-0">
      <div className="font-bold text-sm mb-2 uppercase tracking-wide">Department</div>
      
      <div className="mb-6">
        <ul className="text-sm space-y-2">
          <li className="font-bold flex items-center gap-1 -ml-3"><ChevronRight className="h-4 w-4" /> Electronics</li>
          <li className="font-bold text-blue-700">Cell Phones & Accessories</li>
          <li className="pl-3 hover:text-orange-600 cursor-pointer">Cell Phones</li>
          <li className="pl-3 hover:text-orange-600 cursor-pointer">Cell Phone Accessories</li>
          <li className="pl-3 hover:text-orange-600 cursor-pointer">Cases, Holsters & Sleeves</li>
          <li className="pl-3 hover:text-orange-600 cursor-pointer">Replacement Parts</li>
        </ul>
      </div>

      <hr className="my-4 border-gray-200" />

      <div className="mb-4 text-sm">
        <div className="font-bold text-sm mb-2">Avg. Customer Review</div>
        <ul className="space-y-2">
          <li className="flex items-center gap-1 cursor-pointer text-orange-400">
            <div className="text-lg leading-none">★★★★☆</div>
            <span className="text-slate-900 ml-1">& Up</span>
          </li>
          <li className="flex items-center gap-1 cursor-pointer text-orange-400">
            <div className="text-lg leading-none">★★★☆☆</div>
            <span className="text-slate-900 ml-1">& Up</span>
          </li>
          <li className="flex items-center gap-1 cursor-pointer text-orange-400">
            <div className="text-lg leading-none">★★☆☆☆</div>
            <span className="text-slate-900 ml-1">& Up</span>
          </li>
        </ul>
      </div>

      <hr className="my-4 border-gray-200" />

      <div className="mb-4 text-sm">
        <div className="font-bold text-sm mb-2">Brands</div>
        <div className="space-y-2 text-sm">
          {['Apple', 'Samsung', 'OtterBox', 'Anker', 'Spigen', 'iFixit'].map((brand) => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" id={brand} className="rounded border-gray-300" />
              <span className="hover:text-orange-600 text-slate-900">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <hr className="my-4 border-gray-200" />

      <div className="mb-4 text-sm">
        <div className="font-bold text-sm mb-2">Price</div>
        <ul className="space-y-1">
          <li className="hover:text-orange-600 cursor-pointer text-slate-900">Under $25</li>
          <li className="hover:text-orange-600 cursor-pointer text-slate-900">$25 to $50</li>
          <li className="hover:text-orange-600 cursor-pointer text-slate-900">$50 to $100</li>
          <li className="hover:text-orange-600 cursor-pointer text-slate-900">$100 to $200</li>
          <li className="hover:text-orange-600 cursor-pointer text-slate-900">$200 & Above</li>
        </ul>
        <div className="flex items-center gap-2 mt-2">
          <input type="text" placeholder="$ Min" className="w-16 border border-gray-300 rounded-sm px-2 py-1 text-xs outline-none focus:border-orange-400" />
          <input type="text" placeholder="$ Max" className="w-16 border border-gray-300 rounded-sm px-2 py-1 text-xs outline-none focus:border-orange-400" />
          <button className="bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-sm px-3 py-1 text-xs shadow-sm">Go</button>
        </div>
      </div>
    </aside>
  );
}
