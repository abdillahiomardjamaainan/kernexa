"use client";

import { useState } from "react";

interface LogsCollecteProps {
  deviceName: string;
}

const mockLogs = [
  {
    timestamp: "2026-05-28 16:15:00",
    status: "success",
    duration: "1.24s",
    message: "Running-config collected successfully via SSH",
  },
  {
    timestamp: "2026-05-28 16:00:00",
    status: "success",
    duration: "1.31s",
    message: "Running-config collected successfully via SSH",
  },
  {
    timestamp: "2026-05-28 15:45:00",
    status: "error",
    duration: "10.02s",
    message: "SSH connection timeout: no route to host 172.100.100.2",
  },
  {
    timestamp: "2026-05-28 15:30:00",
    status: "success",
    duration: "0.98s",
    message: "Running-config collected successfully via SSH",
  },
  {
    timestamp: "2026-05-28 15:15:00",
    status: "success",
    duration: "1.10s",
    message: "Running-config collected successfully via SSH",
  },
  {
    timestamp: "2026-05-28 15:00:00",
    status: "error",
    duration: "5.00s",
    message: "Authentication failed: invalid credentials for user admin",
  },
  {
    timestamp: "2026-05-28 14:45:00",
    status: "success",
    duration: "1.17s",
    message: "Running-config collected successfully via SSH",
  },
];

export default function LogsCollecte({ deviceName }: LogsCollecteProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | "success" | "error">("all");

  const filtered = mockLogs.filter(
    (log) => statusFilter === "all" || log.status === statusFilter
  );

  const successCount = mockLogs.filter((l) => l.status === "success").length;
  const errorCount = mockLogs.filter((l) => l.status === "error").length;

  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">Collection Logs — {deviceName}</h2>
        <div className="flex gap-3 text-xs">
          <span className="text-emerald-400">{successCount} success</span>
          <span className="text-red-400">{errorCount} errors</span>
        </div>
      </div>

      <div className="flex gap-3 mb-4">
        {(["all", "success", "error"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              statusFilter === s
                ? s === "all"
                  ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  : s === "success"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
                : "bg-[#0f172a] text-slate-400 border border-[#1e293b] hover:border-slate-600"
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Timestamp</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Duration</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Message</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((log, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-400 font-mono whitespace-nowrap">{log.timestamp}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      log.status === "success"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {log.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-400 font-mono">{log.duration}</td>
                <td className="px-4 py-3 text-sm text-slate-200">{log.message}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500">
                  No logs match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
