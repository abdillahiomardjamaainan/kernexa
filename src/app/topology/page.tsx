"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { RefreshCw, AlertTriangle, ZoomIn } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// ── Types & static data ───────────────────────────────────────────────────────

type NodeRole = "spine" | "leaf" | "svc" | "l2leaf" | "client";

interface TopoNode {
  name: string;
  ip: string;
  role: NodeRole;
  status: "up" | "down";
}

const ROLE_META: Record<NodeRole, { label: string; color: string; border: string; badge: string }> = {
  spine:   { label: "Spine",        color: "text-purple-300", border: "border-purple-500/40", badge: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
  leaf:    { label: "Leaf",         color: "text-blue-300",   border: "border-blue-500/40",   badge: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  svc:     { label: "Service Leaf", color: "text-cyan-300",   border: "border-cyan-500/40",   badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
  l2leaf:  { label: "L2 Leaf",      color: "text-teal-300",   border: "border-teal-500/40",   badge: "bg-teal-500/10 text-teal-400 border-teal-500/20" },
  client:  { label: "Client",       color: "text-slate-300",  border: "border-slate-500/40",  badge: "bg-slate-700/40 text-slate-400 border-slate-600/30" },
};

const STATIC_TOPOLOGY: { spines: TopoNode[]; leafs: TopoNode[]; l2leafs: TopoNode[]; clients: TopoNode[] } = {
  spines: [
    { name: "spine1",   ip: "172.100.100.2",  role: "spine",  status: "up" },
    { name: "spine2",   ip: "172.100.100.3",  role: "spine",  status: "up" },
  ],
  leafs: [
    { name: "leaf1a",  ip: "172.100.100.4",  role: "leaf",   status: "up" },
    { name: "leaf1b",  ip: "172.100.100.5",  role: "leaf",   status: "up" },
    { name: "svc2a",   ip: "172.100.100.6",  role: "svc",    status: "up" },
    { name: "svc2b",   ip: "172.100.100.7",  role: "svc",    status: "up" },
  ],
  l2leafs: [
    { name: "l2leaf2a", ip: "172.100.100.8",  role: "l2leaf", status: "up" },
    { name: "l2leaf2b", ip: "172.100.100.9",  role: "l2leaf", status: "up" },
  ],
  clients: [
    { name: "client1",  ip: "172.100.100.10", role: "client", status: "up" },
    { name: "client2",  ip: "172.100.100.11", role: "client", status: "up" },
    { name: "client3",  ip: "172.100.100.12", role: "client", status: "up" },
    { name: "client4",  ip: "172.100.100.13", role: "client", status: "up" },
  ],
};

// ── Sub-components ─────────────────────────────────────────────────────────────

function NodeCard({ node, clickable = true }: { node: TopoNode; clickable?: boolean }) {
  const meta = ROLE_META[node.role];
  const inner = (
    <div
      className={`bg-[#1a2236] border ${meta.border} rounded-lg px-3 py-2.5 min-w-[110px]
                  hover:bg-[#1e2a42] transition-all duration-150 cursor-pointer select-none text-center`}
    >
      <div className="flex items-center justify-center gap-1.5 mb-1">
        <span
          className={`w-2 h-2 rounded-full shrink-0 ${
            node.status === "up" ? "bg-emerald-400" : "bg-red-500"
          }`}
        />
        <span className={`text-xs font-semibold ${meta.color}`}>{node.name}</span>
      </div>
      <p className="text-[10px] font-mono text-slate-500">{node.ip}</p>
      <span
        className={`inline-flex items-center mt-1.5 px-1.5 py-0.5 rounded text-[9px] font-medium border ${meta.badge}`}
      >
        {meta.label}
      </span>
    </div>
  );

  if (!clickable || node.role === "client") return inner;

  return (
    <Link href={`/inventory/${node.name}`} className="block">
      {inner}
    </Link>
  );
}

function TierLabel({ label }: { label: string }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 text-center mb-2">
      {label}
    </p>
  );
}

// Vertical connector bar between tiers
function Connector({ count = 1 }: { count?: number }) {
  return (
    <div className="flex justify-center gap-8 my-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="w-px h-6 bg-gradient-to-b from-slate-600 to-slate-700" />
      ))}
    </div>
  );
}

