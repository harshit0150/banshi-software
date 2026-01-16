"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch initial data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [userRes, tasksRes] = await Promise.all([
        fetch("/api/user"),
        fetch("/api/tasks"),
      ]);

      const userData = await userRes.json();
      const tasksData = await tasksRes.json();

      setUser(userData);
      setTasks(tasksData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add Task
  const addTask = async (taskData) => {
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
      });

      if (response.ok) {
        const newTask = await response.json();
        setTasks((prev) => [newTask, ...prev]);
        return { success: true };
      }
    } catch (error) {
      console.error("Error adding task:", error);
      return { success: false, error };
    }
  };

  // Stats Calculation
  const stats = React.useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const notStarted = tasks.filter((t) => t.status === "Not Started").length;

    return {
      completed: Math.round((completed / total) * 100) || 0,
      inProgress: Math.round((inProgress / total) * 100) || 0,
      notStarted: Math.round((notStarted / total) * 100) || 0,
    };
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        user,
        loading,
        addTask,
        stats,
        refreshData: fetchData,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
};
