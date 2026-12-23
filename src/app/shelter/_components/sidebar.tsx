"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PawPrint,
  HeartHandshake,
  CreditCard,
  Settings,
  Calendar,
  Users,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import Logo from "@/components/reusables/logo";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
}

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/shelter",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    title: "Pets",
    href: "/shelter/pets",
    icon: PawPrint,
  },
  {
    title: "Adoptions",
    href: "/shelter/adoptions",
    icon: HeartHandshake,
  },
  {
    title: "Appointment",
    href: "/shelter/appointment",
    icon: Calendar,
  },
  {
    title: "Staff",
    href: "/shelter/staff",
    icon: Users,
  },
  {
    title: "Stripe",
    href: "/shelter/stripe",
    icon: CreditCard,
  },
  {
    title: "Settings",
    href: "/shelter/settings",
    icon: Settings,
  },
];

export function ShelterSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-sidebar text-sidebar-foreground shadow-xs">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-6">
        <Link href="/shelter" className="flex items-center gap-2">
          <Logo />
        </Link>
      </div>

      {/* Shelter Profile / Badge */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/50 p-3 text-sidebar-accent-foreground border border-sidebar-border/40">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex-1 truncate">
            <p className="text-sm font-semibold leading-none truncate">Shelter Portal</p>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">Verified Partner</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-2">
        <div className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Management
        </div>
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform group-hover:scale-110",
                    isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
                <span>{item.title}</span>
              </div>
              {isActive && (
                <ChevronRight className="h-4 w-4 text-primary-foreground/70" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Public Link */}
      <div className="border-t border-sidebar-border p-4">
        <Link
          href="/"
          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="h-3.5 w-3.5" />
            Back to Public Site
          </span>
        </Link>
      </div>
    </aside>
  );
}
