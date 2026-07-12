"use client";

import { useState } from "react";

interface VLANsProps {
  deviceName: string;
}

const mockVlans = [
  {
    id: 1,
    name: "default",
    status: "active",
    interfaces: ["Ethernet1", "Ethernet2", "Ethernet3"],
  },
  {
    id: 10,
    name: "VLAN_CLIENT_A",
    status: "active",
    interfaces: ["Ethernet4", "Ethernet5", "Port-Channel1"],
  },
  {
    id: 20,
    name: "VLAN_CLIENT_B",
    status: "active",
    interfaces: ["Ethernet6", "Port-Channel1"],
  },
  {
    id: 100,
    name: "VLAN_INFRA",
    status: "active",
    interfaces: ["Ethernet7", "Ethernet8", "Ethernet9"],
  },
  {
    id: 200,
    name: "VLAN_MGMT",
    status: "suspended",
    interfaces: [],
  },
];

export default function VLANs({ deviceName }: VLANsProps) {
  const [filter, setFilter] = useState("");

  const filtered = mockVlans.filter(
    (v) =>
      String(v.id).includes(filter) ||
      v.name.toLowerCase().includes(filter.toLowerCase()) ||
      v.status.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">VLANs — {deviceName}</h2>
        <span className="text-xs text-slate-400">{filtered.length} VLANs</span>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Filter by VLAN ID, name or status..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-80 bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">VLAN ID</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Name</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Interfaces</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((vlan, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-200 font-mono font-semibold">{vlan.id}</td>
                <td className="px-4 py-3 text-sm text-slate-200">{vlan.name}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      vlan.status === "active"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {vlan.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  {vlan.interfaces.length === 0 ? (
                    <span className="text-slate-500">—</span>
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {vlan.interfaces.map((iface) => (
                        <span
                          key={iface}
                          className="bg-[#0f172a] border border-[#1e293b] text-slate-300 px-2 py-0.5 rounded text-xs font-mono"
                        >
                          {iface}
                        </span>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500">
                  No VLANs match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
