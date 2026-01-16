import { NextResponse } from "next/server";
import { initialTasks } from "@/lib/db";

// In-memory store for demo purposes (resets on server restart)
let tasks = [...initialTasks];

export async function GET() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const newTask = await request.json();
    const taskWithId = {
      ...newTask,
      id: tasks.length + 1,
      createdOn: new Date().toLocaleDateString("en-GB"),
    };

    tasks = [taskWithId, ...tasks];

    return NextResponse.json(taskWithId, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add task" }, { status: 500 });
  }
}
