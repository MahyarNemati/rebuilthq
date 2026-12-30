import { OG_SIZE, shareImage } from "@/lib/og";

export const alt = "Rebuilth. See your next website before you call us.";
export const size = OG_SIZE;
export const contentType = "image/png";
export default function Image() { return shareImage("See your next website before you call us.", "#ff4f00", "#000000"); }
