"use client";

import { useState } from "react";
import {
  Activity,
  GitBranch,
  Terminal,
  Wifi,
  Play,
  Loader2,
  CheckCircle,
  XCircle,
  ChevronRight,
} from "lucide-react";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// ── Tool definitions ─────────────────────────────────────────────────────────

interface DiagTool {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  color: string;
  endpoint: string;
  method: "GET" | "POST";
  bodyBuilder?: (host: string) => object;
}

const TOOLS: DiagTool[] = [
  {
    id: "ping",
    label: "Ping",
    description: "Test de connectivité ICMP vers l'hôte cible.",
    icon: Activity,
    color: "text-blue-400",
    endpoint: "/v1/chat/completions",
    method: "POST",
    bodyBuilder: (host) => ({
      model: "network-orchestrator",
      messages: [{ role: "user", content: `ping ${host}` }],
    }),
  },
  {
    id: "traceroute",
    label: "Traceroute",
    description: "Trace le chemin réseau jusqu'à l'hôte cible.",
    icon: GitBranch,
    color: "text-purple-400",
    endpoint: "/v1/chat/completions",
    method: "POST",
    bodyBuilder: (host) => ({
      model: "network-orchestrator",
      messages: [{ role: "user", content: `traceroute ${host}` }],
    }),
  },
  {
    id: "ssh",
    label: "SSH Check",
    description: "Vérifie la connectivité SSH et récupère la config.",
    icon: Terminal,
    color: "text-emerald-400",
    endpoint: "/v1/chat/completions",
    method: "POST",
    bodyBuilder: (host) => ({
      model: "network-orchestrator",
      messages: [
        { role: "user", content: `check SSH connectivity and running-config for ${host}` },
      ],
    }),
  },
  {
    id: "bandwidth",
    label: "Bandwidth Test",
    description: "Mesure la bande passante TCP via iperf3.",
    icon: Wifi,
    color: "text-amber-400",
    endpoint: "/v1/chat/completions",
    method: "POST",
    bodyBuilder: (host) => ({
      model: "network-orchestrator",
      messages: [{ role: "user", content: `bandwidth test to ${host}` }],
    }),
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function ToolCard({
  tool,
  selected,
  onSelect,
}: {
  tool: DiagTool;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = tool.icon;
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left px-4 py-3.5 rounded-lg border transition-all group ${
        selected
          ? "bg-blue-600/10 border-blue-500/40"
          : "bg-[#0f172a]/50 border-[#1e293b] hover:border-slate-600 hover:bg-[#1e293b]/40"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`p-1.5 rounded-md ${
            selected ? "bg-blue-600/20" : "bg-[#1e293b] group-hover:bg-slate-700/50"
          }`}
        >
          <Icon className={`w-4 h-4 ${tool.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-medium text-sm ${selected ? "text-blue-300" : "text-slate-200"}`}>
            {tool.label}
          </p>
          <p className="text-slate-500 text-xs mt-0.5 leading-snug">{tool.description}</p>
        </div>
        {selected && <ChevronRight className="w-4 h-4 text-blue-400 shrink-0" />}
      </div>
    </button>
  );
}

type Status = "idle" | "running" | "success" | "error";

// ── Page ─────────────────────────────────────────────────────────────────────

export default function DiagnosticsPage() {
  const [selectedTool, setSelectedTool] = useState<DiagTool>(TOOLS[0]);
  const [host, setHost] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<string>("");

  async function runDiagnostic() {
    if (!host.trim() || status === "running") return;
    setStatus("running");
    setResult("");

    try {
      const body = selectedTool.bodyBuilder
        ? selectedTool.bodyBuilder(host.trim())
        : undefined;

      const res = await fetch(`${API_URL}${selectedTool.endpoint}`, {
        method: selectedTool.method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();
      const text =
        data?.choices?.[0]?.message?.content ??
        data?.result ??
        JSON.stringify(data, null, 2);

      setResult(text);
      setStatus("success");
    } catch (err) {
      setResult(
        err instanceof Error
          ? err.message
          : "Erreur inconnue. Vérifiez que le backend est disponible."
      );
      setStatus("error");
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") runDiagnostic();
  }

  const StatusIcon =
    status === "running"
      ? () => <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
      : status === "success"
      ? () => <CheckCircle className="w-4 h-4 text-emerald-400" />
      : status === "error"
      ? () => <XCircle className="w-4 h-4 text-red-400" />
      : null;

  return (
    <div className="p-6 h-[calc(100vh-3.5rem)] flex flex-col gap-5">
      {/* Title */}
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Diagnostics</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          Outils de diagnostic réseau — résultats en temps réel
        </p>
      </div>

      {/* Main content */}
      <div className="flex gap-5 flex-1 min-h-0">
        {/* Left panel — tool list */}
        <aside className="w-64 shrink-0 flex flex-col gap-2">
          <p className="text-slate-500 text-[10px] uppercase tracking-widest font-semibold px-1 mb-1">
            Outils disponibles
          </p>
          {TOOLS.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              selected={selectedTool.id === tool.id}
              onSelect={() => {
                setSelectedTool(tool);
                setStatus("idle");
                setResult("");
              }}
            />
          ))}
        </aside>

        {/* Right panel — run + results */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* Tool header */}
          <div className="bg-[#1a2236] rounded-xl border border-[#1e293b] p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg bg-[#0f172a]`}>
                <selectedTool.icon className={`w-5 h-5 ${selectedTool.color}`} />
              </div>
              <div>
                <h2 className="text-slate-100 font-semibold">{selectedTool.label}</h2>
                <p className="text-slate-500 text-sm">{selectedTool.description}</p>
              </div>
            </div>

            {/* Host input + run button */}
            <div className="flex gap-3">
              <input
                type="text"
                value={host}
                onChange={(e) => setHost(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="IP ou nom d'hôte (ex: 172.100.100.2)"
                className="flex-1 bg-[#0f172a] border border-[#1e293b] rounded-lg px-3 py-2.5
                           text-sm text-slate-100 placeholder-slate-500 outline-none
                           focus:border-blue-500 transition-colors"
              />
              <button
                onClick={runDiagnostic}
                disabled={!host.trim() || status === "running"}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600
                           hover:bg-blue-500 active:scale-95 transition-all text-white text-sm
                           font-medium disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                {status === "running" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                {status === "running" ? "En cours…" : "Lancer"}
              </button>
            </div>
          </div>

          {/* Results area */}
          <div className="flex-1 bg-[#1a2236] rounded-xl border border-[#1e293b] flex flex-col min-h-0">
            {/* Result header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#1e293b] shrink-0">
              <div className="flex items-center gap-2">
                {StatusIcon && <StatusIcon />}
                <span className="text-slate-300 text-sm font-medium">
                  {status === "idle" && "En attente d'exécution"}
                  {status === "running" && "Diagnostic en cours…"}
                  {status === "success" && "Résultat"}
                  {status === "error" && "Erreur"}
                </span>
              </div>
              {(status === "success" || status === "error") && (
                <button
                  onClick={() => { setStatus("idle"); setResult(""); }}
                  className="text-slate-500 hover:text-slate-300 text-xs transition-colors"
                >
                  Effacer
                </button>
              )}
            </div>

            {/* Result body */}
            <div className="flex-1 overflow-y-auto p-5">
              {status === "idle" && (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Terminal className="w-10 h-10 text-slate-700 mb-3" />
                  <p className="text-slate-500 text-sm">
                    Sélectionnez un outil, entrez une cible et cliquez sur{" "}
                    <span className="text-slate-400 font-medium">Lancer</span>.
                  </p>
                </div>
              )}

              {status === "running" && (
                <div className="h-full flex flex-col items-center justify-center">
                  <Loader2 className="w-8 h-8 text-blue-400 animate-spin mb-3" />
                  <p className="text-slate-500 text-sm">
                    Exécution de {selectedTool.label} vers{" "}
                    <span className="text-slate-300">{host}</span>…
                  </p>
                </div>
              )}

              {(status === "success" || status === "error") && result && (
                <pre
                  className={`text-xs leading-relaxed whitespace-pre-wrap font-mono ${
                    status === "error" ? "text-red-400" : "text-slate-200"
                  }`}
                >
                  {result}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
