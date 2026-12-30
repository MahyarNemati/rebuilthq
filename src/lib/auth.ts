import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

const ADMIN_API_KEY = process.env.ADMIN_API_KEY;

export function validateApiKey(request: Request): boolean {
  if (!ADMIN_API_KEY) return false; // No key configured means nobody gets in
  const given = Buffer.from(request.headers.get("x-api-key") ?? "");
  const wanted = Buffer.from(ADMIN_API_KEY);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { error: "Unauthorized" },
    { status: 401 }
  );
}

export function rateLimitedResponse() {
  return NextResponse.json(
    { error: "Too many requests. Please try again later." },
    { status: 429 }
  );
}
