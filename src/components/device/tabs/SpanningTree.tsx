"use client";

import { useState } from "react";

interface SpanningTreeProps {
  deviceName: string;
}

const stpSummary = [
  { label: "Protocole", value: "mstp" },
  { label: "Hello time(s)", value: "2" },
  { label: "Max age(s)", value: "20" },
  { label: "Forward delay(s)", value: "15" },
  { label: "Max hops", value: "—" },
  { label: "BPDU filter global", value: "—" },
  { label: "BPDU guard global", value: "—" },
  { label: "Portfast default", value: "—" },
  { label: "Loopguard default", value: "—" },
  { label: "Timestamp", value: "28/05/2026 16:15:00" },
];

const mockStpInstances = [
  {
    instance: "MST0",
    rootBridge: "spine1 (0000.0000.0001)",
    rootCost: 0,
    localBridge: "spine1 (0000.0000.0001)",
    designatedPort: "Ethernet1",
    state: "Forwarding",
  },
  {
    instance: "MST1",
    rootBridge: "spine1 (0000.0000.0001)",
    rootCost: 0,
    localBridge: "spine1 (0000.0000.0001)",
    designatedPort: "Ethernet2",
    state: "Forwarding",
  },
  {
    instance: "MST2",
    rootBridge: "spine2 (0000.0000.0002)",
    rootCost: 4,
    localBridge: "spine1 (0000.0000.0001)",
    designatedPort: "Ethernet3",
    state: "Blocking",
  },
];

const stateColor = (state: string) => {
  if (state === "Forwarding") return "bg-emerald-500/20 text-emerald-400";
  if (state === "Blocking") return "bg-red-500/20 text-red-400";
  return "bg-blue-500/20 text-blue-400";
};

export default function SpanningTree({ deviceName }: SpanningTreeProps) {
  const [ifaceFilter, setIfaceFilter] = useState("");
  const [vlanFilter, setVlanFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [blockedOnly, setBlockedOnly] = useState(false);

  const filtered = mockStpInstances.filter((inst) => {
    const matchIface = inst.designatedPort.toLowerCase().includes(ifaceFilter.toLowerCase());
    const matchVlan = inst.instance.toLowerCase().includes(vlanFilter.toLowerCase());
    const matchState = inst.state.toLowerCase().includes(stateFilter.toLowerCase());
    const matchBlocked = !blockedOnly || inst.state === "Blocking";
    return matchIface && matchVlan && matchState && matchBlocked;
  });

  return (
    <div className="space-y-6">
      {/* Summary section */}
      <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">
          Résumé Spanning Tree (équipement)
        </h2>
        <div className="divide-y divide-[#1e293b]">
          {stpSummary.map((row) => (
            <div key={row.label} className="flex items-center justify-between py-2.5 px-2">
              <span className="text-sm text-slate-400">{row.label}</span>
              <span className="text-sm text-slate-200 font-mono">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Instances section */}
      <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">
          Instances STP ({mockStpInstances.length})
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="text"
            placeholder="Interface"
            value={ifaceFilter}
            onChange={(e) => setIfaceFilter(e.target.value)}
            className="bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-36"
          />
          <input
            type="text"
            placeholder="VLAN"
            value={vlanFilter}
            onChange={(e) => setVlanFilter(e.target.value)}
            className="bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-28"
          />
          <input
            type="text"
            placeholder="État"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-32"
          />
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={blockedOnly}
              onChange={(e) => setBlockedOnly(e.target.checked)}
              className="w-4 h-4 rounded border-[#1e293b] bg-[#0f172a] accent-blue-500"
            />
            <span className="text-sm text-slate-400">Ports bloqués uniquement</span>
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#0f172a]">
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Instance</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Root Bridge</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Root Cost</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Local Bridge</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Designated Port</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">State</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inst, index) => (
                <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-200 font-mono font-medium">{inst.instance}</td>
                  <td className="px-4 py-3 text-sm text-slate-200">{inst.rootBridge}</td>
                  <td className="px-4 py-3 text-sm text-slate-400">{inst.rootCost}</td>
                  <td className="px-4 py-3 text-sm text-slate-200">{inst.localBridge}</td>
                  <td className="px-4 py-3 text-sm text-slate-200 font-mono">{inst.designatedPort}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${stateColor(inst.state)}`}>
                      {inst.state}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-slate-500">
                    No STP instances match the current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
