import { NextResponse } from "next/server";
import { mockUser } from "@/lib/db";

export async function GET() {
  try {
    // Simulating a database delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(mockUser);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch user details" },
      { status: 500 }
    );
  }
}
