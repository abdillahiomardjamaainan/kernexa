"use client";

interface PortChannelsProps {
  deviceName: string;
}

const mockPortChannels = [
  {
    portChannel: "Port-Channel1",
    status: "up",
    protocol: "LACP",
    members: ["Ethernet7", "Ethernet8"],
    mode: "active",
    minLinks: 1,
  },
  {
    portChannel: "Port-Channel2",
    status: "down",
    protocol: "LACP",
    members: ["Ethernet9", "Ethernet10"],
    mode: "active",
    minLinks: 1,
  },
  {
    portChannel: "Port-Channel3",
    status: "up",
    protocol: "static",
    members: ["Ethernet11", "Ethernet12"],
    mode: "on",
    minLinks: 1,
  },
];

export default function PortChannels({ deviceName }: PortChannelsProps) {
  return (
    <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-100">Port-Channels — {deviceName}</h2>
        <span className="text-xs text-slate-400">{mockPortChannels.length} port-channels</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0f172a]">
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Port-Channel</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Protocol</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Member Interfaces</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Mode</th>
              <th className="text-left px-4 py-3 text-slate-400 text-xs uppercase tracking-wide">Min Links</th>
            </tr>
          </thead>
          <tbody>
            {mockPortChannels.map((pc, index) => (
              <tr key={index} className="border-b border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-200 font-mono font-medium">{pc.portChannel}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      pc.status === "up"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {pc.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="bg-blue-500/20 text-blue-400 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium">
                    {pc.protocol}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <div className="flex flex-wrap gap-1">
                    {pc.members.map((member) => (
                      <span
                        key={member}
                        className="bg-[#0f172a] border border-[#1e293b] text-slate-300 px-2 py-0.5 rounded text-xs font-mono"
                      >
                        {member}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-slate-200">{pc.mode}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{pc.minLinks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockPortChannels.map((pc) => (
          <div key={pc.portChannel} className="bg-[#0f172a] rounded-lg border border-[#1e293b] p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-200 font-mono">{pc.portChannel}</span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  pc.status === "up"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {pc.status}
              </span>
            </div>
            <div className="space-y-1">
              {pc.members.map((member) => (
                <div key={member} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs text-slate-400 font-mono">{member}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
