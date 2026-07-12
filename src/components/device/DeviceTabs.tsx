"use client";

import {
  Eye,
  Table,
  Table2,
  Users,
  Activity,
  Cable,
  Layers,
  GitBranch,
  Tag,
  FileText,
  Key,
} from "lucide-react";

import Overview from "@/components/device/tabs/Overview";
import ArpTable from "@/components/device/tabs/ArpTable";
import MacTable from "@/components/device/tabs/MacTable";
import Neighbors from "@/components/device/tabs/Neighbors";
import InterfaceStatus from "@/components/device/tabs/InterfaceStatus";
import Trunks from "@/components/device/tabs/Trunks";
import PortChannels from "@/components/device/tabs/PortChannels";
import SpanningTree from "@/components/device/tabs/SpanningTree";
import VLANs from "@/components/device/tabs/VLANs";
import LogsCollecte from "@/components/device/tabs/LogsCollecte";
import Credentials from "@/components/device/tabs/Credentials";

export type TabId =
  | "vue-generale"
  | "table-arp"
  | "table-mac"
  | "voisins"
  | "statut-interfaces"
  | "trunks"
  | "port-channels"
  | "spanning-tree"
  | "vlans"
  | "logs-collecte"
  | "credentials";

interface Tab {
  id: TabId;
  label: string;
  icon: React.ElementType;
}

const TABS: Tab[] = [
  { id: "vue-generale", label: "Vue générale", icon: Eye },
  { id: "table-arp", label: "Table ARP", icon: Table },
  { id: "table-mac", label: "Table MAC", icon: Table2 },
  { id: "voisins", label: "Voisins", icon: Users },
  { id: "statut-interfaces", label: "Statut interfaces", icon: Activity },
  { id: "trunks", label: "Trunks", icon: Cable },
  { id: "port-channels", label: "Port-channels", icon: Layers },
  { id: "spanning-tree", label: "Spanning Tree", icon: GitBranch },
  { id: "vlans", label: "VLANs", icon: Tag },
  { id: "logs-collecte", label: "Logs collecte", icon: FileText },
  { id: "credentials", label: "Credentials", icon: Key },
];

interface DeviceTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  deviceName: string;
}

const TAB_COMPONENTS: Record<TabId, React.ComponentType<{ deviceName: string }>> = {
  "vue-generale": Overview,
  "table-arp": ArpTable,
  "table-mac": MacTable,
  "voisins": Neighbors,
  "statut-interfaces": InterfaceStatus,
  "trunks": Trunks,
  "port-channels": PortChannels,
  "spanning-tree": SpanningTree,
  "vlans": VLANs,
  "logs-collecte": LogsCollecte,
  "credentials": Credentials,
};

export default function DeviceTabs({ activeTab, onTabChange, deviceName }: DeviceTabsProps) {
  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div className="bg-[#1a2236] border border-[#1e293b] rounded-lg">
      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b border-[#1e293b] scrollbar-thin">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = id === activeTab;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={[
                "flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px",
                isActive
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-600",
              ].join(" ")}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          );
        })}
      </div>

      {/* Content area */}
      <div className="p-6">
        <ActiveComponent deviceName={deviceName} />
      </div>
    </div>
  );
}

export { TABS };
