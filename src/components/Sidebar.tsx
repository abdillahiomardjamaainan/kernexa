"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Server,
  MapPin,
  Network,
  GitBranch,
  Search,
  Settings,
  User,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const mainNavItems: NavItem[] = [
  { label: "Tableau de bord", href: "/", icon: LayoutDashboard },
  { label: "Inventaire", href: "/inventory", icon: Server },
  { label: "Sites", href: "/sites", icon: MapPin },
  { label: "IPAM", href: "/ipam", icon: Network },
  { label: "Topologie", href: "/topology", icon: GitBranch },
  { label: "Diagnostics", href: "/diagnostics", icon: Search },
];

const adminNavItems: NavItem[] = [
  { label: "Administration", href: "/admin", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const navItemClass = (href: string) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-md mx-2 text-sm font-medium transition-colors cursor-pointer ${
      isActive(href)
        ? "bg-blue-600/20 text-blue-400 border-l-2 border-blue-500 pl-[14px]"
        : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
    }`;

  return (
    <aside className="fixed top-0 left-0 h-screen w-60 bg-[#111827] border-r border-[#1e293b] flex flex-col z-30">
      {/* Logo area */}
      <div className="flex flex-col items-start px-6 py-5 border-b border-[#1e293b]">
        <div className="flex items-center gap-3">
          {/* App logo placeholder — replace src with your logo */}
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
            {/* <img src="/logo-app.png" alt="NetOrches" className="w-full h-full object-contain" /> */}
            <Network className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-100 font-semibold text-base tracking-tight">
                NetOrches
              </span>
              <span className="text-slate-500 text-xs font-normal mt-0.5">
                v1.0.0
              </span>
            </div>
            {/* Axians logo placeholder — replace with <img> when ready */}
            {/* <img src="/logo-axians.png" alt="Axians" className="h-3 mt-0.5 opacity-70" /> */}
            <span className="text-blue-400 text-[10px] font-semibold tracking-widest uppercase">
              axians
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-0.5">
          {mainNavItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={navItemClass(item.href)}>
                <item.icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Admin section */}
        <div className="mt-6">
          <p className="px-6 mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Admin
          </p>
          <ul className="space-y-0.5">
            {adminNavItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navItemClass(item.href)}>
                  <item.icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* User info at bottom */}
      <div className="px-4 py-4 border-t border-[#1e293b]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-600/30 border border-blue-500/40 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-blue-400" />
          </div>
          <div className="min-w-0">
            <p className="text-slate-100 text-sm font-medium leading-none truncate">
              admin
            </p>
            <p className="text-slate-500 text-xs mt-1 truncate">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
