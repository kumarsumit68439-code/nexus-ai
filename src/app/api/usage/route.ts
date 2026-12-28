import { NextResponse } from "next/server";
import { loadUsage } from "@/lib/usage-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const usage = loadUsage();
  return NextResponse.json(usage);
}
