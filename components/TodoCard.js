"use client";

import { ClipboardList, MoreHorizontal, Plus } from "lucide-react";

function TodoItem({
  title,
  description,
  image,
  priority,
  status,
  statusColor,
  borderColor,
  createdOn,
}) {
  return (
    <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-[20px] p-5">
      <div className="flex gap-4">
        {/* Status Circle */}
        <div
          className="w-4 h-4 rounded-full border-2 mt-1 shrink-0"
          style={{ borderColor }}
        />

        {/* Content */}
        <div className="flex-1">
          {/* Title */}
          <div className="flex justify-between items-start">
            <h4 className="font-semibold text-[18px] text-black leading-tight">
              {title}
            </h4>
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </div>

          {/* Description + Image */}
          <div className="flex justify-between gap-4 mt-2">
            <p className="text-[14px] text-[#6B7280] leading-relaxed max-w-[72%]">
              {description}
            </p>

            <div className="w-[110px] h-[90px] rounded-[14px] overflow-hidden shrink-0">
              <img
                src={image}
                alt="task"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap justify-between items-center mt-5 gap-y-3 text-[12px] md:text-[13px]">
            <div className="flex flex-wrap gap-x-4 md:gap-x-5 gap-y-1">
              <span className="text-black font-medium">
                Priority:{" "}
                <span className="text-[#3B82F6] font-semibold">{priority}</span>
              </span>
              <span className="text-black font-medium">
                Status:{" "}
                <span className="font-semibold" style={{ color: statusColor }}>
                  {status}
                </span>
              </span>
            </div>

            <span className="text-[#9CA3AF] italic md:not-italic">
              Created on: {createdOn}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TodoCardSection() {
  return (
    <div className="bg-white rounded-[24px] p-5 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <ClipboardList className="w-6 h-6 text-gray-400" />
          <h3 className="font-bold text-[#FF6767] text-[18px]">To-Do</h3>
        </div>

        <button className="flex items-center gap-2 text-[14px] text-gray-400 hover:text-[#FF6767]">
          <Plus className="w-4 h-4 text-[#FF6767]" />
          Add task
        </button>
      </div>

      {/* Date */}
      <div className="flex items-center gap-2">
        <span className="font-semibold text-[16px] text-gray-800">20 June</span>
        <span className="text-gray-400 text-[14px]">• Today</span>
      </div>

      {/* Tasks */}
      <div className="space-y-5">
        <TodoItem
          title="Attend Nischal’s Birthday Party"
          description="Buy gifts on the way and pick up cake from the bakery. (6 PM | Fresh Elements)....."
          image="https://images.unsplash.com/photo-1528605248644-14dd04022da1"
          priority="Moderate"
          status="Not Started"
          statusColor="#FF3B30"
          borderColor="#FF3B30"
          createdOn="20/06/2023"
        />

        <TodoItem
          title="Landing Page Design for TravelDays"
          description="Get the work done by EOD and discuss with client before leaving. (4 PM | Meeting Room)"
          image="https://images.unsplash.com/photo-1522199710521-72d69614c702"
          priority="Moderate"
          status="In Progress"
          statusColor="#2563EB"
          borderColor="#2563EB"
          createdOn="20/06/2023"
        />

        <TodoItem
          title="Presentation on Final Product"
          description="Make sure everything is functioning and all the necessities are properly met. Prepare the team and get the documents ready for..."
          image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          priority="Moderate"
          status="In Progress"
          statusColor="#2563EB"
          borderColor="#2563EB"
          createdOn="19/06/2023"
        />
      </div>
    </div>
  );
}
