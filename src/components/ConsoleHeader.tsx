import React, { useEffect, useState } from "react";
import { Shield, Clock, Radio } from "lucide-react";

interface ConsoleHeaderProps {
  systemStatus: string;
  threatLevel: "LOW" | "ELEVATED" | "CRITICAL";
}

export const ConsoleHeader: React.FC<ConsoleHeaderProps> = ({
  systemStatus,
  threatLevel,
}) => {
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace("T", " ").substring(0, 19));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-zinc-900 bg-zinc-950/90 p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        {/* Title Block */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-950/15 text-red-500">
            <Shield className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-mono text-base font-bold tracking-wider text-zinc-100 uppercase">
                ACTIVE DEFENSE INTRUSION CONSOLE
              </h1>
              <span className="rounded bg-red-950/50 px-1.5 py-0.5 font-mono text-[10px] text-red-500 border border-red-900/50">
                v4.9.1-SIM
              </span>
            </div>
            <p className="font-mono text-xs text-zinc-500 mt-0.5">
              Interactive Honeypot & Counter-Attack Mitigation Environment
            </p>
          </div>
        </div>

        {/* Live Gauges & Settings */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Simulation status */}
          <div className="flex items-center gap-2 rounded-xl border border-zinc-900 bg-zinc-950/50 px-4 py-2 font-mono text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-zinc-400 uppercase">ENGINE:</span>
            <span className="text-emerald-400 font-bold uppercase">{systemStatus}</span>
          </div>

          {/* Threat Indicator */}
          <div
            className={`flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-bold transition-all duration-300 border-red-600/80 bg-red-950/10 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.05)]`}
          >
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span className="uppercase">ALERT LEVEL: {threatLevel}</span>
          </div>

          {/* Timestamp Indicator */}
          <div className="flex items-center gap-2 rounded-xl border border-zinc-900 bg-zinc-950/50 px-4 py-2 font-mono text-xs text-zinc-400">
            <Clock className="h-3.5 w-3.5 text-zinc-500" />
            <span>UTC: {currentTime || "SYNCING..."}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
