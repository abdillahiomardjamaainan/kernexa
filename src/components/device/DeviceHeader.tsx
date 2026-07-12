import { Monitor, ArrowLeft, Pencil, Trash2, RefreshCw } from "lucide-react";
import Link from "next/link";

interface DeviceHeaderProps {
  deviceName: string;
  deviceType?: string;
  site?: string;
  status?: "active" | "inactive" | "unknown";
  lastCollected?: string;
}

export default function DeviceHeader({
  deviceName,
  deviceType = "Arista cEOSLab",
  site = "Paris-DC1",
  status = "active",
  lastCollected = "il y a 2 minutes",
}: DeviceHeaderProps) {
  return (
    <div className="space-y-4">
      {/* Breadcrumb */}
      <Link
        href="/inventory"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour à l&apos;inventaire
      </Link>

      {/* Header card */}
      <div className="bg-[#1a2236] border border-[#1e293b] rounded-lg px-6 py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Left — icon + identity */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[#0f172a] border border-[#1e293b] flex items-center justify-center">
              <Monitor className="w-6 h-6 text-blue-400" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-100 leading-tight">
                {deviceName}
              </h1>
              <p className="text-sm text-slate-400 mt-0.5">
                {deviceType} &middot; {site}
              </p>

              {/* Badges + last-collected */}
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                {status === "active" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    Actif
                  </span>
                )}
                {status === "inactive" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-500/15 text-slate-400 border border-slate-500/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 inline-block" />
                    Inactif
                  </span>
                )}
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/15 text-blue-400 border border-blue-500/25">
                  Succès
                </span>
                <span className="text-xs text-slate-500">
                  Dernière collecte&nbsp;: {lastCollected}
                </span>
              </div>
            </div>
          </div>

          {/* Right — action buttons */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-slate-300 border border-[#334155] hover:border-slate-500 hover:text-slate-100 transition-colors">
              <Pencil className="w-3.5 h-3.5" />
              Modifier
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-red-400 border border-red-500/30 hover:border-red-400 hover:text-red-300 transition-colors">
              <Trash2 className="w-3.5 h-3.5" />
              Supprimer
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors">
              <RefreshCw className="w-3.5 h-3.5" />
              Collecter maintenant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
