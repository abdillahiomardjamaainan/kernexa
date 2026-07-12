"use client";

import Link from "next/link";
import {
  MapPin,
  Server,
  CheckCircle2,
  Building2,
  ChevronRight,
} from "lucide-react";

// ── Static data ───────────────────────────────────────────────────────────────

interface DeviceEntry {
  name: string;
  ip: string;
}

interface DeviceGroup {
  role: string;
  color: string;
  devices: DeviceEntry[];
}

interface Site {
  id: string;
  name: string;
  location: string;
  deviceCount: number;
  status: "Actif" | "Inactif" | "Dégradé";
  groups: DeviceGroup[];
}

const SITES: Site[] = [
  {
    id: "paris-dc1",
    name: "Paris-DC1",
    location: "Paris, France",
    deviceCount: 8,
    status: "Actif",
    groups: [
      {
        role: "Spines",
        color: "text-purple-400",
        devices: [
          { name: "spine1", ip: "172.100.100.2" },
          { name: "spine2", ip: "172.100.100.3" },
        ],
      },
      {
        role: "Leafs",
        color: "text-blue-400",
        devices: [
          { name: "leaf1a", ip: "172.100.100.4" },
          { name: "leaf1b", ip: "172.100.100.5" },
        ],
      },
      {
        role: "Service Leafs",
        color: "text-cyan-400",
        devices: [
          { name: "svc2a", ip: "172.100.100.6" },
          { name: "svc2b", ip: "172.100.100.7" },
        ],
      },
      {
        role: "L2 Leafs",
        color: "text-teal-400",
        devices: [
          { name: "l2leaf2a", ip: "172.100.100.8" },
          { name: "l2leaf2b", ip: "172.100.100.9" },
        ],
      },
    ],
  },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Site["status"] }) {
  const styles: Record<Site["status"], string> = {
    Actif: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Inactif: "bg-slate-700/40 text-slate-400 border-slate-600/30",
    Dégradé: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === "Actif"
            ? "bg-emerald-400"
            : status === "Dégradé"
            ? "bg-amber-400"
            : "bg-slate-500"
        }`}
      />
      {status}
    </span>
  );
}

function DeviceGroupRow({ group }: { group: DeviceGroup }) {
  return (
    <div className="py-2 border-b border-[#1e293b] last:border-0">
      <p className={`text-[10px] font-semibold uppercase tracking-widest mb-1.5 ${group.color}`}>
        {group.role}
      </p>
      <div className="flex flex-wrap gap-2">
        {group.devices.map((d) => (
          <Link
            key={d.name}
            href={`/inventory/${d.name}`}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0f172a] border border-[#1e293b]
                       text-xs text-slate-300 hover:text-blue-300 hover:border-blue-500/40 transition-all"
          >
            <Server className="w-3 h-3 shrink-0 text-slate-500" />
            <span className="font-medium">{d.name}</span>
            <span className="text-slate-600 font-mono">{d.ip}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function SiteCard({ site }: { site: Site }) {
  return (
    <div className="bg-[#1a2236] border border-[#1e293b] rounded-xl overflow-hidden">
      {/* Card header */}
      <div className="px-5 py-4 border-b border-[#1e293b] flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-slate-100 font-semibold text-base">{site.name}</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3 h-3 text-slate-500" />
              <span className="text-slate-500 text-xs">{site.location}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={site.status} />
      </div>

      {/* Stats row */}
      <div className="px-5 py-3 border-b border-[#1e293b] flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-slate-500" />
          <span className="text-slate-300 text-sm font-medium">{site.deviceCount}</span>
          <span className="text-slate-500 text-xs">équipements</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-300 text-sm font-medium">{site.deviceCount}</span>
          <span className="text-slate-500 text-xs">actifs</span>
        </div>
        <div className="ml-auto">
          <Link
            href="/topology"
            className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            Voir topologie
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Device groups */}
      <div className="px-5 py-3 space-y-0">
        {site.groups.map((g) => (
          <DeviceGroupRow key={g.role} group={g} />
        ))}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function SitesPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Sites</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          Gestion des sites et des équipements associés
        </p>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Sites actifs", value: "1 / 1", accent: "text-emerald-400" },
          { label: "Équipements total", value: "8", accent: "text-slate-100" },
          { label: "Alertes actives", value: "0", accent: "text-slate-100" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-[#1a2236] border border-[#1e293b] rounded-lg px-4 py-3 flex items-center justify-between"
          >
            <span className="text-slate-400 text-sm">{stat.label}</span>
            <span className={`text-lg font-bold ${stat.accent}`}>{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Site cards */}
      <div className="space-y-4">
        {SITES.map((site) => (
          <SiteCard key={site.id} site={site} />
        ))}
      </div>
    </div>
  );
}
