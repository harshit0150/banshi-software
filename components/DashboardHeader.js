"use client";

import { UserPlus } from "lucide-react";
import { useTasks } from "@/context/TaskContext";

export default function DashboardHeader() {
  const { user } = useTasks();

  const avatars = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
  ];

  if (!user)
    return (
      <div className="h-[88px] rounded-[20px] bg-gray-100 animate-pulse" />
    );

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Left text */}
      <h1 className="text-[24px] xs:text-[28px] md:text-[36px] font-normal text-black leading-tight">
        Welcome back,{" "}
        <span className="font-medium">{user.name.split(" ")[0]}</span> 👋
      </h1>

      {/* Right actions */}
      <div className="flex flex-wrap items-center gap-3 md:gap-4">
        {/* Avatars */}
        <div className="flex -space-x-2 md:-space-x-3">
          {avatars.slice(0, 4).map((src, i) => (
            <div
              key={i}
              className="w-9 h-9 xs:w-11 xs:h-11 md:w-14 md:h-14 rounded-[10px] md:rounded-[14px] border-[2px] md:border-[3px] border-white overflow-hidden shadow-sm bg-white"
            >
              <img
                src={src}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* +4 badge */}
          <div className="w-9 h-9 xs:w-11 xs:h-11 md:w-14 md:h-14 rounded-[10px] md:rounded-[14px] border-[2px] md:border-[3px] border-white bg-[#FDEEEE] flex items-center justify-center shadow-sm z-10">
            <span className="text-[#FF6767] font-bold text-[12px] xs:text-[14px] md:text-[18px]">
              +4
            </span>
          </div>
        </div>

        {/* Invite button */}
        <button className="flex items-center gap-1.5 md:gap-2 px-3 xs:px-5 md:px-8 py-2 md:py-3 border-2 border-[#FF6767] rounded-[10px] md:rounded-[14px] text-[#FF6767] font-semibold text-[13px] xs:text-[14px] md:text-[18px] hover:bg-[#FF6767] hover:text-white transition-all">
          <UserPlus className="w-4 h-4 md:w-5 md:h-5" />
          Invite
        </button>
      </div>
    </div>
  );
}
