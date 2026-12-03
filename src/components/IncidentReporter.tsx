import React, { useState } from "react";
import { Mail, Copy, Check, Send, AlertCircle, FileSpreadsheet, ShieldAlert } from "lucide-react";
import { HackerProfile, DefenseSettings } from "../types";

interface IncidentReporterProps {
  profile: HackerProfile;
  settings: DefenseSettings;
  userEmail: string;
}

export const IncidentReporter: React.FC<IncidentReporterProps> = ({
  profile,
  settings,
  userEmail,
}) => {
  const [recipient, setRecipient] = useState<string>(userEmail || "willcoen7@gmail.com");
  const [copied, setCopied] = useState<boolean>(false);

  // Generate formatted incident text report based on active state parameters
  const generateReportText = () => {
    return `======================================================================
🚨 CLASS-ALPHA SECURITY INCIDENT INVESTIGATION DOSSIER 🚨
======================================================================
Generated on: ${new Date().toISOString()}
Reporting System: Active Countermeasure Aegis Simulator

Dear Victim,

Our automated intrusion honeypot sandbox has detected and neutralized an unauthorized threat vector targeting your device. Active defenses were triggered to isolate the intruder and protect your secure session parameters.

Below is the verified suspect profile, geolocation tracking metadata, and hardware telemetry extracted during the countermeasures cycle:

----------------------------------------------------------------------
Suspect Tracking & Network Telemetry
----------------------------------------------------------------------
Suspect IP Address: ${profile.ip}
Physical Coordinates: Lat ${profile.latitude.toFixed(6)} | Lng ${profile.longitude.toFixed(6)}
Approximate Location: ${profile.location}
ISP Network: ${profile.userISP}
Hardware MAC Address: ${profile.macAddress}
Device Hardware: ${profile.deviceType}
Operating System: ${profile.os}
Assessed Threat Risk Score: ${profile.riskScore}% Critical

----------------------------------------------------------------------
Triggered Active Defense Countermeasures
----------------------------------------------------------------------
- Acoustic Siren Warning Alarm: [${settings.sirenActive ? "ENABLED" : "DISABLED"}] (Loud sweeping acoustic loop frequency dispatched)
- Remote Lockdown & Freeze: [${settings.lockdownSimulated ? "ENABLED" : "DISABLED"}] (Remote lock state signal broadcasted)
- Camera Optic Snapshot: [${settings.autoCaptureCamera ? "ENABLED" : "DISABLED"}] (Optical frame logged)
- Social Media Broadcast Queue: [${settings.broadcastSocials ? "QUEUED" : "DEFERRED"}] (Target profile dispatched to security feeds)
- Police Precinct Dispatch: [${settings.notifyCyberPolice ? "FILED" : "DEFERRED"}] (Incident filed with Cyber Police)

======================================================================
This report contains sensitive threat tracking information. Keep this secure and forward it to your local cyber division precinct for further incident forensic support.
======================================================================`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(`🚨 SECURITY ALERT: Incident Report for IP ${profile.ip}`);
    const body = encodeURIComponent(generateReportText());
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-emerald-400" />
          <h2 className="font-mono text-sm font-bold tracking-wider text-zinc-200">
            INCIDENT DOSSIER MAIL CENTER
          </h2>
        </div>
        <span className="rounded bg-emerald-950/40 px-2 py-0.5 font-mono text-[10px] text-emerald-400 border border-emerald-500/20">
          SECURE OUTBOUND
        </span>
      </div>

      <p className="mb-4 font-mono text-xs text-zinc-400 leading-relaxed">
        Review the formatted report of the hacker's location and device details. 
        Forward this automatically to your personal email address or open your system mail client.
      </p>

      {/* Recipient Config Form */}
      <div className="space-y-4">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label className="mb-1 block font-mono text-[10px] font-bold text-zinc-500">
              VICTIM'S EMAIL RECIPIENT:
            </label>
            <input
              type="email"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="victim@example.com"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 font-mono text-xs text-zinc-200 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex items-end gap-2 pt-1 sm:pt-4">
            {/* Copy Report Button */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 font-mono text-xs text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 active:scale-95 transition"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>COPY REPORT</span>
                </>
              )}
            </button>

            {/* Email Dispatch Button */}
            <button
              onClick={handleSendEmail}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-500 bg-emerald-600 px-4 py-2 font-mono text-xs font-bold text-white hover:bg-emerald-500 active:scale-95 transition shadow-[0_0_12px_rgba(16,185,129,0.2)]"
            >
              <Send className="h-4 w-4" />
              <span>LAUNCH CLIENT</span>
            </button>
          </div>
        </div>

        {/* Dynamic Report Dossier Preview Block */}
        <div className="rounded-lg border border-zinc-900 bg-zinc-950 p-3">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] font-bold text-zinc-500">
            <FileSpreadsheet className="h-3.5 w-3.5 text-zinc-500" />
            <span>REPORT FILE: INTRUDER_TELEMETRY.LOG</span>
          </div>
          <pre className="max-h-40 overflow-y-auto rounded bg-zinc-900/50 p-2.5 font-mono text-[10px] text-zinc-400 leading-normal custom-scrollbar whitespace-pre-wrap select-all">
            {generateReportText()}
          </pre>
        </div>

        {/* Security Warning */}
        <div className="flex items-start gap-2.5 rounded border border-emerald-950/40 bg-emerald-950/5 p-3">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <p className="font-mono text-[10px] text-zinc-500 leading-normal">
            Executing the outbound mail client routes all suspect data via local standard mail transport, 
            ensuring the threat intelligence report lands securely in your active inbox.
          </p>
        </div>
      </div>
    </div>
  );
};
