import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const count = searchParams.get("count") || "5";
  const res = await fetch(`https://randomuser.me/api/?results=${count}`);
  const data = await res.json();
  return NextResponse.json(data);
}
