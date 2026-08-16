/**
 * GET /api/admin/stats
 *
 * Returns aggregate business metrics for the admin dashboard.
 * Protected by Clerk middleware (non-public route).
 */
import { NextResponse } from "next/server";
import { getAdminStats } from "@/lib/admin-stats";

export async function GET() {
  try {
    const stats = getAdminStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch admin stats" },
      { status: 500 }
    );
  }
}
