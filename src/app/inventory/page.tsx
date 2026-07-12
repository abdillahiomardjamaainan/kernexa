import Link from "next/link";
import { Monitor, CheckCircle2, Circle } from "lucide-react";

interface Device {
  name: string;
  ip: string;
  role: "spine" | "leaf" | "svc" | "l2leaf";
  status: "active" | "inactive";
}

const DEVICES: Device[] = [
  { name: "spine1",   ip: "172.100.100.2",  role: "spine",  status: "active" },
  { name: "spine2",   ip: "172.100.100.3",  role: "spine",  status: "active" },
  { name: "leaf1a",   ip: "172.100.100.4",  role: "leaf",   status: "active" },
  { name: "leaf1b",   ip: "172.100.100.5",  role: "leaf",   status: "active" },
  { name: "svc2a",    ip: "172.100.100.6",  role: "svc",    status: "active" },
  { name: "svc2b",    ip: "172.100.100.7",  role: "svc",    status: "active" },
  { name: "l2leaf2a", ip: "172.100.100.8",  role: "l2leaf", status: "active" },
  { name: "l2leaf2b", ip: "172.100.100.9",  role: "l2leaf", status: "active" },
];

const ROLE_LABELS: Record<Device["role"], string> = {
  spine:  "Spine",
  leaf:   "Leaf",
  svc:    "Service Leaf",
  l2leaf: "L2 Leaf",
};

const ROLE_COLORS: Record<Device["role"], string> = {
  spine:  "text-purple-400 bg-purple-500/10 border-purple-500/20",
  leaf:   "text-blue-400 bg-blue-500/10 border-blue-500/20",
  svc:    "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  l2leaf: "text-teal-400 bg-teal-500/10 border-teal-500/20",
};

export default function InventoryPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Inventaire</h1>
          <p className="mt-1 text-sm text-slate-400">
            8 périphériques Arista cEOS — fabric Paris-DC1
          </p>
        </div>

        {/* Device grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {DEVICES.map((device) => (
            <Link
              key={device.name}
              href={`/inventory/${device.name}`}
              className="group block"
            >
              <div className="bg-[#1a2236] border border-[#1e293b] rounded-lg p-4 hover:border-blue-500/50 hover:bg-[#1e2a42] transition-all duration-150">
                {/* Card top row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-md bg-[#0f172a] border border-[#1e293b] flex items-center justify-center group-hover:border-blue-500/30 transition-colors">
                    <Monitor className="w-5 h-5 text-blue-400" />
                  </div>
                  {device.status === "active" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-600 mt-0.5" />
                  )}
                </div>

                {/* Name + IP */}
                <p className="text-sm font-semibold text-slate-100 group-hover:text-blue-300 transition-colors">
                  {device.name}
                </p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">{device.ip}</p>

                {/* Role badge + status */}
                <div className="flex items-center justify-between mt-3">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${ROLE_COLORS[device.role]}`}
                  >
                    {ROLE_LABELS[device.role]}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      device.status === "active" ? "text-emerald-400" : "text-slate-500"
                    }`}
                  >
                    {device.status === "active" ? "Actif" : "Inactif"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
