import { NextResponse } from "next/server";
import { initializeDatabaseIndexes } from "../../../lib/db-indexes";

export async function GET() {
  try {
    await initializeDatabaseIndexes();

    return NextResponse.json({
      success: true,
      message: "BookNest database indexes initialized",
    });
  } catch (error) {
    console.error("Database setup error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Database setup failed",
      },
      { status: 500 }
    );
  }
}