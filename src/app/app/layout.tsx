/**
 * MODULE: Application shell
 *
 * Purpose        The frame every signed-in page renders inside.
 * Responsibility Session lookup, the header, navigation and sign-out.
 * Dependencies   session, AppNav (navigation is cosmetic; each page still
 *                authorises its own data).
 *
 * The navigation shown here is a convenience, not a control. Hiding a link does
 * not protect the route behind it — that is `rbac.ts`'s job, enforced on every
 * data access.
 */

import Link from "next/link";
import { redirect } from "next/navigation";
import { GraduationCap, LogOut } from "lucide-react";
import { getSession } from "@/lib/auth/session";
import { logoutAction } from "@/app/(auth)/login/actions";
import { AppNav } from "./AppNav";

export default async function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();

  // Middleware normally catches this; re-checking here covers the case where a
  // session expires between the middleware check and the render.
  if (!session) redirect("/login");

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-hairline bg-brand-900">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-3 py-2.5">
          <Link href="/app" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-white/15">
              <GraduationCap size={18} color="#fff" aria-hidden="true" />
            </div>
            <span className="font-display text-base font-bold text-white">EduTrack</span>
          </Link>

          <AppNav role={session.role} variant="header" />

          <form action={logoutAction} className="ml-auto">
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12.5px] font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <LogOut size={16} aria-hidden="true" />
              {/*
                Visually hidden on phones, but still announced — `display:none`
                here used to leave screen readers with a nameless button.
              */}
              <span className="sr-only sm:not-sr-only">Sign out</span>
            </button>
          </form>
        </div>
      </header>

      {/* Bottom padding on phones keeps content clear of the tab bar. */}
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-3 pb-24 pt-4 sm:pb-6">
        {children}
      </main>

      <AppNav role={session.role} variant="tabbar" />
    </div>
  );
}
