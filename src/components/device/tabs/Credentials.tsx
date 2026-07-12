"use client";

import { useState } from "react";

interface CredentialsProps {
  deviceName: string;
}

interface Credential {
  id: number;
  protocol: "SSH" | "SNMPv2" | "SNMPv3";
  username: string;
  port: number;
  status: "active" | "inactive" | "error";
  lastUsed: string;
}

const mockCredentials: Credential[] = [
  {
    id: 1,
    protocol: "SSH",
    username: "admin",
    port: 22,
    status: "active",
    lastUsed: "2026-05-28 16:15:00",
  },
  {
    id: 2,
    protocol: "SNMPv2",
    username: "public",
    port: 161,
    status: "inactive",
    lastUsed: "2026-05-20 10:00:00",
  },
  {
    id: 3,
    protocol: "SNMPv3",
    username: "snmp_admin",
    port: 161,
    status: "error",
    lastUsed: "2026-05-25 08:30:00",
  },
];

const statusColor = (status: string) => {
  if (status === "active") return "bg-emerald-500/20 text-emerald-400";
  if (status === "error") return "bg-red-500/20 text-red-400";
  return "bg-blue-500/20 text-blue-400";
};

const protocolColor = (protocol: string) => {
  if (protocol === "SSH") return "bg-blue-500/20 text-blue-400";
  if (protocol === "SNMPv2") return "bg-emerald-500/20 text-emerald-400";
  return "bg-[#1e293b] text-slate-300";
};

export default function Credentials({ deviceName }: CredentialsProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editUsername, setEditUsername] = useState("");
  const [editPort, setEditPort] = useState("");
  const [editPassword, setEditPassword] = useState("");

  const handleEdit = (cred: Credential) => {
    setEditingId(cred.id);
    setEditUsername(cred.username);
    setEditPort(String(cred.port));
    setEditPassword("");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditUsername("");
    setEditPort("");
    setEditPassword("");
  };

  const handleSave = () => {
    // In a real app, this would call an API
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-100">Credentials — {deviceName}</h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-xs text-slate-400">Sensitive data masked</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#0f172a]">
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Protocol</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Username</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Password / Secret</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Port</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Last Used</th>
                <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockCredentials.map((cred) => (
                <tr key={cred.id} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                  <td className="px-4 py-3 text-sm">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${protocolColor(cred.protocol)}`}>
                      {cred.protocol}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-200 font-mono">
                    {editingId === cred.id ? (
                      <input
                        type="text"
                        value={editUsername}
                        onChange={(e) => setEditUsername(e.target.value)}
                        className="bg-[#0f172a] border border-blue-500 rounded px-2 py-1 text-sm text-slate-200 focus:outline-none w-32"
                      />
                    ) : (
                      cred.username
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-400 font-mono">
                    {editingId === cred.id ? (
                      <input
                        type="password"
                        value={editPassword}
                        onChange={(e) => setEditPassword(e.target.value)}
                        placeholder="New password"
                        className="bg-[#0f172a] border border-blue-500 rounded px-2 py-1 text-sm text-slate-200 placeholder-slate-600 focus:outline-none w-36"
                      />
                    ) : (
                      "••••••••••••"
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-200">
                    {editingId === cred.id ? (
                      <input
                        type="number"
                        value={editPort}
                        onChange={(e) => setEditPort(e.target.value)}
                        className="bg-[#0f172a] border border-blue-500 rounded px-2 py-1 text-sm text-slate-200 focus:outline-none w-20"
                      />
                    ) : (
                      cred.port
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColor(cred.status)}`}>
                      {cred.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-400 font-mono whitespace-nowrap">{cred.lastUsed}</td>
                  <td className="px-4 py-3 text-sm">
                    {editingId === cred.id ? (
                      <div className="flex gap-2">
                        <button
                          onClick={handleSave}
                          className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded text-xs font-medium hover:bg-emerald-500/30 transition-colors"
                        >
                          Enregistrer
                        </button>
                        <button
                          onClick={handleCancel}
                          className="px-3 py-1 bg-[#0f172a] text-slate-400 border border-[#1e293b] rounded text-xs font-medium hover:border-slate-600 transition-colors"
                        >
                          Annuler
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEdit(cred)}
                        className="px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-xs font-medium hover:bg-blue-500/30 transition-colors"
                      >
                        Modifier
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-[#1a2236] rounded-lg border border-amber-500/20 p-4">
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center mt-0.5 shrink-0">
            <span className="text-amber-400 text-xs font-bold">!</span>
          </div>
          <div>
            <p className="text-sm font-medium text-amber-400 mb-1">Security Notice</p>
            <p className="text-xs text-slate-400">
              Credentials are stored encrypted. Passwords are never displayed in plain text.
              Changes are audited and logged. Ensure credentials have the minimum required privileges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
