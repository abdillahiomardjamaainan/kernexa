const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status} on ${path}: ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

// ── Device types ──────────────────────────────────────────────────────────────

export interface Device {
  name: string;
  ip?: string;
  status?: string;
  model?: string;
  version?: string;
  uptime?: string;
  [key: string]: unknown;
}

export interface Interface {
  name: string;
  status?: string;
  protocol?: string;
  ip?: string;
  speed?: string;
  [key: string]: unknown;
}

export interface ArpEntry {
  ip: string;
  mac?: string;
  interface?: string;
  age?: string;
  [key: string]: unknown;
}

export interface MacEntry {
  mac: string;
  vlan?: string | number;
  interface?: string;
  type?: string;
  [key: string]: unknown;
}

export interface Neighbor {
  local_interface?: string;
  neighbor?: string;
  neighbor_interface?: string;
  platform?: string;
  [key: string]: unknown;
}

export interface Vlan {
  id: number | string;
  name?: string;
  status?: string;
  interfaces?: string[];
  [key: string]: unknown;
}

export interface StpEntry {
  vlan?: string | number;
  role?: string;
  state?: string;
  interface?: string;
  [key: string]: unknown;
}

export interface Trunk {
  interface?: string;
  vlans_allowed?: string;
  native_vlan?: string | number;
  [key: string]: unknown;
}

export interface PortChannel {
  name?: string;
  members?: string[];
  status?: string;
  protocol?: string;
  [key: string]: unknown;
}

export interface LogEntry {
  timestamp?: string;
  level?: string;
  message?: string;
  [key: string]: unknown;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface ChatCompletionResponse {
  id?: string;
  choices?: Array<{
    message: ChatMessage;
    finish_reason?: string;
  }>;
  [key: string]: unknown;
}

// ── API functions ─────────────────────────────────────────────────────────────

export async function getDevices(): Promise<Device[]> {
  try {
    return await apiFetch<Device[]>("/devices");
  } catch {
    return [];
  }
}

export async function getDevice(name: string): Promise<Device | null> {
  try {
    return await apiFetch<Device>(`/devices/${encodeURIComponent(name)}`);
  } catch {
    return null;
  }
}

export async function getDeviceInterfaces(
  name: string
): Promise<Interface[]> {
  try {
    return await apiFetch<Interface[]>(
      `/devices/${encodeURIComponent(name)}/interfaces`
    );
  } catch {
    return [];
  }
}

export async function getDeviceArpTable(name: string): Promise<ArpEntry[]> {
  try {
    return await apiFetch<ArpEntry[]>(
      `/devices/${encodeURIComponent(name)}/arp`
    );
  } catch {
    return [];
  }
}

export async function getDeviceMacTable(name: string): Promise<MacEntry[]> {
  try {
    return await apiFetch<MacEntry[]>(
      `/devices/${encodeURIComponent(name)}/mac`
    );
  } catch {
    return [];
  }
}

export async function getDeviceNeighbors(
  name: string
): Promise<Neighbor[]> {
  try {
    return await apiFetch<Neighbor[]>(
      `/devices/${encodeURIComponent(name)}/neighbors`
    );
  } catch {
    return [];
  }
}

export async function getDeviceVlans(name: string): Promise<Vlan[]> {
  try {
    return await apiFetch<Vlan[]>(
      `/devices/${encodeURIComponent(name)}/vlans`
    );
  } catch {
    return [];
  }
}

export async function getDeviceSpanningTree(
  name: string
): Promise<StpEntry[]> {
  try {
    return await apiFetch<StpEntry[]>(
      `/devices/${encodeURIComponent(name)}/stp`
    );
  } catch {
    return [];
  }
}

export async function getDeviceTrunks(name: string): Promise<Trunk[]> {
  try {
    return await apiFetch<Trunk[]>(
      `/devices/${encodeURIComponent(name)}/trunks`
    );
  } catch {
    return [];
  }
}

export async function getDevicePortChannels(
  name: string
): Promise<PortChannel[]> {
  try {
    return await apiFetch<PortChannel[]>(
      `/devices/${encodeURIComponent(name)}/port-channels`
    );
  } catch {
    return [];
  }
}

export async function getDeviceLogs(name: string): Promise<LogEntry[]> {
  try {
    return await apiFetch<LogEntry[]>(
      `/devices/${encodeURIComponent(name)}/logs`
    );
  } catch {
    return [];
  }
}

export async function collectDevice(
  name: string
): Promise<{ status: string } | null> {
  try {
    return await apiFetch<{ status: string }>(
      `/devices/${encodeURIComponent(name)}/collect`,
      { method: "POST" }
    );
  } catch {
    return null;
  }
}

export async function diagnose(
  message: string
): Promise<ChatCompletionResponse | null> {
  try {
    return await apiFetch<ChatCompletionResponse>("/v1/chat/completions", {
      method: "POST",
      body: JSON.stringify({
        model: "network-orchestrator",
        messages: [{ role: "user", content: message }],
      }),
    });
  } catch {
    return null;
  }
}
