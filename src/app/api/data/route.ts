import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/database";

export async function GET() {
  const data = await readDatabase();
  return NextResponse.json(data);
}
