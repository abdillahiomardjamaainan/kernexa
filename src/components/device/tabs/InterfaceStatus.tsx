"use client";

import { useState } from "react";

interface InterfaceStatusProps {
  deviceName: string;
}

const mockInterfaces = [
  {
    name: "Ethernet1",
    status: "up",
    speed: "10G",
    duplex: "full",
    description: "To spine2 Ethernet1",
    mtu: 9214,
    errorsIn: 0,
    errorsOut: 0,
  },
  {
    name: "Ethernet2",
    status: "up",
    speed: "10G",
    duplex: "full",
    description: "To leaf1a Ethernet49",
    mtu: 9214,
    errorsIn: 0,
    errorsOut: 2,
  },
  {
    name: "Ethernet3",
    status: "up",
    speed: "10G",
    duplex: "full",
    description: "To leaf1b Ethernet49",
    mtu: 9214,
    errorsIn: 0,
    errorsOut: 0,
  },
  {
    name: "Ethernet4",
    status: "down",
    speed: "10G",
    duplex: "full",
    description: "To svc2a Ethernet49",
    mtu: 9214,
    errorsIn: 14,
    errorsOut: 0,
  },
  {
    name: "Ethernet5",
    status: "up",
    speed: "10G",
    duplex: "full",
    description: "To svc2b Ethernet49",
    mtu: 9214,
    errorsIn: 0,
    errorsOut: 0,
  },
  {
    name: "Ethernet6",
    status: "down",
    speed: "1G",
    duplex: "auto",
    description: "",
    mtu: 1500,
    errorsIn: 0,
    errorsOut: 0,
  },
  {
    name: "Management0",
    status: "up",
    speed: "1G",
    duplex: "full",
    description: "OOB Management",
    mtu: 1500,
    errorsIn: 0,
    errorsOut: 0,
  },
  {
    name: "Loopback0",
    status: "up",
    speed: "—",
    duplex: "—",
    description: "Router-ID",
    mtu: 65535,
    errorsIn: 0,
    errorsOut: 0,
  },
];

export default function InterfaceStatus({ deviceName }: InterfaceStatusProps) {
  const [filter, setFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "up" | "down">("all");

  const filtered = mockInterfaces.filter((iface) => {
    const matchText =
      iface.name.toLowerCase().includes(filter.toLowerCase()) ||
      iface.description.toLowerCase().includes(filter.toLowerCase());
    const matchStatus = statusFilter === "all" || iface.status === statusFilter;
    return matchText && matchStatus;
  });

  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">Interface Status — {deviceName}</h2>
        <div className="flex gap-3 text-xs text-slate-400">
          <span className="text-emerald-400">{mockInterfaces.filter((i) => i.status === "up").length} up</span>
          <span className="text-red-400">{mockInterfaces.filter((i) => i.status === "down").length} down</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Filter by interface or description..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-80 bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "all" | "up" | "down")}
          className="bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value="all">All Status</option>
          <option value="up">Up</option>
          <option value="down">Down</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Interface</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Speed</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Duplex</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Description</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">MTU</th>
              <th className="text-right px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Errors In</th>
              <th className="text-right px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Errors Out</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((iface, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-200 font-mono">{iface.name}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      iface.status === "up"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {iface.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-200">{iface.speed}</td>
                <td className="px-4 py-3 text-sm text-slate-200">{iface.duplex}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{iface.description || "—"}</td>
                <td className="px-4 py-3 text-sm text-slate-200">{iface.mtu}</td>
                <td className={`px-4 py-3 text-sm text-right ${iface.errorsIn > 0 ? "text-red-400" : "text-slate-400"}`}>
                  {iface.errorsIn}
                </td>
                <td className={`px-4 py-3 text-sm text-right ${iface.errorsOut > 0 ? "text-red-400" : "text-slate-400"}`}>
                  {iface.errorsOut}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-sm text-slate-500">
                  No interfaces match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
