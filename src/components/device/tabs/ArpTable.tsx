"use client";

import { useState } from "react";

interface ArpTableProps {
  deviceName: string;
}

const mockArpEntries = [
  { ip: "172.100.100.3", mac: "00:1c:73:00:00:02", interface: "Management0", age: "0:00:42" },
  { ip: "172.100.100.4", mac: "00:1c:73:00:00:03", interface: "Ethernet1", age: "0:01:15" },
  { ip: "172.100.100.5", mac: "00:1c:73:00:00:04", interface: "Ethernet2", age: "0:03:07" },
  { ip: "172.100.100.10", mac: "aa:bb:cc:dd:ee:01", interface: "Vlan10", age: "0:05:33" },
  { ip: "172.100.100.11", mac: "aa:bb:cc:dd:ee:02", interface: "Vlan10", age: "0:12:58" },
  { ip: "172.100.100.1", mac: "00:50:56:00:00:01", interface: "Management0", age: "0:00:08" },
];

export default function ArpTable({ deviceName }: ArpTableProps) {
  const [filter, setFilter] = useState("");

  const filtered = mockArpEntries.filter(
    (e) =>
      e.ip.includes(filter) ||
      e.mac.toLowerCase().includes(filter.toLowerCase()) ||
      e.interface.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">ARP Table — {deviceName}</h2>
        <span className="text-xs text-slate-400">{filtered.length} entries</span>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Filter by IP, MAC or Interface..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-80 bg-[#0f172a] border border-[#1e293b] rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">IP Address</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">MAC Address</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Interface</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Age</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-200 font-mono">{entry.ip}</td>
                <td className="px-4 py-3 text-sm text-slate-200 font-mono">{entry.mac}</td>
                <td className="px-4 py-3 text-sm text-slate-200">{entry.interface}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{entry.age}</td>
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
