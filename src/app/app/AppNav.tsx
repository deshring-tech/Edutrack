"use client";

/**
 * MODULE: Application navigation
 *
 * Purpose        Let each role move between their screens, on a phone and on a
 *                desktop.
 * Responsibility Role-filtered links, the "you are here" state, and two
 *                layouts: inline in the header from `sm` up, and a labelled tab
 *                bar along the bottom on phones.
 *
 * WHY A BOTTOM TAB BAR ON PHONES
 *  The header used to keep its icons on a phone but hide every label with
 *  `display:none`. That left a teacher looking at an unexplained person-tick
 *  icon, gave screen readers links with no name at all, and — because Settings
 *  was only reachable through the hidden name — made changing a password
 *  impossible on a phone. Labelled tabs at the bottom, in thumb reach, are the
 *  pattern every app these users already have follows.
 *
 * Navigation is a convenience, not a control: every route still authorises its
 * own data in `rbac.ts`.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CircleUser,
  LayoutDashboard,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ROLE, type Role } from "@/domain/enums";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  roles: Role[];
  /** Path prefixes under which this item counts as the current screen. */
  activeFor: string[];
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/app/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: [ROLE.OWNER],
    activeFor: ["/app/dashboard"],
  },
  {
    href: "/app/batches",
    label: "My batches",
    icon: UserCheck,
    roles: [ROLE.OWNER, ROLE.TEACHER],
    // A student's page is reached from their batch, so it belongs here.
    activeFor: ["/app/batches", "/app/students"],
  },
  {
    href: "/app/children",
    label: "My children",
    icon: Users,
    roles: [ROLE.PARENT],
    activeFor: ["/app/children"],
  },
  {
    href: "/app/admin/staff",
    label: "Manage",
    icon: Building2,
    roles: [ROLE.OWNER],
    activeFor: ["/app/admin"],
  },
  {
    href: "/app/settings",
    label: "Settings",
    icon: CircleUser,
    roles: [ROLE.OWNER, ROLE.TEACHER, ROLE.PARENT],
    activeFor: ["/app/settings"],
  },
];

function isActive(pathname: string, item: NavItem): boolean {
  return item.activeFor.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

interface AppNavProps {
  role: Role;
  variant: "header" | "tabbar";
}

export function AppNav({ role, variant }: AppNavProps) {
  const pathname = usePathname();
  const items = NAV_ITEMS.filter((item) => item.roles.includes(role));

  if (variant === "header") {
    return (
      <nav aria-label="Main" className="ml-2 hidden flex-1 items-center gap-1 sm:flex">
        {items.map((item) => {
          const active = isActive(pathname, item);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                active
                  ? "bg-white/15 text-white"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <item.icon size={14} aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-white pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <ul className="flex">
        {items.map((item) => {
          const active = isActive(pathname, item);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[11px] font-semibold ${
                  active ? "text-brand-900" : "text-gray-500"
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                    active ? "bg-brand-100" : ""
                  }`}
                >
                  <item.icon size={19} aria-hidden="true" />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
