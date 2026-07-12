"use client";

interface OverviewProps {
  deviceName: string;
}

const fields = [
  { label: "Hostname", value: "spine1" },
  { label: "Model", value: "Arista cEOS 4.35.0F" },
  { label: "Serial Number", value: "CEOS-SPINE1-001" },
  { label: "OS Version", value: "EOS 4.35.0F" },
  { label: "Uptime", value: "14 days, 3 hours, 22 minutes" },
  { label: "Management IP", value: "172.100.100.2" },
  { label: "System MAC", value: "00:1c:73:00:00:01" },
  { label: "Platform", value: "cEOS" },
  { label: "Total Memory", value: "8192 MB" },
  { label: "Free Memory", value: "4096 MB" },
  { label: "Last Reload Reason", value: "ZeroTouch reboot" },
  { label: "Configuration Source", value: "Startup config" },
];

export default function Overview({ deviceName }: OverviewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">
          General Information — {deviceName}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y divide-[#1e293b] md:divide-y-0">
          {fields.map((field, index) => (
            <div
              key={field.label}
              className={`flex items-center justify-between py-3 px-2 ${
                index % 2 === 0 ? "md:pr-8" : "md:pl-8 md:border-l border-[#1e293b]"
              }`}
            >
              <span className="text-xs uppercase tracking-wide text-slate-400 font-medium w-48 shrink-0">
                {field.label}
              </span>
              <span className="text-sm text-slate-200 text-right">{field.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1a2236] rounded-lg border border-[#1e293b] p-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">Device Status</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#0f172a] rounded-lg p-4 text-center border border-[#1e293b]">
            <div className="text-2xl font-bold text-emerald-400">48</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Interfaces Up</div>
          </div>
          <div className="bg-[#0f172a] rounded-lg p-4 text-center border border-[#1e293b]">
            <div className="text-2xl font-bold text-red-400">4</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Interfaces Down</div>
          </div>
          <div className="bg-[#0f172a] rounded-lg p-4 text-center border border-[#1e293b]">
            <div className="text-2xl font-bold text-blue-400">12</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Active VLANs</div>
          </div>
        </div>
      </div>
    </div>
  );
}
