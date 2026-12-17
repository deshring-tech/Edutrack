/**
 * MODULE: Apple touch icon
 *
 * Purpose        The icon iOS shows when a parent adds EduTrack to their home
 *                screen. iOS ignores SVG here, so it must be a PNG.
 */

import { ImageResponse } from "next/og";
import { BrandIcon } from "@/lib/brand-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  // iOS rounds the corners itself, so draw it full-bleed.
  return new ImageResponse(<BrandIcon size={180} maskable />, size);
}
