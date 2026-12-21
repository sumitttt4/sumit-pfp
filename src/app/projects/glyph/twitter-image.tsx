import { projectOg } from "@/lib/projectOg";

export const alt = "Glyph: An AI design team for your brand";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return projectOg({ name: "Glyph", line: "An AI design team for your brand", status: "Live" });
}
