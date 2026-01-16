"use client";

import { useTasks } from "@/context/TaskContext";

function StatusCircle({ label, value, color }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-[90px] h-[90px]">
        <svg className="-rotate-90" width="90" height="90">
          <circle
            cx="45"
            cy="45"
            r={radius}
            stroke="#E5E7EB"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="45"
            cy="45"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-[18px] font-bold text-gray-800">
          {value}%
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span className="text-[13px] font-semibold text-gray-600">{label}</span>
      </div>
    </div>
  );
}

export default function TaskStatus() {
  const { stats, loading } = useTasks();

  if (loading)
    return <div className="h-[200px] bg-white rounded-3xl animate-pulse" />;

  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <svg
          className="w-6 h-6 text-[#FF6767]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
          />
        </svg>
        <h3 className="font-bold text-[#FF6767] text-[18px]">Task Status</h3>
      </div>

      {/* Circles */}
      <div className="flex flex-wrap justify-center sm:justify-between items-center gap-6 px-2">
        <StatusCircle
          label="Completed"
          value={stats.completed}
          color="#16A34A"
        />
        <StatusCircle
          label="In Progress"
          value={stats.inProgress}
          color="#2563EB"
        />
        <StatusCircle
          label="Not Started"
          value={stats.notStarted}
          color="#EF4444"
        />
      </div>
    </div>
  );
}
