"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import DeviceHeader from "@/components/device/DeviceHeader";
import DeviceTabs, { type TabId } from "@/components/device/DeviceTabs";

export default function DeviceDetailPage() {
  const params = useParams();
  const deviceName = typeof params.device === "string" ? params.device : "unknown";

  const [activeTab, setActiveTab] = useState<TabId>("spanning-tree");

  return (
    <main className="min-h-screen bg-[#0a0f1e] px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-4">
        <DeviceHeader
          deviceName={deviceName}
          deviceType="Arista cEOSLab"
          site="Paris-DC1"
          status="active"
          lastCollected="il y a 2 minutes"
        />
        <DeviceTabs activeTab={activeTab} onTabChange={setActiveTab} deviceName={deviceName} />
      </div>
    </main>
  );
}
