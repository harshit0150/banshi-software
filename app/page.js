"use client";

import { useState, useRef } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import DashboardHeader from "@/components/DashboardHeader";
import TodoCard from "@/components/TodoCard";
import TaskStatus from "@/components/TaskStatus";
import CompletedTask from "@/components/CompletedTask";
import { TaskProvider } from "@/context/TaskContext";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const containerRef = useRef(null);

  useGSAP(
    () => {
      // Initial entrance animation for the whole dashboard
      const tl = gsap.timeline();

      tl.from(".dashboard-animate", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    },
    { scope: containerRef, dependencies: [] }
  );

  return (
    <TaskProvider>
      <div
        className="h-screen w-full overflow-hidden bg-[#F2F5FA] font-sans flex flex-col"
        ref={containerRef}
      >
        {/* Fixed Navbar on top */}
        <Navbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

        <div className="flex flex-1 overflow-hidden relative">
          {/* Desktop Sidebar (Static) */}
          <div className="h-full pt-20 hidden lg:flex flex-col">
            <Sidebar
              isOpen={isSidebarOpen}
              onClose={() => setIsSidebarOpen(false)}
            />
          </div>

          {/* Mobile Sidebar (Overlay) */}
          <div className="lg:hidden">
            <Sidebar
              isOpen={isSidebarOpen}
              onClose={() => setIsSidebarOpen(false)}
            />
          </div>

          {/* Main Dashboard Area */}
          <div className="flex-1 overflow-y-auto px-4 md:px-10 pt-6 md:pt-10 pb-8 custom-scrollbar">
            {/* Top Welcome Header */}
            <div className="dashboard-animate">
              <DashboardHeader />
            </div>

            {/* Dashboard Grid Content */}
            <div className="grid grid-cols-12 gap-6 mt-6 md:mt-8 pb-10 border-[#000]/10 border-[1px] p-2 md:p-3 dashboard-animate">
              <div className="col-span-12 xl:col-span-6">
                <TodoCard />
              </div>

              <div className="col-span-12 xl:col-span-6 flex flex-col gap-6 md:gap-8">
                <TaskStatus />
                <CompletedTask />
              </div>
            </div>
          </div>
        </div>
      </div>
    </TaskProvider>
  );
}
