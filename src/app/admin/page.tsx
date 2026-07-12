"use client";

import { useState, useEffect } from "react";
import {
  Settings,
  Users,
  Plug2,
  CheckCircle2,
  XCircle,
  Loader2,
  KeyRound,
  BarChart3,
  ShieldCheck,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// ── Types ─────────────────────────────────────────────────────────────────────

type ServiceStatus = "checking" | "connected" | "disconnected";

interface Service {
  key: string;
  label: string;
  description: string;
  status: ServiceStatus;
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function ServiceDot({ status }: { status: ServiceStatus }) {
  if (status === "checking")
    return <Loader2 className="w-4 h-4 text-blue-400 animate-spin shrink-0" />;
  if (status === "connected")
    return <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
  return <XCircle className="w-4 h-4 text-red-400 shrink-0" />;
}

function ServiceRow({ service }: { service: Service }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#1e293b] last:border-0">
      <div className="flex items-center gap-3">
        <ServiceDot status={service.status} />
        <div>
          <p className="text-slate-200 text-sm font-medium">{service.label}</p>
          <p className="text-slate-500 text-xs">{service.description}</p>
        </div>
      </div>
      <span
        className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
          service.status === "connected"
            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
            : service.status === "checking"
            ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
            : "bg-red-500/10 text-red-400 border-red-500/20"
        }`}
      >
        {service.status === "connected"
          ? "Connecté"
          : service.status === "checking"
          ? "Vérification…"
          : "Déconnecté"}
      </span>
    </div>
  );
}

function AdminCard({
  icon: Icon,
  title,
  description,
  children,
  accent = "text-blue-400",
  accentBg = "bg-blue-600/10 border-blue-500/20",
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  children?: React.ReactNode;
  accent?: string;
  accentBg?: string;
}) {
  return (
    <div className="bg-[#1a2236] border border-[#1e293b] rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#1e293b] flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${accentBg}`}>
          <Icon className={`w-4 h-4 ${accent}`} />
        </div>
        <div>
          <h2 className="text-slate-100 font-semibold text-sm">{title}</h2>
          <p className="text-slate-500 text-xs">{description}</p>
        </div>
      </div>
      {children && <div className="px-5 py-1">{children}</div>}
    </div>
  );
}

function PlaceholderRow({ label, hint }: { label: string; hint: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#1e293b] last:border-0">
      <div>
        <p className="text-slate-200 text-sm font-medium">{label}</p>
        <p className="text-slate-500 text-xs">{hint}</p>
      </div>
      <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors">
        Configurer
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [services, setServices] = useState<Service[]>([
    {
      key: "api",
      label: "API Backend",
      description: `${API_BASE} — orchestrateur réseau`,
      status: "checking",
    },
    {
      key: "openai",
      label: "OpenAI API",
      description: "Modèle LLM — gpt-4o-mini",
      status: "checking",
    },
    {
      key: "langfuse",
      label: "Langfuse",
      description: "Observabilité LLM — traces & évaluations",
      status: "checking",
    },
    {
      key: "mcp",
      label: "MCP Services",
      description: "Model Context Protocol — outils réseau",
      status: "checking",
    },
  ]);

  async function checkServices() {
    setServices((prev) => prev.map((s) => ({ ...s, status: "checking" })));

    // Check API backend
    const apiOk = await fetch(`${API_BASE}/health`)
      .then((r) => r.ok)
      .catch(() => false);

    setServices((prev) =>
      prev.map((s) =>
        s.key === "api" ? { ...s, status: apiOk ? "connected" : "disconnected" } : s
      )
    );

    // The other services (OpenAI, Langfuse, MCP) are checked via backend health endpoint
    // For now we reflect whether the backend itself is reachable as a proxy
    const inferredStatus: ServiceStatus = apiOk ? "connected" : "disconnected";
    setServices((prev) =>
      prev.map((s) =>
        s.key !== "api" ? { ...s, status: inferredStatus } : s
      )
    );
  }

  useEffect(() => {
    checkServices();
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">Administration</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Configuration de la plateforme et état des services
          </p>
        </div>
        <button
          onClick={checkServices}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1a2236] border border-[#1e293b]
                     text-slate-400 hover:text-slate-100 hover:border-slate-500 text-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Actualiser
        </button>
      </div>

      {/* Grid: 3 admin cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Users */}
        <AdminCard
          icon={Users}
          title="Utilisateurs"
          description="Gestion des comptes et des rôles"
          accent="text-purple-400"
          accentBg="bg-purple-600/10 border-purple-500/20"
        >
          <PlaceholderRow label="admin" hint="Administrateur — accès complet" />
          <PlaceholderRow label="operator" hint="Opérateur — lecture seule" />
          <div className="py-3">
            <button className="w-full py-2 rounded-lg border border-dashed border-[#1e293b] text-slate-500 hover:text-slate-300 hover:border-slate-500 text-xs transition-colors">
              + Ajouter un utilisateur
            </button>
          </div>
        </AdminCard>

        {/* Settings */}
        <AdminCard
          icon={Settings}
          title="Paramètres"
          description="Configuration générale de la plateforme"
          accent="text-slate-400"
          accentBg="bg-slate-700/40 border-slate-600/30"
        >
          <PlaceholderRow label="Langue" hint="Français (fr-FR)" />
          <PlaceholderRow label="Fuseau horaire" hint="Europe/Paris (UTC+2)" />
          <PlaceholderRow label="Rétention des logs" hint="30 jours" />
          <PlaceholderRow label="Mode sombre" hint="Activé" />
        </AdminCard>

        {/* Integrations */}
        <AdminCard
          icon={Plug2}
          title="Intégrations"
          description="Clés API et connexions externes"
          accent="text-cyan-400"
          accentBg="bg-cyan-600/10 border-cyan-500/20"
        >
          <div className="flex items-center justify-between py-3 border-b border-[#1e293b]">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-200 text-sm font-medium">OpenAI API Key</p>
                <p className="text-slate-500 text-xs font-mono">sk-••••••••••••4f2a</p>
              </div>
            </div>
            <button className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              Modifier <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-[#1e293b]">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-200 text-sm font-medium">Langfuse</p>
                <p className="text-slate-500 text-xs">cloud.langfuse.com</p>
              </div>
            </div>
            <button className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              Configurer <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-500" />
              <div>
                <p className="text-slate-200 text-sm font-medium">SSH Credentials</p>
                <p className="text-slate-500 text-xs">Arista cEOS — Lab</p>
              </div>
            </div>
            <button className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1">
              Modifier <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </AdminCard>
      </div>

      {/* Service status */}
      <div className="bg-[#1a2236] border border-[#1e293b] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1e293b]">
          <h2 className="text-slate-100 font-semibold text-sm">État des services</h2>
          <p className="text-slate-500 text-xs mt-0.5">Connectivité en temps réel</p>
        </div>
        <div className="px-5 py-1">
          {services.map((s) => (
            <ServiceRow key={s.key} service={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
