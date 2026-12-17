/**
 * MODULE: Install icons
 *
 * Purpose        Serve the PNG icons the web app manifest points at.
 * Responsibility 192px and 512px, each in a plain and a maskable variant.
 *
 * Android needs both sizes to offer "Install app", and a maskable variant so
 * launchers that crop icons to a circle don't cut the mark off.
 *
 * Served at /pwa-icon/192, /pwa-icon/512, /pwa-icon/maskable-512 …
 */

import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { BrandIcon } from "@/lib/brand-icon";

const VARIANTS: Record<string, { size: number; maskable: boolean }> = {
  "192": { size: 192, maskable: false },
  "512": { size: 512, maskable: false },
  "maskable-192": { size: 192, maskable: true },
  "maskable-512": { size: 512, maskable: true },
};

/** Prerender every variant at build time; nothing here varies per request. */
export function generateStaticParams() {
  return Object.keys(VARIANTS).map((size) => ({ size }));
}

export const dynamicParams = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ size: string }> },
) {
  const { size } = await params;
  const variant = VARIANTS[size];
  if (!variant) notFound();

  return new ImageResponse(
    <BrandIcon size={variant.size} maskable={variant.maskable} />,
    { width: variant.size, height: variant.size },
  );
}
