"use client";

import { useState, useEffect } from "react";
import { Network, Search, Loader2, AlertTriangle, RefreshCw } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// ── Types ─────────────────────────────────────────────────────────────────────

interface IpEntry {
  ip: string;
  device: string;
  interface: string;
  status: "used" | "available" | "gateway";
  subnet: string;
}

// ── Fallback data ─────────────────────────────────────────────────────────────

const FALLBACK_DATA: IpEntry[] = [
  { ip: "172.100.100.1",  device: "gateway",   interface: "eth0",        status: "gateway",   subnet: "172.100.100.0/24" },
  { ip: "172.100.100.2",  device: "spine1",    interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.3",  device: "spine2",    interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.4",  device: "leaf1a",    interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.5",  device: "leaf1b",    interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.6",  device: "svc2a",     interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.7",  device: "svc2b",     interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.8",  device: "l2leaf2a",  interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.9",  device: "l2leaf2b",  interface: "Management0", status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.10", device: "client1",   interface: "eth0",        status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.11", device: "client2",   interface: "eth0",        status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.12", device: "client3",   interface: "eth0",        status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.13", device: "client4",   interface: "eth0",        status: "used",      subnet: "172.100.100.0/24" },
  { ip: "172.100.100.14", device: "—",         interface: "—",           status: "available", subnet: "172.100.100.0/24" },
  { ip: "172.100.100.15", device: "—",         interface: "—",           status: "available", subnet: "172.100.100.0/24" },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function StatusPill({ status }: { status: IpEntry["status"] }) {
  const styles: Record<IpEntry["status"], string> = {
    used:      "bg-blue-500/10 text-blue-400 border-blue-500/20",
    available: "bg-slate-700/40 text-slate-400 border-slate-600/30",
    gateway:   "bg-amber-500/10 text-amber-400 border-amber-500/20",
  };
  const labels: Record<IpEntry["status"], string> = {
    used:      "Utilisée",
    available: "Disponible",
    gateway:   "Passerelle",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr>
      {Array.from({ length: 5 }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3.5 bg-slate-700/50 rounded animate-pulse w-3/4" />
        </td>
      ))}
    </tr>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function IpamPage() {
  const [entries, setEntries] = useState<IpEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  async function loadData() {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`${API_BASE}/ipam`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: IpEntry[] = await res.json();
      setEntries(data);
    } catch {
      setEntries(FALLBACK_DATA);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const filtered = entries.filter(
    (e) =>
      e.ip.includes(search) ||
      e.device.toLowerCase().includes(search.toLowerCase()) ||
      e.interface.toLowerCase().includes(search.toLowerCase())
  );

  const usedCount = entries.filter((e) => e.status === "used").length;
  const availableCount = entries.filter((e) => e.status === "available").length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">
            IPAM — Gestion des adresses IP
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Subnet principal : <span className="font-mono text-slate-400">172.100.100.0/24</span>
          </p>
        </div>
        <button
          onClick={loadData}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1a2236] border border-[#1e293b]
                     text-slate-400 hover:text-slate-100 hover:border-slate-500 text-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Rafraîchir
        </button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: "Adresses utilisées",
            value: loading ? "—" : usedCount,
            color: "text-blue-400",
            bg: "bg-blue-500/10 border-blue-500/20",
          },
          {
            label: "Adresses disponibles",
            value: loading ? "—" : availableCount,
            color: "text-slate-400",
            bg: "bg-slate-700/30 border-slate-600/20",
          },
          {
            label: "Subnet",
            value: "172.100.100.0/24",
            color: "text-amber-400",
            bg: "bg-amber-500/10 border-amber-500/20",
          },
        ].map((s) => (
          <div
            key={s.label}
            className={`rounded-lg border px-4 py-3 flex items-center justify-between ${s.bg}`}
          >
            <span className="text-slate-400 text-sm">{s.label}</span>
            <span className={`text-lg font-bold font-mono ${s.color}`}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Fallback warning */}
      {error && !loading && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-amber-500/5 border border-amber-500/20 text-amber-400 text-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          API indisponible — affichage des données statiques de référence.
        </div>
      )}

      {/* Search + table */}
      <div className="bg-[#1a2236] rounded-xl border border-[#1e293b] overflow-hidden">
        {/* Search bar */}
        <div className="px-4 py-3 border-b border-[#1e293b] flex items-center gap-3">
          <Network className="w-4 h-4 text-slate-500 shrink-0" />
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrer par IP, équipement ou interface…"
              className="w-full bg-[#0f172a] border border-[#1e293b] rounded-lg pl-8 pr-3 py-2
                         text-sm text-slate-100 placeholder-slate-600 outline-none
                         focus:border-blue-500 transition-colors"
            />
          </div>
          {!loading && (
            <span className="text-slate-500 text-xs shrink-0">
              {filtered.length} / {entries.length}
            </span>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1e293b]">
                {["Adresse IP", "Équipement", "Interface", "Statut", "Subnet"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-widest text-slate-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e293b]">
              {loading
                ? Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
                : filtered.map((entry) => (
                    <tr
                      key={entry.ip}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-sm text-slate-200 font-medium">
                        {entry.ip}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {entry.device !== "—" ? (
                          <span className="font-medium">{entry.device}</span>
                        ) : (
                          <span className="text-slate-600">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">
                        {entry.interface}
                      </td>
                      <td className="px-4 py-3">
                        <StatusPill status={entry.status} />
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">
                        {entry.subnet}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>

          {!loading && filtered.length === 0 && (
            <div className="py-12 text-center">
              <Search className="w-8 h-8 text-slate-700 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">Aucune adresse ne correspond à votre recherche.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
