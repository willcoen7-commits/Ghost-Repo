import React, { useState, useEffect } from "react";
import {
  Shield,
  Terminal,
  Activity,
  AlertCircle,
  RefreshCw,
  Server,
  Zap,
  Radio,
  Sliders,
  Sparkles,
} from "lucide-react";
import { ConsoleHeader } from "./components/ConsoleHeader";
import { ActiveDefenseToggles } from "./components/ActiveDefenseToggles";
import { HackerDetailsCard } from "./components/HackerDetailsCard";
import { VoiceChanger } from "./components/VoiceChanger";
import { SirenSynthesizer } from "./components/SirenSynthesizer";
import { ThreatProfiler } from "./components/ThreatProfiler";
import { ConsoleLogger } from "./components/ConsoleLogger";
import { IncidentReporter } from "./components/IncidentReporter";
import { HackerProfile, DefenseSettings, SystemLog } from "./types";

// Static mock hacker databases to cycle through on scans for high fidelity
const mockHackers: HackerProfile[] = [
  {
    ip: "185.220.101.4",
    deviceType: "ASUS ROG G15 Desktop PC",
    os: "Kali Linux v2026.2 (x86_64)",
    location: "Moscow, Russian Federation",
    latitude: 55.7558,
    longitude: 37.6173,
    riskScore: 92,
    compromisedData: ["Port 22/SSH", "Port 3389/RDP", "Port 8080/HTTP-Proxy"],
    lastActive: "Just now",
    userISP: "PJSC Rostelecom Broadband",
    macAddress: "B4:2E:99:A1:CC:02",
  },
  {
    ip: "103.85.204.18",
    deviceType: "Apple iPhone 15 Pro",
    os: "iOS v17.4.1 (Mobile)",
    location: "Shenzhen, Guangdong, China",
    latitude: 22.5431,
    longitude: 114.0579,
    riskScore: 78,
    compromisedData: ["Port 443/SSL", "Port 80/HTTP"],
    lastActive: "2 min ago",
    userISP: "China Telecom Mobile",
    macAddress: "4C:11:AE:F5:88:B9",
  },
  {
    ip: "45.138.16.55",
    deviceType: "Generic Server Blade VPS",
    os: "Ubuntu Server v24.04 LTS (x86_64)",
    location: "Frankfurt, Hessen, Germany",
    latitude: 50.1109,
    longitude: 8.6821,
    riskScore: 85,
    compromisedData: ["Port 23/Telnet", "Port 53/DNS", "Port 21/FTP"],
    lastActive: "15 sec ago",
    userISP: "DigitalOcean Datacenter Network",
    macAddress: "00:16:3E:99:FA:CC",
  },
  {
    ip: "198.51.100.122",
    deviceType: "Raspberry Pi 5 Model B",
    os: "Raspbian OS / Debian v12 (arm64)",
    location: "Austin, Texas, USA",
    latitude: 30.2672,
    longitude: -97.7431,
    riskScore: 64,
    compromisedData: ["Port 110/POP3", "Port 25/SMTP"],
    lastActive: "1 min ago",
    userISP: "Charter Spectrum Cable",
    macAddress: "D8:3A:DD:C0:FF:EE",
  },
];

