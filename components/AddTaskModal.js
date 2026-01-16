"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, ClipboardList } from "lucide-react";
import { useTasks } from "@/context/TaskContext";

export default function AddTaskModal({ isOpen, onClose }) {
  const { addTask } = useTasks();
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Moderate",
    status: "Not Started",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop",
    date: "20 June",
    color: "#FF6767",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Assign color based on priority or status if needed
    const taskData = {
      ...formData,
      color:
        formData.status === "In Progress"
          ? "#2563EB"
          : formData.status === "Completed"
          ? "#10B981"
          : "#FF6767",
    };

    const result = await addTask(taskData);
    setIsSubmitting(false);

    if (result.success) {
      onClose();
      setFormData({
        title: "",
        description: "",
        priority: "Moderate",
        status: "Not Started",
        image:
          "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop",
        date: "20 June",
        color: "#FF6767",
      });
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-lg rounded-[25px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-[#FF6767] p-6 flex justify-between items-center">
          <div className="flex items-center gap-3 text-white">
            <ClipboardList className="w-6 h-6" />
            <h2 className="text-xl font-bold">Add New Task</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Task Title
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Design Landing Page"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FF6767]/20 focus:border-[#FF6767] outline-none transition-all"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              required
              rows="3"
              placeholder="Describe what needs to be done..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FF6767]/20 focus:border-[#FF6767] outline-none transition-all resize-none"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Priority
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FF6767]/20 focus:border-[#FF6767] outline-none transition-all appearance-none bg-white"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value })
                }
              >
                <option value="Low">Low</option>
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Initial Status
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FF6767]/20 focus:border-[#FF6767] outline-none transition-all appearance-none bg-white font-medium"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="Not Started" className="text-[#FF6767]">
                  Not Started
                </option>
                <option value="In Progress" className="text-[#2563EB]">
                  In Progress
                </option>
                <option value="Completed" className="text-[#10B981]">
                  Completed
                </option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 bg-[#FF6767] text-white rounded-xl font-bold text-lg shadow-lg shadow-[#FF6767]/20 hover:bg-[#ff5555] active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Creating..." : "Create Task"}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
