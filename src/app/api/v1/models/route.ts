import { NextResponse } from "next/server";
import { listAvailableModels, getProviderStatus } from "@/lib/router";

export const dynamic = "force-dynamic";

export async function GET() {
  const models = listAvailableModels();
  const providers = getProviderStatus();

  return NextResponse.json({
    object: "list",
    data: models.map((m) => ({
      id: m.id,
      object: "model",
      created: Math.floor(Date.now() / 1000),
      owned_by: m.provider,
      free: m.free || false,
    })),
    providers: providers,
    service: "Nexus AI",
    version: "0.3.0",
  });
}