export default function App() {
  const [hackerIndex, setHackerIndex] = useState<number>(0);
  const [profile, setProfile] = useState<HackerProfile>(mockHackers[0]);
  const [isLoadingProfile, setIsLoadingProfile] = useState<boolean>(false);

  // Active Defense System Configuration Settings
  const [settings, setSettings] = useState<DefenseSettings>({
    sirenActive: true,
    sirenFrequency: 650,
    sirenVolume: 0.5,
    autoCaptureCamera: true,
    lockdownSimulated: true,
    autoEmailVictim: true,
    broadcastSocials: false,
    notifyCyberPolice: true,
  });

  // System scrolling logs
  const [logs, setLogs] = useState<SystemLog[]>([
    {
      id: "init",
      timestamp: new Date().toLocaleTimeString(),
      message: "SYSTEM ONLINE: Active Countermeasure Aegis Core loaded.",
      type: "info",
    },
    {
      id: "gps",
      timestamp: new Date().toLocaleTimeString(),
      message: "GPS RECON SATELLITE: Online and syncing coordinate links.",
      type: "success",
    },
    {
      id: "honeypot",
      timestamp: new Date().toLocaleTimeString(),
      message: "HONEYPOT SANDBOX: Ports 22, 23, 80, 443 active and listening.",
      type: "info",
    },
  ]);

  const [isCountering, setIsCountering] = useState<boolean>(false);

  // Add system log helper
  const addLog = (message: string, type: SystemLog["type"] = "info") => {
    const newLog: SystemLog = {
      id: Math.random().toString(),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type,
    };
    setLogs((prev) => [...prev, newLog]);
  };

  // Switch toggle configuration handler
  const handleToggleSetting = (key: keyof DefenseSettings) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      addLog(
        `System parameter ${String(key)} toggled to ${updated[key] ? "ENABLED" : "DISABLED"}`,
        updated[key] ? "success" : "warning"
      );
      return updated;
    });
  };

  // Generate new mock attacker profiles (simulate re-scan)
  const handleRegenerateProfile = () => {
    setIsLoadingProfile(true);
    addLog("Re-calibrating telemetry sweep arrays...", "info");

    setTimeout(() => {
      const nextIndex = (hackerIndex + 1) % mockHackers.length;
      setHackerIndex(nextIndex);
      const nextProfile = mockHackers[nextIndex];
      setProfile(nextProfile);
      setIsLoadingProfile(false);

      addLog(`NEW INTRUSION THREAD LOGGED. IP Detected: ${nextProfile.ip}`, "danger");
      addLog(`Tracking device: ${nextProfile.deviceType} running ${nextProfile.os}`, "warning");
      addLog(`Approximate location: ${nextProfile.location}`, "info");
    }, 1200);
  };

  // Send settings to server to simulate action chain execution logs
  const handleTriggerCounterattack = async () => {
    setIsCountering(true);
    addLog("WARNING: INITIALIZING HIGH-INTENSITY COUNTERMEASURE ARSENAL...", "danger");

    try {
      const response = await fetch("/api/threat/trigger-defense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings,
          profile,
          userEmail: "willcoen7@gmail.com",
        }),
      });

      const data = await response.json();
      if (response.ok && data.logs) {
        // Sequentially print logs to terminal to simulate high fidelity execution speeds
        data.logs.forEach((logLine: string, idx: number) => {
          setTimeout(() => {
            const isDanger = logLine.includes("LOCKED") || logLine.includes("SIREN");
            const isSuccess = logLine.includes("COMPLETE") || logLine.includes("FORWARDED");
            addLog(logLine, isDanger ? "danger" : isSuccess ? "success" : "info");

            if (idx === data.logs.length - 1) {
              setIsCountering(false);
            }
          }, (idx + 1) * 400);
        });
      } else {
        throw new Error("Countermeasure response handshake failed.");
      }
    } catch (err) {
      console.error(err);
      addLog("COUNTERMEASURE FAILED: Simulation engine pipeline disconnect.", "danger");
      setIsCountering(false);
    }
  };

  // Initial target logged sequence
  useEffect(() => {
    setTimeout(() => {
      addLog(`🚨 ALARM INTRUSION TRIPPED: Port scanning from suspicious remote terminal!`, "danger");
      addLog(`GEOLOCATION SUSPECT: ${profile.location} (${profile.ip})`, "warning");
    }, 1800);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-red-500/30 selection:text-red-200">
      {/* Header HUD */}
      <ConsoleHeader
        systemStatus={isCountering ? "ACTIVE COUNTERMEASURE" : "AWAITING THREAT SCAN"}
        threatLevel={profile.riskScore >= 85 ? "CRITICAL" : "ELEVATED"}
      />

      {/* Main Panel Body Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid gap-6">
        {/* Top Status Alert Dashboard Banner */}
        <div className="rounded-2xl border border-red-900/40 bg-zinc-950/80 p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_0_15px_rgba(239,68,68,0.02)]">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl border border-red-500/20 bg-red-950/10 flex items-center justify-center text-red-500 shrink-0">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold tracking-wider text-zinc-100 uppercase leading-snug">
                INTRUDER EXPLOITATION VECTOR ALERT: ACTIVE HONEYPOT<br />PENETRATION RECORDED
              </div>
              <p className="font-mono text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
                Target IP address <span className="text-red-500 font-bold">{profile.ip}</span> has initiated multiple SSH requests.<br />Active defensive mitigations stand by.
              </p>
            </div>
          </div>
          
          <button
            onClick={handleRegenerateProfile}
            disabled={isLoadingProfile}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-850 hover:border-zinc-700 px-5 py-3 font-mono text-xs font-bold text-zinc-300 active:scale-95 transition whitespace-nowrap disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isLoadingProfile ? "animate-spin" : ""}`} />
            <span>FORCE SCAN TRAP</span>
          </button>
        </div>

        {/* Dashboard 3-Column Grid */}
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Column 1: Config and Toggles (4-span on large screens) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Active Toggles */}
            <ActiveDefenseToggles
              settings={settings}
              onToggle={handleToggleSetting}
              onTriggerInstantCounter={handleTriggerCounterattack}
              isCountering={isCountering}
            />

            {/* Siren Warning synth module */}
            <SirenSynthesizer />
          </div>

          {/* Column 2: Hacker Telemetry Tracker & AI Profiler (5-span on large screens) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Suspect Telemetry Profile Card */}
            <HackerDetailsCard
              profile={profile}
              onRegenerate={handleRegenerateProfile}
              isLoading={isLoadingProfile}
            />

            {/* Voice Changer module */}
            <VoiceChanger />
          </div>

          {/* Column 3: Intelligent Profiler, Live log, Emailer (3-span or stacked) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Threat AI Profiler Dossier */}
            <ThreatProfiler profile={profile} />

            {/* Outbound Emailer Report */}
            <IncidentReporter
              profile={profile}
              settings={settings}
              userEmail="willcoen7@gmail.com"
            />
          </div>
        </div>

        {/* Bottom Full-Width Scrolling Terminal Logger */}
        <div className="grid gap-6">
          <ConsoleLogger logs={logs} onClear={() => setLogs([])} />
        </div>
      </main>

      {/* Futuristic footer credit line */}
      <footer className="mt-8 border-t border-zinc-900 bg-zinc-950/40 py-4 text-center font-mono text-[10px] text-zinc-600">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>COGNITIVE MITIGATION CORE: v4.9.1 • SECURE ACTIVE FIREWALL ENVIRONMENT</span>
          <span>© 2026 ACTIVE INTRUSION DEFENSIBILITY CO-PILOT</span>
        </div>
      </footer>
    </div>
  );
}
