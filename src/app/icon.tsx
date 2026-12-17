/**
 * MODULE: Favicon
 *
 * Purpose        The browser-tab icon. The app previously had none, so every tab
 *                and bookmark showed the browser's generic globe.
 */

import { ImageResponse } from "next/og";
import { BrandIcon } from "@/lib/brand-icon";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<BrandIcon size={32} />, size);
}
