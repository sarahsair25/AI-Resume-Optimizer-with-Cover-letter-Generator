import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/lib/redis";
export async function GET(_req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) {
  try {
    const { jobId } = await params;
    if (!jobId) return NextResponse.json({ error: "Missing jobId" }, { status: 400 });
    const job = await redis.get(`export:${jobId}`);
    if (!job) return NextResponse.json({ status: "not_found" }, { status: 404 });
    return NextResponse.json(job);
  } catch { return NextResponse.json({ error: "Failed" }, { status: 500 }); }
}
