"use client";

import { useRef } from "react";
import {
  LayoutGrid,
  AlertCircle,
  CheckSquare,
  List,
  Settings,
  HelpCircle,
  LogOut,
  X,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTasks } from "@/context/TaskContext";

export default function Sidebar({ isOpen, onClose }) {
  const sidebarRef = useRef(null);
  const overlayRef = useRef(null);
  const { user } = useTasks();

  useGSAP(() => {
    if (window.innerWidth < 1024) {
      if (isOpen) {
        gsap.to(sidebarRef.current, {
          x: 0,
          duration: 0.5,
          ease: "power3.out",
        });
        gsap.to(overlayRef.current, {
          opacity: 1,
          pointerEvents: "auto",
          duration: 0.3,
        });
      } else {
        gsap.to(sidebarRef.current, {
          x: "-100%",
          duration: 0.5,
          ease: "power3.in",
        });
        gsap.to(overlayRef.current, {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.3,
        });
      }
    }
  }, [isOpen]);

  const menuItems = [
    { icon: LayoutGrid, label: "Dashboard", active: true },
    { icon: AlertCircle, label: "Vital Task" },
    { icon: CheckSquare, label: "My Task" },
    { icon: List, label: "Task Categories" },
    { icon: Settings, label: "Settings" },
    { icon: HelpCircle, label: "Help" },
  ];

  if (!user) return null;

  return (
    <>
      {/* Overlay for mobile */}
      <div
        ref={overlayRef}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-[150] lg:hidden opacity-0 pointer-events-none"
      />

      <aside
        ref={sidebarRef}
        className={`fixed lg:static top-0 left-0 z-[200] w-[260px] h-full lg:h-full bg-[#FF6767] flex flex-col pt-20 pb-8 lg:rounded-tr-[10px] shadow-2xl lg:translate-x-0 ${
          !isOpen ? "-translate-x-full lg:translate-x-0" : "translate-x-0"
        }`}
      >
        {/* Close Button Mobile */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full lg:hidden"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Profile Section */}
        <div className="flex flex-col items-center text-white mb-8 px-6 absolute -top-12 left-0 right-0">
          <div className="w-[100px] h-[100px] rounded-full border-[5px] border-white shadow-xl overflow-hidden mb-3 bg-white">
            <img
              src={user.imageUrl}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-[18px] font-bold tracking-tight">{user.name}</h2>
          <p className="text-[11px] font-medium text-[#fff]">{user.email}</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 space-y-2 mt-10">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center gap-4 px-6 py-[14px] rounded-lg transition-all duration-300 group ${
                item.active
                  ? "bg-white text-[#FF6767] shadow-lg"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${
                  item.active
                    ? "text-[#FF6767]"
                    : "text-white group-hover:scale-110 transition-transform"
                }`}
              />
              <span className="text-[15px] font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="px-4 mt-[40px]">
          <button className="w-full flex items-center gap-4 px-6 py-3 text-white hover:bg-white/10 rounded-lg transition-all group">
            <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span className="text-[15px] font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
