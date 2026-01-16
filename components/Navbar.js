"use client";
import { useState } from "react";
import { Search, Bell, Calendar, Menu, X } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="h-[70px] md:h-[80px] w-full flex items-center justify-between px-4 md:px-10 bg-[#f8f8f8] sticky top-0 z-[100] shadow-sm transition-all duration-300">
      {/* Search Overlay for Mobile */}
      <div
        className={`absolute inset-0 bg-[#f8f8f8] z-[110] flex items-center px-4 transition-all duration-300 md:hidden ${
          isSearchOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex w-full items-center gap-3">
          <div className="flex-1 flex h-[45px] bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <input
              type="text"
              placeholder="Search tasks..."
              className="flex-1 px-4 text-sm outline-none"
              autoFocus={isSearchOpen}
            />
            <button className="px-4 bg-[#FF6767] text-white">
              <Search size={18} />
            </button>
          </div>
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {/* Left: Menu Toggle (Mobile) + Logo */}
      <div className="flex items-center gap-3 max-md:gap-2">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-200 rounded-lg lg:hidden transition-colors"
        >
          <Menu className="w-5 h-5 text-gray-700" />
        </button>

        <h1 className="text-[20px] md:text-[28px] font-bold">
          <span className="text-[#FF6767]">Dash</span>
          <span className="text-black">board</span>
        </h1>
      </div>

      {/* Center: Search - Desktop Only */}
      <div className="hidden md:flex flex-1 justify-center mx-10">
        <div className="flex w-full max-w-[500px] rounded-md overflow-hidden shadow-sm">
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 h-[50px] bg-white pl-4 text-sm text-gray-500 placeholder-gray-400 outline-none border-none focus:ring-1 focus:ring-[#FF6767]/20 transition-all"
          />
          <button className="w-12 h-[50px] bg-[#FF6767] flex items-center justify-center hover:bg-[#ff5555] transition-colors rounded-md">
            <Search className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 md:gap-8">
        {/* Icons */}
        <div className="flex gap-2">
          {/* Mobile Search Icon */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-9 h-9 md:hidden rounded-lg bg-[#FF6767] flex items-center justify-center hover:bg-[#ff5555] transition-colors shadow-sm"
          >
            <Search className="w-4 h-4 text-white" />
          </button>

          <button className="w-9 h-9 md:w-11 md:h-11 rounded-lg bg-[#FF6767] flex items-center justify-center hover:bg-[#FFE5E5] transition-colors group">
            <Bell className="w-4 h-4 md:w-5 md:h-5 text-[#fff]" />
          </button>
          <button className="w-9 h-9 md:w-11 md:h-11 rounded-lg bg-[#FF6767] flex items-center justify-center hover:bg-[#FFE5E5] transition-colors group">
            <Calendar className="w-4 h-4 md:w-5 md:h-5 text-[#fff]" />
          </button>
        </div>

        {/* Date Display - Hidden on Mobile */}
        <div className="hidden md:block text-left leading-tight border-l border-gray-100 pl-8">
          <p className="text-[15px] font-bold text-gray-800">Tuesday</p>
          <p className="text-[13px] font-bold text-[#3ABEFF]">20/06/2023</p>
        </div>
      </div>
    </nav>
  );
}
