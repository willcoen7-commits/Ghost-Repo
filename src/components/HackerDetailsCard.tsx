import React from "react";
import { Terminal, MapPin, Smartphone, ShieldCheck, RefreshCw, AlertTriangle, Cpu, Globe } from "lucide-react";
import { HackerProfile } from "../types";

interface HackerDetailsCardProps {
  profile: HackerProfile;
  onRegenerate: () => void;
  isLoading: boolean;
}

export const HackerDetailsCard: React.FC<HackerDetailsCardProps> = ({
  profile,
  onRegenerate,
  isLoading,
}) => {
  // Generate coordinates indicator or a small grid representation for the tactical map
  const renderMockTacticalMap = () => {
    // We simulate latitude and longitude plotting on a responsive tactical grid.
    // Normalized position mapping to a 200x120 map canvas
    const x = Math.floor(((profile.longitude + 180) / 360) * 180) + 10;
    const y = Math.floor(((90 - profile.latitude) / 180) * 100) + 10;

    return (
      <div className="relative mt-3 h-32 w-full rounded-lg border border-zinc-800 bg-zinc-950 overflow-hidden font-mono">
        {/* Decorative Grid Line System */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:16px_16px] opacity-35" />
        
        {/* Simulated sonar circle */}
        <div 
          style={{ left: `${x}%`, top: `${y}%` }} 
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative flex h-8 w-8 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/40 opacity-75"></span>
            <div className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
          </div>
        </div>

        {/* HUD Data overlays */}
        <div className="absolute left-2 top-2 rounded bg-zinc-900/90 px-1.5 py-0.5 text-[8px] text-zinc-400 border border-zinc-800">
          SYS_GPS_TRACKER: CALIBRATED
        </div>

        <div className="absolute right-2 bottom-2 rounded bg-red-950/80 px-1.5 py-0.5 text-[8px] text-red-400 border border-red-500/20 font-bold">
          LAT: {profile.latitude.toFixed(4)} | LNG: {profile.longitude.toFixed(4)}
        </div>

        {/* Compass markings */}
        <div className="absolute bottom-2 left-2 text-[8px] text-zinc-600">
          WGS84 • MERCATOR_PROJ
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-5 w-5 text-emerald-400" />
          <h2 className="font-mono text-sm font-bold tracking-wider text-zinc-200">
            INTRUDER HARDWARE & TRACKING PROFILE
          </h2>
        </div>
        <button
          onClick={onRegenerate}
          disabled={isLoading}
          className="flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 font-mono text-xs text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span>RE-SCAN</span>
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Left Side: Parameters List */}
        <div className="space-y-2.5">
          {/* IP Address Row */}
          <div className="flex items-center justify-between rounded bg-zinc-900/50 p-2 border border-zinc-900">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-xs text-zinc-500">IP ADDRESS:</span>
            </div>
            <span className="font-mono text-xs font-semibold text-zinc-100">{profile.ip}</span>
          </div>

          {/* Device Type Row */}
          <div className="flex items-center justify-between rounded bg-zinc-900/50 p-2 border border-zinc-900">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-sky-400" />
              <span className="font-mono text-xs text-zinc-500">DEVICE HARDWARE:</span>
            </div>
            <span className="font-mono text-xs font-semibold text-zinc-100 truncate max-w-[150px]">
              {profile.deviceType}
            </span>
          </div>

          {/* OS details Row */}
          <div className="flex items-center justify-between rounded bg-zinc-900/50 p-2 border border-zinc-900">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-xs text-zinc-500">SYSTEM ARCH:</span>
            </div>
            <span className="font-mono text-xs font-semibold text-zinc-100">{profile.os}</span>
          </div>

          {/* Physical Location */}
          <div className="flex items-center justify-between rounded bg-zinc-900/50 p-2 border border-zinc-900">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-red-400" />
              <span className="font-mono text-xs text-zinc-500">PHYSICAL REGION:</span>
            </div>
            <span className="font-mono text-xs font-semibold text-zinc-100">{profile.location}</span>
          </div>

          {/* Network ISP */}
          <div className="flex items-center justify-between rounded bg-zinc-900/50 p-2 border border-zinc-900">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500 font-bold">ISP:</span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-zinc-300">{profile.userISP}</span>
          </div>

          {/* MAC address */}
          <div className="flex items-center justify-between rounded bg-zinc-900/50 p-2 border border-zinc-900">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500 font-bold">HW MAC_ADDR:</span>
            </div>
            <span className="font-mono text-xs text-zinc-300">{profile.macAddress}</span>
          </div>
        </div>

        {/* Right Side: Map & Threat Dial Info */}
        <div className="flex flex-col justify-between">
          <div className="rounded-lg bg-zinc-900/30 p-2 border border-zinc-900">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-500">THREAT RISK ASSESSMENT:</span>
              <span
                className={`font-bold px-1.5 py-0.5 rounded ${
                  profile.riskScore >= 80
                    ? "bg-red-500/10 text-red-400 border border-red-500/20"
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}
              >
                {profile.riskScore}% RISK
              </span>
            </div>
          </div>

          {/* Live Map Plotter */}
          {renderMockTacticalMap()}
        </div>
      </div>

      {/* Flagged credentials or targeted vector highlights */}
      <div className="mt-4 rounded-lg border border-red-950/40 bg-red-950/5 p-3">
        <div className="flex items-start gap-2.5 font-mono text-xs text-red-400">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 animate-pulse" />
          <div>
            <div className="font-bold">SUSPECTED COMPROMISED SYSTEM PORT DETECTED:</div>
            <div className="mt-1 text-[11px] text-zinc-400 leading-normal">
              Simulated security ports {profile.compromisedData.join(", ")} have triggered honeypot telemetry. 
              Countermeasures stand by to broadcast location, lock target, and play disruption sound.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
