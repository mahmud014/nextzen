import { NextResponse } from "next/server";
import { getSettings, DEFAULT_SETTINGS } from "@/lib/server-catalog";

export async function GET() {
  try {
    return NextResponse.json({ settings: await getSettings() });
  } catch {
    return NextResponse.json({ settings: DEFAULT_SETTINGS });
  }
}
