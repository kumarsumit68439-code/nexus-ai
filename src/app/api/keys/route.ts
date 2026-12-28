import { NextRequest, NextResponse } from "next/server";
import { loadKeys, saveKeys, setKey, deleteKey } from "@/lib/keys-store";
import { getAllProviders } from "@/lib/providers";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const stored = loadKeys();
  const providers = getAllProviders();

  const status = providers.map((p) => {
    const hasStored = !!stored[p.envKey];
    const hasEnv =
      typeof process !== "undefined" &&
      !!process.env[p.envKey] &&
      process.env[p.envKey]!.trim().length > 5;

    return {
      id: p.id,
      name: p.name,
      envKey: p.envKey,
      hasKey: hasStored || hasEnv,
      source: hasStored ? "dashboard" : hasEnv ? "env" : null,
      preview: hasStored
        ? "••••" + stored[p.envKey].slice(-4)
        : hasEnv
        ? "••••env"
        : null,
    };
  });

  return NextResponse.json({ keys: status });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const incoming = body.keys || body;

    if (typeof incoming !== "object" || incoming === null) {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    const current = loadKeys();
    for (const [envKey, value] of Object.entries(incoming)) {
      if (typeof value === "string") {
        if (value.trim().length < 6) {
          delete current[envKey];
        } else {
          current[envKey] = value.trim();
        }
      }
    }
    saveKeys(current);

    return NextResponse.json({ ok: true, message: "Keys saved" });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json();
    const envKey = body.envKey;
    if (!envKey) {
      return NextResponse.json({ error: "envKey required" }, { status: 400 });
    }
    deleteKey(envKey);
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
