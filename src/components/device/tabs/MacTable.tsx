"use client";

import { useState } from "react";

interface MacTableProps {
  deviceName: string;
}

const mockMacEntries = [
  { vlan: 10, mac: "aa:bb:cc:dd:ee:01", type: "dynamic", interface: "Ethernet1" },
  { vlan: 10, mac: "aa:bb:cc:dd:ee:02", type: "dynamic", interface: "Ethernet2" },
  { vlan: 20, mac: "00:1c:73:ab:cd:01", type: "static", interface: "Port-Channel1" },
  { vlan: 20, mac: "00:1c:73:ab:cd:02", type: "dynamic", interface: "Ethernet3" },
  { vlan: 100, mac: "de:ad:be:ef:00:01", type: "dynamic", interface: "Ethernet5" },
  { vlan: 1, mac: "ff:ff:ff:ff:ff:ff", type: "static", interface: "CPU" },
  { vlan: 200, mac: "00:50:56:aa:bb:cc", type: "dynamic", interface: "Ethernet4" },
];

export default function MacTable({ deviceName }: MacTableProps) {
  const [filter, setFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "dynamic" | "static">("all");

  const filtered = mockMacEntries.filter((e) => {
    const matchText =
      e.mac.toLowerCase().includes(filter.toLowerCase()) ||
      e.interface.toLowerCase().includes(filter.toLowerCase()) ||
      String(e.vlan).includes(filter);
    const matchType = typeFilter === "all" || e.type === typeFilter;
    return matchText && matchType;
  });

  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">MAC Address Table — {deviceName}</h2>
        <span className="text-xs text-slate-400">{filtered.length} entries</span>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Filter by MAC, VLAN or Interface..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-80 bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as "all" | "dynamic" | "static")}
          className="bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value="all">All Types</option>
          <option value="dynamic">Dynamic</option>
          <option value="static">Static</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">VLAN</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">MAC Address</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Type</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Interface</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-200">{entry.vlan}</td>
                <td className="px-4 py-3 text-sm text-slate-200 font-mono">{entry.mac}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      entry.type === "dynamic"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    {entry.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-200">{entry.interface}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500">
                  No entries match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
