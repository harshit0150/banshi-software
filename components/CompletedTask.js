"use client";

import { CheckCircle2, MoreHorizontal } from "lucide-react";
import { useTasks } from "@/context/TaskContext";

function CompletedItem({ title, description, date, image, createdOn }) {
  // Helper to calculate days difference
  const getCompletedStatus = () => {
    try {
      if (!createdOn || !date) return date;

      // Parse createdOn (Format: DD/MM/YYYY)
      const [crDay, crMonth, crYear] = createdOn.split("/").map(Number);
      const createdDate = new Date(crYear, crMonth - 1, crDay);

      // Parse completion date (Format: DD Month, e.g., "18 June")
      // Since year isn't in 'date', we assume crYear
      const [compDay, compMonthName] = date.split(" ");
      const monthMap = {
        January: 0,
        February: 1,
        March: 2,
        April: 3,
        May: 4,
        June: 5,
        July: 6,
        August: 7,
        September: 8,
        October: 9,
        November: 10,
        December: 11,
      };
      const compMonth = monthMap[compMonthName];
      const completionDate = new Date(crYear, compMonth, parseInt(compDay));

      const diffTime = completionDate - createdDate;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) return "Completed on the same day";
      if (diffDays > 0)
        return `Completed ${diffDays} day${diffDays > 1 ? "s" : ""} later`;
      return date; // fallback
    } catch (e) {
      return date;
    }
  };

  const statusText = getCompletedStatus();

  return (
    <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-[20px] p-5">
      <div className="flex gap-4">
        {/* Green Status Circle */}
        <div className="w-4 h-4 rounded-full border-2 border-[#16A34A] mt-1 shrink-0 flex items-center justify-center bg-white">
          <span className="w-2 h-2 bg-[#16A34A] rounded-full" />
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Title row */}
          <div className="flex justify-between items-start">
            <h4 className="font-semibold text-[18px] text-black leading-tight">
              {title}
            </h4>
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </div>

          {/* Body row: Description + Image */}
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

          {/* Footer Metadata */}
          <div className="flex flex-col mt-4">
            <p className="text-[13px] text-black font-medium">
              Status:{" "}
              <span className="text-[#16A34A] font-semibold">Completed</span>
            </p>
            <p className="text-[13px] text-[#9CA3AF] mt-1 font-medium">
              {statusText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompletedTask() {
  const { tasks, loading } = useTasks();
  const completedTasks = tasks.filter((task) => task.status === "Completed");

  if (loading)
    return <div className="h-[300px] bg-white rounded-3xl animate-pulse" />;

  return (
    <div className="bg-white rounded-[24px] p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-6 h-6 text-gray-400" />
        <h3 className="font-bold text-[#FF6767] text-[18px]">Completed Task</h3>
      </div>

      {/* List */}
      <div className="space-y-5">
        {completedTasks.length > 0 ? (
          completedTasks.map((task) => (
            <CompletedItem key={task.id} {...task} />
          ))
        ) : (
          <div className="text-center py-10 text-gray-400">
            No completed tasks yet.
          </div>
        )}
      </div>
    </div>
  );
}