// Horizontal bus line
function BusLine() {
  return (
    <div className="relative flex items-center justify-center my-1">
      <div className="absolute w-full h-px bg-slate-700" />
      <div className="relative z-10 flex gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="w-px h-5 bg-slate-600" />
        ))}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function TopologyPage() {
  const [topo, setTopo] = useState(STATIC_TOPOLOGY);
  const [loading, setLoading] = useState(false);
  const [fallback, setFallback] = useState(false);

  async function loadTopology() {
    setLoading(true);
    setFallback(false);
    try {
      const res = await fetch(`${API_BASE}/topology`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      // Attempt to map API response; fall back to static on shape mismatch
      if (data?.spines && data?.leafs) {
        setTopo(data);
      } else {
        throw new Error("Unexpected shape");
      }
    } catch {
      setTopo(STATIC_TOPOLOGY);
      setFallback(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTopology();
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">Topologie réseau</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Architecture Spine-Leaf — Paris-DC1
          </p>
        </div>
        <button
          onClick={loadTopology}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1a2236] border border-[#1e293b]
                     text-slate-400 hover:text-slate-100 hover:border-slate-500 text-sm transition-colors
                     disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Rafraîchir
        </button>
      </div>

      {fallback && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-amber-500/5 border border-amber-500/20 text-amber-400 text-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          API indisponible — topologie statique affichée.
        </div>
      )}

      {/* Topology canvas */}
      <div className="bg-[#1a2236] border border-[#1e293b] rounded-xl p-6 overflow-x-auto">
        <div className="min-w-[600px]">

          {/* Legend */}
          <div className="flex items-center justify-end gap-4 mb-6">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs text-slate-500">En ligne</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-xs text-slate-500">Hors ligne</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ZoomIn className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-xs text-slate-500">Cliquez sur un switch pour le détail</span>
            </div>
          </div>

          {/* Tier: Spines */}
          <TierLabel label="Spines" />
          <div className="flex justify-center gap-8">
            {topo.spines.map((n) => <NodeCard key={n.name} node={n} />)}
          </div>

          {/* Spine → Leaf connectors */}
          <div className="flex justify-center gap-8 mt-2">
            {topo.spines.map((n) => (
              <div key={n.name} className="flex gap-6">
                {topo.leafs.map((l) => (
                  <div key={l.name} className="w-px h-8 bg-gradient-to-b from-slate-600 to-slate-700" />
                ))}
              </div>
            ))}
          </div>

          {/* Horizontal bus */}
          <div className="relative mx-auto my-0" style={{ maxWidth: "640px" }}>
            <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-700 -translate-y-1/2" />
            <div className="relative flex justify-center gap-6">
              {topo.leafs.map((n) => (
                <div key={n.name} className="w-px h-6 bg-slate-600" />
              ))}
            </div>
          </div>

          {/* Tier: Leafs */}
          <TierLabel label="Leafs / Service Leafs" />
          <div className="flex justify-center gap-6">
            {topo.leafs.map((n) => <NodeCard key={n.name} node={n} />)}
          </div>

          {/* Leaf → L2Leaf */}
          <div className="flex justify-center gap-16 mt-2">
            {topo.l2leafs.map((n) => (
              <div key={n.name} className="w-px h-8 bg-gradient-to-b from-slate-600 to-slate-700" />
            ))}
          </div>

          {/* Tier: L2 Leafs */}
          <TierLabel label="L2 Leafs" />
          <div className="flex justify-center gap-8">
            {topo.l2leafs.map((n) => <NodeCard key={n.name} node={n} />)}
          </div>

          {/* L2 → Clients */}
          <div className="flex justify-center gap-10 mt-2">
            {topo.clients.map((n) => (
              <div key={n.name} className="w-px h-8 bg-gradient-to-b from-slate-600 to-slate-700" />
            ))}
          </div>

          {/* Tier: Clients */}
          <TierLabel label="Clients" />
          <div className="flex justify-center gap-6">
            {topo.clients.map((n) => <NodeCard key={n.name} node={n} clickable={false} />)}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Spines",        count: topo.spines.length,  color: "text-purple-400" },
          { label: "Leafs",         count: topo.leafs.length,   color: "text-blue-400" },
          { label: "L2 Leafs",      count: topo.l2leafs.length, color: "text-teal-400" },
          { label: "Clients",       count: topo.clients.length, color: "text-slate-400" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-[#1a2236] border border-[#1e293b] rounded-lg px-4 py-3 flex items-center justify-between"
          >
            <span className="text-slate-400 text-sm">{s.label}</span>
            <span className={`text-xl font-bold ${s.color}`}>{s.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
