import React from "react";
import {
  ShieldAlert,
  Volume2,
  Camera,
  Lock,
  Mail,
  Share2,
  Users,
  Power,
  Siren,
  BellRing,
} from "lucide-react";
import { DefenseSettings } from "../types";

interface ActiveDefenseTogglesProps {
  settings: DefenseSettings;
  onToggle: (key: keyof DefenseSettings) => void;
  onTriggerInstantCounter: () => void;
  isCountering: boolean;
}

export const ActiveDefenseToggles: React.FC<ActiveDefenseTogglesProps> = ({
  settings,
  onToggle,
  onTriggerInstantCounter,
  isCountering,
}) => {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-red-500" />
          <h2 className="font-mono text-sm font-bold tracking-wider text-zinc-200">
            ACTIVE DEFENSE ARSENAL CONFIG
          </h2>
        </div>
        <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-500 border border-zinc-800">
          ACTIVE DEFENSIBILITY
        </span>
      </div>

      <p className="mb-4 font-mono text-xs text-zinc-400 leading-relaxed">
        Toggle simulated mitigation countermeasures below. When an intrusion is logged, 
        your configured actions will execute immediately on the sandbox simulator to redirect or halt the threat.
      </p>

      {/* Switch Matrix Grid */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Toggle 1: Siren Warning */}
        <div
          onClick={() => onToggle("sirenActive")}
          className={`group flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-all duration-200 ${
            settings.sirenActive
              ? "border-red-500 bg-red-950/15 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.08)]"
              : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all ${
                settings.sirenActive
                  ? "border-red-500 bg-red-950/30 text-red-400"
                  : "border-zinc-700 bg-zinc-800 text-zinc-400"
              }`}
            >
              <Siren className={`h-4.5 w-4.5 ${settings.sirenActive ? "animate-bounce" : ""}`} />
            </div>
            <div>
              <div className="font-mono text-xs font-bold">Acoustic Siren Siren</div>
              <div className="font-mono text-[10px] text-zinc-500">Unmutable loop simulation</div>
            </div>
          </div>
          <div
            className={`relative h-5 w-9 rounded-full transition-all ${
              settings.sirenActive ? "bg-red-500" : "bg-zinc-800"
            }`}
          >
            <div
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                settings.sirenActive ? "left-4.5 shadow-md" : "left-0.5"
              }`}
            />
          </div>
        </div>

        {/* Toggle 2: Lockdown Device */}
        <div
          onClick={() => onToggle("lockdownSimulated")}
          className={`group flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-all duration-200 ${
            settings.lockdownSimulated
              ? "border-amber-500 bg-amber-950/15 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.08)]"
              : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all ${
                settings.lockdownSimulated
                  ? "border-amber-500 bg-amber-950/30 text-amber-400"
                  : "border-zinc-700 bg-zinc-800 text-zinc-400"
              }`}
            >
              <Lock className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold">Hacker Lockdown</div>
              <div className="font-mono text-[10px] text-zinc-500">Simulate system halt & freeze</div>
            </div>
          </div>
          <div
            className={`relative h-5 w-9 rounded-full transition-all ${
              settings.lockdownSimulated ? "bg-amber-500" : "bg-zinc-800"
            }`}
          >
            <div
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                settings.lockdownSimulated ? "left-4.5 shadow-md" : "left-0.5"
              }`}
            />
          </div>
        </div>

        {/* Toggle 3: Snap Camera Pics */}
        <div
          onClick={() => onToggle("autoCaptureCamera")}
          className={`group flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-all duration-200 ${
            settings.autoCaptureCamera
              ? "border-sky-500 bg-sky-950/15 text-sky-400 shadow-[0_0_12px_rgba(14,165,233,0.08)]"
              : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all ${
                settings.autoCaptureCamera
                  ? "border-sky-500 bg-sky-950/30 text-sky-400"
                  : "border-zinc-700 bg-zinc-800 text-zinc-400"
              }`}
            >
              <Camera className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold">Camera Capture</div>
              <div className="font-mono text-[10px] text-zinc-500">Snap threat surroundings</div>
            </div>
          </div>
          <div
            className={`relative h-5 w-9 rounded-full transition-all ${
              settings.autoCaptureCamera ? "bg-sky-500" : "bg-zinc-800"
            }`}
          >
            <div
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                settings.autoCaptureCamera ? "left-4.5 shadow-md" : "left-0.5"
              }`}
            />
          </div>
        </div>

        {/* Toggle 4: Victim Instant Email Alert */}
        <div
          onClick={() => onToggle("autoEmailVictim")}
          className={`group flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-all duration-200 ${
            settings.autoEmailVictim
              ? "border-emerald-500 bg-emerald-950/15 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.08)]"
              : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all ${
                settings.autoEmailVictim
                  ? "border-emerald-500 bg-emerald-950/30 text-emerald-400"
                  : "border-zinc-700 bg-zinc-800 text-zinc-400"
              }`}
            >
              <Mail className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold">Email Report</div>
              <div className="font-mono text-[10px] text-zinc-500">Forward telemetry dossier</div>
            </div>
          </div>
          <div
            className={`relative h-5 w-9 rounded-full transition-all ${
              settings.autoEmailVictim ? "bg-emerald-500" : "bg-zinc-800"
            }`}
          >
            <div
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                settings.autoEmailVictim ? "left-4.5 shadow-md" : "left-0.5"
              }`}
            />
          </div>
        </div>

        {/* Toggle 5: Broadcast Socials */}
        <div
          onClick={() => onToggle("broadcastSocials")}
          className={`group flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-all duration-200 ${
            settings.broadcastSocials
              ? "border-purple-500 bg-purple-950/15 text-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.08)]"
              : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all ${
                settings.broadcastSocials
                  ? "border-purple-500 bg-purple-950/30 text-purple-400"
                  : "border-zinc-700 bg-zinc-800 text-zinc-400"
              }`}
            >
              <Share2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold">Social Broadcast</div>
              <div className="font-mono text-[10px] text-zinc-500">Post threat snapshot to feed</div>
            </div>
          </div>
          <div
            className={`relative h-5 w-9 rounded-full transition-all ${
              settings.broadcastSocials ? "bg-purple-500" : "bg-zinc-800"
            }`}
          >
            <div
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                settings.broadcastSocials ? "left-4.5 shadow-md" : "left-0.5"
              }`}
            />
          </div>
        </div>

        {/* Toggle 6: Police Notification */}
        <div
          onClick={() => onToggle("notifyCyberPolice")}
          className={`group flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-all duration-200 ${
            settings.notifyCyberPolice
              ? "border-blue-500 bg-blue-950/15 text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.08)]"
              : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-all ${
                settings.notifyCyberPolice
                  ? "border-blue-500 bg-blue-950/30 text-blue-400"
                  : "border-zinc-700 bg-zinc-800 text-zinc-400"
              }`}
            >
              <Users className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold">Cyber Police dispatch</div>
              <div className="font-mono text-[10px] text-zinc-500">Automated precinct filing</div>
            </div>
          </div>
          <div
            className={`relative h-5 w-9 rounded-full transition-all ${
              settings.notifyCyberPolice ? "bg-blue-500" : "bg-zinc-800"
            }`}
          >
            <div
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                settings.notifyCyberPolice ? "left-4.5 shadow-md" : "left-0.5"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Instant Action Fire Button */}
      <div className="mt-5 border-t border-zinc-800/80 pt-4">
        <button
          onClick={onTriggerInstantCounter}
          disabled={isCountering}
          className={`relative w-full flex items-center justify-center gap-2 rounded-lg py-3 px-4 font-mono text-xs font-bold tracking-widest text-white transition-all duration-300 ${
            isCountering
              ? "bg-red-950 border border-red-500/30 text-red-400 cursor-not-allowed animate-pulse"
              : "bg-red-600 border border-red-500 hover:bg-red-500 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] active:scale-98"
          }`}
        >
          <Power className="h-4.5 w-4.5" />
          {isCountering ? "SIMULATING MITIGATION CHAIN..." : "FORCE FIRE ACTIVE RE-ACTION CHAIN"}
        </button>
      </div>
    </div>
  );
};
