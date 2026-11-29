import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Adrián Fernández López — Data Science and Engineering";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Portfolio", title: "Adrián Fernández", italic: "López." });
}
