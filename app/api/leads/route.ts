import { NextResponse } from "next/server";
import { leads } from "@/data/leads";

export async function GET() {
  return NextResponse.json(leads);
}