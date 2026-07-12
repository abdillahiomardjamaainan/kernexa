"use client";

import { useState } from "react";

interface NeighborsProps {
  deviceName: string;
}

const mockNeighbors = [
  {
    localInterface: "Ethernet1",
    neighbor: "spine2",
    remoteInterface: "Ethernet1",
    platform: "Arista cEOS 4.35.0F",
    capability: "Router",
  },
  {
    localInterface: "Ethernet2",
    neighbor: "leaf1a",
    remoteInterface: "Ethernet49",
    platform: "Arista cEOS 4.35.0F",
    capability: "Router",
  },
  {
    localInterface: "Ethernet3",
    neighbor: "leaf1b",
    remoteInterface: "Ethernet49",
    platform: "Arista cEOS 4.35.0F",
    capability: "Router",
  },
  {
    localInterface: "Ethernet4",
    neighbor: "svc2a",
    remoteInterface: "Ethernet49",
    platform: "Arista cEOS 4.35.0F",
    capability: "Router",
  },
  {
    localInterface: "Ethernet5",
    neighbor: "svc2b",
    remoteInterface: "Ethernet49",
    platform: "Arista cEOS 4.35.0F",
    capability: "Router",
  },
  {
    localInterface: "Management0",
    neighbor: "mgmt-switch",
    remoteInterface: "GigabitEthernet0/1",
    platform: "Cisco IOS",
    capability: "Switch",
  },
];

export default function Neighbors({ deviceName }: NeighborsProps) {
  const [filter, setFilter] = useState("");

  const filtered = mockNeighbors.filter(
    (n) =>
      n.neighbor.toLowerCase().includes(filter.toLowerCase()) ||
      n.localInterface.toLowerCase().includes(filter.toLowerCase()) ||
      n.remoteInterface.toLowerCase().includes(filter.toLowerCase()) ||
      n.platform.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">LLDP Neighbors — {deviceName}</h2>
        <span className="text-xs text-slate-400">{filtered.length} neighbors</span>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Filter by neighbor, interface or platform..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-80 bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Local Interface</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Neighbor</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Remote Interface</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Platform</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Capability</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-200 font-mono">{entry.localInterface}</td>
                <td className="px-4 py-3 text-sm">
                  <span className="text-blue-400 font-medium">{entry.neighbor}</span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-200 font-mono">{entry.remoteInterface}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{entry.platform}</td>
                <td className="px-4 py-3 text-sm">
                  <span className="bg-blue-500/20 text-blue-400 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium">
                    {entry.capability}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500">
                  No neighbors match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
