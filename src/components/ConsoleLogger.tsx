import React, { useEffect, useRef } from "react";
import { Terminal, Trash2, ArrowDownCircle, ShieldCheck } from "lucide-react";
import { SystemLog } from "../types";

interface ConsoleLoggerProps {
  logs: SystemLog[];
  onClear: () => void;
}

export const ConsoleLogger: React.FC<ConsoleLoggerProps> = ({ logs, onClear }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom of system log
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  const getLogColor = (type: SystemLog["type"]) => {
    switch (type) {
      case "danger":
        return "text-red-400 font-semibold bg-red-950/20 border-l-2 border-red-500 pl-2 py-0.5 my-1";
      case "warning":
        return "text-amber-400 bg-amber-950/10 border-l-2 border-amber-500 pl-2 py-0.5 my-1";
      case "success":
        return "text-emerald-400 font-semibold bg-emerald-950/10 border-l-2 border-emerald-500 pl-2 py-0.5 my-1";
      default:
        return "text-zinc-300 border-l-2 border-zinc-700 pl-2 py-0.5 my-1";
    }
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl flex flex-col h-[340px]">
      <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-4.5 w-4.5 text-zinc-400" />
          <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-300">
            SECURE ACTIVE COGNITIVE COUNTERMEASURE LOGS
          </h2>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1 rounded bg-zinc-900 border border-zinc-800 px-2 py-1 text-[10px] font-mono text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>CLEAR LOGS</span>
        </button>
      </div>

      {/* Terminal View */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto rounded-lg bg-zinc-950 border border-zinc-900/60 p-4 font-mono text-[11px] leading-relaxed custom-scrollbar space-y-1 bg-gradient-to-b from-zinc-950 to-zinc-900/40"
      >
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600 font-mono text-[10px] gap-2">
            <ShieldCheck className="h-8 w-8 text-zinc-800" />
            <span>SECURE SYSTEM IDLE. NO ACTIVE THREAT EVENT THREADS LOGGED.</span>
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className={`flex items-start gap-2.5 ${getLogColor(log.type)}`}>
              <span className="text-zinc-500 shrink-0 select-none">[{log.timestamp}]</span>
              <span className="break-all">{log.message}</span>
            </div>
          ))
        )}
      </div>

      {/* Terminal HUD footer */}
      <div className="mt-2.5 flex items-center justify-between text-[9px] font-mono text-zinc-600 px-1">
        <div className="flex items-center gap-3">
          <span>STREAM: ACTIVE_MITIGATION</span>
          <span>•</span>
          <span>RATE: SECURE_POLLING</span>
        </div>
        <div className="flex items-center gap-1">
          <ArrowDownCircle className="h-3.5 w-3.5" />
          <span>AUTO-SCROLL_ENABLED</span>
        </div>
      </div>
    </div>
  );
};
