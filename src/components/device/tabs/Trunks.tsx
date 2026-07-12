"use client";

import { useState } from "react";

interface TrunksProps {
  deviceName: string;
}

const mockTrunks = [
  {
    interface: "Ethernet1",
    mode: "trunk",
    nativeVlan: 1,
    allowedVlans: "1-4094",
    status: "up",
  },
  {
    interface: "Ethernet2",
    mode: "trunk",
    nativeVlan: 1,
    allowedVlans: "10,20,100",
    status: "up",
  },
  {
    interface: "Ethernet3",
    mode: "trunk",
    nativeVlan: 1,
    allowedVlans: "10,20,100,200",
    status: "up",
  },
  {
    interface: "Port-Channel1",
    mode: "trunk",
    nativeVlan: 1,
    allowedVlans: "10,20",
    status: "up",
  },
  {
    interface: "Port-Channel2",
    mode: "trunk",
    nativeVlan: 100,
    allowedVlans: "100,200",
    status: "down",
  },
];

export default function Trunks({ deviceName }: TrunksProps) {
  const [filter, setFilter] = useState("");

  const filtered = mockTrunks.filter(
    (t) =>
      t.interface.toLowerCase().includes(filter.toLowerCase()) ||
      t.allowedVlans.includes(filter) ||
      String(t.nativeVlan).includes(filter)
  );

  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">Trunk Interfaces — {deviceName}</h2>
        <span className="text-xs text-slate-400">{filtered.length} trunks</span>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Filter by interface or VLANs..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-80 bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Interface</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Mode</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Native VLAN</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Allowed VLANs</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((trunk, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-200 font-mono">{trunk.interface}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      trunk.status === "up"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {trunk.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="bg-blue-500/20 text-blue-400 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium">
                    {trunk.mode}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-200">{trunk.nativeVlan}</td>
                <td className="px-4 py-3 text-sm text-slate-400 font-mono">{trunk.allowedVlans}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500">
                  No trunks match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
