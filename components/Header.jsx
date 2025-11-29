// components/Header.jsx
import { useState } from "react";

export default function Header() {
  const [query, setQuery] = useState("");
  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 py-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-md flex items-center justify-center font-bold text-indigo-900">A</div>
            <div className="text-lg font-extrabold">AutoBotWa</div>
          </div>
          <div className="hidden md:flex items-center text-sm text-white/90">
            <span className="mr-2">Deliver to</span>
            <strong>India</strong>
          </div>

          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products, brands and more"
                className="w-full rounded-full py-2 pl-4 pr-36 border border-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-yellow-400 text-indigo-900 px-5 py-2 rounded-full font-semibold shadow">
                Search
              </button>
            </div>
          </div>

          <nav className="hidden sm:flex items-center gap-4 ml-4">
            <a className="text-sm hover:underline">Sign In</a>
            <a className="text-sm hover:underline">Orders</a>
            <div className="relative">
              <button className="relative bg-white/10 px-3 py-2 rounded-md hover:bg-white/20">
                <svg className="w-6 h-6 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
                  <circle cx="9" cy="20" r="1" />
                  <circle cx="20" cy="20" r="1" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">2</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Category bar like Amazon/Flipkart */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto py-2 text-sm">
            {["All", "Mobiles", "Electronics", "Fashion", "Home", "Appliances", "Grocery", "Beauty"].map((c) => (
              <button key={c} className="whitespace-nowrap px-3 py-2 text-sm hover:bg-gray-100 rounded">
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
