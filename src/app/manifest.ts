/**
 * MODULE: Web app manifest
 *
 * Purpose        Let a parent or teacher add EduTrack to their home screen and
 *                open it like an app — full screen, its own icon, no browser bar.
 *
 * WHY IT MATTERS FOR THIS PRODUCT
 *  Parents here live in WhatsApp and do not go looking for websites. An icon
 *  next to WhatsApp that opens straight onto their child's updates is the
 *  difference between checking it and forgetting it exists. It is also the
 *  foundation for web push, the cheapest notification channel available.
 *
 *  `start_url` is /app, which routes each role to their own home (or to sign-in
 *  when the session has expired), so the installed icon always lands somewhere
 *  useful.
 */

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EduTrack",
    short_name: "EduTrack",
    description:
      "Attendance, homework and test results for your child, from their tutor.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fbfaf7",
    theme_color: "#075e54",
    icons: [
      { src: "/pwa-icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/pwa-icon/maskable-192",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/pwa-icon/maskable-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
