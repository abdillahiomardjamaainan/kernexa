"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  MessageSquare,
  X,
  Send,
  RefreshCw,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

const INITIAL_MESSAGE: Message = {
  id: 0,
  role: "assistant",
  content:
    "Bonjour! Je suis l'assistant réseau AI. Décrivez un problème réseau et je lancerai un diagnostic.",
  timestamp: new Date(),
};

// ---------------------------------------------------------------------------
// Markdown renderer — no external deps
// ---------------------------------------------------------------------------

interface CollapsibleBlockProps {
  title: string;
  children: React.ReactNode;
}

function CollapsibleBlock({ title, children }: CollapsibleBlockProps) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="my-2 border border-[#2d3f5e] rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center gap-2 px-3 py-2 bg-[#0f172a] text-slate-300 text-xs font-mono hover:bg-[#1a2236] transition-colors text-left"
      >
        {expanded ? (
          <ChevronDown className="w-3 h-3 shrink-0" />
        ) : (
          <ChevronRight className="w-3 h-3 shrink-0" />
        )}
        <span className="truncate">{title}</span>
      </button>
      {expanded && <div className="p-3">{children}</div>}
    </div>
  );
}

/**
 * Parse inline text: **bold**, `inline code`
 * Returns an array of JSX spans/strings.
 */
function parseInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  // Combined regex: **bold** or `code`
  const regex = /(\*\*(.+?)\*\*|`([^`]+)`)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    if (match[0].startsWith("**")) {
      parts.push(<strong key={key++} className="font-semibold text-slate-100">{match[2]}</strong>);
    } else {
      parts.push(
        <code
          key={key++}
          className="bg-[#0f172a] border border-[#2d3f5e] px-1 py-0.5 rounded text-xs font-mono text-emerald-300"
        >
          {match[3]}
        </code>
      );
    }
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }
  return parts;
}

/**
 * Render a table from pipe-separated rows.
 * rows[0] is the header, rows[1] is the separator (---), rows[2+] are body rows.
 */
function renderTable(rows: string[]): React.ReactNode {
  const parseRow = (row: string) =>
    row
      .split("|")
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

  const headers = parseRow(rows[0]);
  const bodyRows = rows.slice(2).map(parseRow);

  return (
    <div className="overflow-x-auto my-3">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr className="bg-[#0f172a]">
            {headers.map((h, i) => (
              <th
                key={i}
                className="border border-[#2d3f5e] px-3 py-2 text-left text-slate-300 font-semibold"
              >
                {parseInline(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bodyRows.map((cells, ri) => (
            <tr key={ri} className="even:bg-[#0f172a]/50">
              {cells.map((cell, ci) => (
                <td
                  key={ci}
                  className="border border-[#2d3f5e] px-3 py-1.5 text-slate-300"
                >
                  {parseInline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Main markdown formatter.
 * Splits content into segments: fenced code blocks vs normal lines.
 * Normal lines are further parsed for headings, lists, tables, paragraphs.
 */
function formatMessage(content: string): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  let keyCounter = 0;
  const nextKey = () => keyCounter++;

  // Split on fenced code blocks  ```lang\n...\n```
  const fenceRegex = /```(\w*)\n?([\s\S]*?)```/g;
  let cursor = 0;
  let fenceMatch: RegExpExecArray | null;

  const processNonCodeText = (text: string) => {
    const lines = text.split("\n");
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Skip empty lines
      if (line.trim() === "") {
        i++;
        continue;
      }

      // H1 heading  # ...
      if (/^#\s+/.test(line)) {
        elements.push(
          <h3
            key={nextKey()}
            className="text-base font-bold text-slate-100 mt-4 mb-1 border-b border-[#2d3f5e] pb-1"
          >
            {parseInline(line.replace(/^#\s+/, ""))}
          </h3>
        );
        i++;
        continue;
      }

      // H2 heading  ## ...
      if (/^##\s+/.test(line)) {
        elements.push(
          <h4
            key={nextKey()}
            className="text-sm font-bold text-slate-200 mt-3 mb-1"
          >
            {parseInline(line.replace(/^##\s+/, ""))}
          </h4>
        );
        i++;
        continue;
      }

      // H3 heading  ### ...
      if (/^###\s+/.test(line)) {
        elements.push(
          <h5
            key={nextKey()}
            className="text-sm font-semibold text-slate-300 mt-2 mb-1"
          >
            {parseInline(line.replace(/^###\s+/, ""))}
          </h5>
        );
        i++;
        continue;
      }

      // Unordered list block  - item or * item
      if (/^[-*]\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^[-*]\s+/, ""));
          i++;
        }
        elements.push(
          <ul key={nextKey()} className="list-disc list-inside space-y-0.5 my-1 pl-2">
            {items.map((item, idx) => (
              <li key={idx} className="text-sm text-slate-300 leading-relaxed">
                {parseInline(item)}
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Ordered list block  1. item
      if (/^\d+\.\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\d+\.\s+/, ""));
          i++;
        }
        elements.push(
          <ol key={nextKey()} className="list-decimal list-inside space-y-0.5 my-1 pl-2">
            {items.map((item, idx) => (
              <li key={idx} className="text-sm text-slate-300 leading-relaxed">
                {parseInline(item)}
              </li>
            ))}
          </ol>
        );
        continue;
      }

      // Table block (detect pipe character at start/end or in middle)
      if (/\|/.test(line)) {
        const tableRows: string[] = [];
        while (i < lines.length && /\|/.test(lines[i])) {
          tableRows.push(lines[i]);
          i++;
        }
        if (tableRows.length >= 2) {
          elements.push(
            <div key={nextKey()}>{renderTable(tableRows)}</div>
          );
        } else {
          // Not a real table, treat as paragraph
          elements.push(
            <p key={nextKey()} className="text-sm text-slate-300 leading-relaxed my-1">
              {parseInline(tableRows.join(" "))}
            </p>
          );
        }
        continue;
      }

      // Paragraph — collect consecutive non-special lines
      const paraLines: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !/^[#*\-\d|]/.test(lines[i].trim())
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      if (paraLines.length > 0) {
        elements.push(
          <p key={nextKey()} className="text-sm text-slate-300 leading-relaxed my-1">
            {parseInline(paraLines.join(" "))}
          </p>
        );
      } else {
        // Fallback: advance one line to avoid infinite loop
        i++;
      }
    }
  };

  while ((fenceMatch = fenceRegex.exec(content)) !== null) {
    // Process text before this code block
    if (fenceMatch.index > cursor) {
      processNonCodeText(content.slice(cursor, fenceMatch.index));
    }

    const lang = fenceMatch[1] || "code";
    const code = fenceMatch[2].trimEnd();
    const lineCount = code.split("\n").length;
    const label = lang ? `${lang} — ${lineCount} ligne${lineCount > 1 ? "s" : ""}` : `${lineCount} ligne${lineCount > 1 ? "s" : ""}`;

    // Long code blocks become collapsible
    if (lineCount > 10) {
      elements.push(
        <CollapsibleBlock key={nextKey()} title={label}>
          <pre className="bg-[#0f172a] border border-[#2d3f5e] rounded p-3 overflow-x-auto">
            <code className="text-xs font-mono text-emerald-300 whitespace-pre">
              {code}
            </code>
          </pre>
        </CollapsibleBlock>
      );
    } else {
      elements.push(
        <pre
          key={nextKey()}
          className="bg-[#0f172a] border border-[#2d3f5e] rounded p-3 my-2 overflow-x-auto"
        >
          <code className="text-xs font-mono text-emerald-300 whitespace-pre">
            {code}
          </code>
        </pre>
      );
    }

    cursor = fenceMatch.index + fenceMatch[0].length;
  }

  // Process any remaining text after last code block
  if (cursor < content.length) {
    processNonCodeText(content.slice(cursor));
  }

  return elements.length > 0 ? elements : [<p key={0} className="text-sm text-slate-300 leading-relaxed">{content}</p>];
}

// ---------------------------------------------------------------------------
// Timestamp helper
// ---------------------------------------------------------------------------

function formatTime(date: Date): string {
  return date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const nextId = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom whenever messages or typing state changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  // Focus textarea when panel opens
  useEffect(() => {
    if (open) {
      setTimeout(() => textareaRef.current?.focus(), 50);
    }
  }, [open]);

  // Auto-grow textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const lineHeight = 24; // px per row
    const maxHeight = lineHeight * 6;
    el.style.height = Math.min(el.scrollHeight, maxHeight) + "px";
  }, [input]);

  const resetConversation = useCallback(() => {
    setMessages([{ ...INITIAL_MESSAGE, timestamp: new Date() }]);
    setInput("");
    nextId.current = 1;
  }, []);

  async function handleSend() {
    const text = input.trim();
    if (!text || typing) return;

    const userMsg: Message = {
      id: nextId.current++,
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setTyping(true);

    // Build full conversation history for context
    const history = updatedMessages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const res = await fetch(`${API_BASE}/v1/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "network-orchestrator",
          messages: history,
        }),
      });

      let reply = "Désolé, je n'ai pas pu obtenir de réponse du serveur.";
      if (res.ok) {
        const data = await res.json();
        reply =
          data?.choices?.[0]?.message?.content ??
          data?.result ??
          JSON.stringify(data, null, 2);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextId.current++,
          role: "assistant",
          content: reply,
          timestamp: new Date(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId.current++,
          role: "assistant",
          content: `Erreur de connexion. Vérifiez que le backend est disponible sur \`${API_BASE}\`.`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setTyping(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const charCount = input.length;

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Ouvrir l'assistant AI"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 active:scale-95 transition-all shadow-lg flex items-center justify-center"
      >
        <MessageSquare className="w-6 h-6 text-white" />
      </button>

      {/* Backdrop + modal */}
      {open && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={(e) => {
            // Close when clicking directly on the backdrop
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className="relative flex flex-col w-[800px] max-w-[90vw] h-[80vh]
                       bg-[#111827] border border-[#1e293b] rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ----------------------------------------------------------------
                Header
            ---------------------------------------------------------------- */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#0f172a] border-b border-[#1e293b] shrink-0">
              {/* Left: status + title */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                <span className="text-slate-100 font-semibold text-sm truncate">
                  AI Network Diagnostics
                </span>
              </div>

              {/* Center: model badge */}
              <div className="hidden sm:flex items-center">
                <span className="px-2.5 py-0.5 rounded-full border border-[#2d3f5e] text-xs font-mono text-slate-400 bg-[#1a2236]">
                  network-orchestrator
                </span>
              </div>

              {/* Right: actions */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={resetConversation}
                  aria-label="Nouvelle conversation"
                  title="Nouvelle conversation"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-slate-100 hover:bg-[#1a2236] transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Nouvelle conversation</span>
                </button>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fermer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-[#1a2236] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ----------------------------------------------------------------
                Messages area
            ---------------------------------------------------------------- */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scroll-smooth"
            >
              {messages.map((msg) =>
                msg.role === "user" ? (
                  /* User bubble — right aligned */
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[70%]">
                      <div className="bg-blue-600/20 border border-blue-500/30 rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm text-slate-100 leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </div>
                      <p className="text-right text-[10px] text-slate-600 mt-1 pr-1">
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* AI card — left aligned, full content width */
                  <div key={msg.id} className="flex justify-start">
                    <div className="w-full max-w-full">
                      <div className="bg-[#1a2236] border border-[#2d3f5e] rounded-2xl rounded-tl-sm px-4 py-3">
                        <div className="prose-sm">
                          {formatMessage(msg.content)}
                        </div>
                      </div>
                      <p className="text-left text-[10px] text-slate-600 mt-1 pl-1">
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                )
              )}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-[#1a2236] border border-[#2d3f5e] rounded-2xl rounded-tl-sm px-5 py-3.5 flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* ----------------------------------------------------------------
                Input area
            ---------------------------------------------------------------- */}
            <div className="px-4 py-3 border-t border-[#1e293b] shrink-0 bg-[#0f172a]">
              <div className="flex gap-3 items-end">
                <div className="flex-1 relative">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={typing}
                    rows={2}
                    placeholder="Décrivez un problème réseau ou posez une question..."
                    className="w-full bg-[#111827] border border-[#1e293b] rounded-xl px-4 py-2.5
                               text-sm text-slate-100 placeholder-slate-500 outline-none resize-none
                               focus:border-blue-500/70 transition-colors disabled:opacity-50
                               leading-6 min-h-[56px] max-h-[144px] overflow-y-auto"
                  />
                  {/* Character count */}
                  {charCount > 0 && (
                    <span className="absolute bottom-2 right-3 text-[10px] text-slate-600 pointer-events-none select-none">
                      {charCount}
                    </span>
                  )}
                </div>

                <button
                  onClick={handleSend}
                  disabled={!input.trim() || typing}
                  aria-label="Envoyer"
                  className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95
                             transition-all flex items-center justify-center disabled:opacity-40
                             disabled:cursor-not-allowed shrink-0 mb-0.5"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>

              <p className="text-[10px] text-slate-600 mt-1.5 pl-1">
                Entrée pour envoyer · Maj+Entrée pour un saut de ligne
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
