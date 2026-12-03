import React, { useState, useEffect } from "react";
import { Sparkles, BrainCircuit, Terminal, FileText, CheckCircle2, ShieldAlert } from "lucide-react";
import { HackerProfile } from "../types";

interface ThreatProfilerProps {
  profile: HackerProfile;
}

export const ThreatProfiler: React.FC<ThreatProfilerProps> = ({ profile }) => {
  const [report, setReport] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const generateAIAnalysis = async () => {
    setLoading(true);
    setError("");
    setReport("");
    try {
      const response = await fetch("/api/threat/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile }),
      });
      const data = await response.json();
      if (response.ok) {
        setReport(data.report);
      } else {
        throw new Error(data.error || "Failed to generate security dossier.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while compiling remote profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateAIAnalysis();
  }, [profile.ip]); // Re-run when new profile is loaded

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-indigo-400" />
          <h2 className="font-mono text-sm font-bold tracking-wider text-zinc-200">
            AI CO-PILOT: THREAT PSYCHOLOGICAL ANALYSIS
          </h2>
        </div>
        <span className="rounded bg-indigo-950/40 px-2 py-0.5 font-mono text-[10px] text-indigo-400 border border-indigo-500/20">
          GEMINI COGNITIVE PROFILER
        </span>
      </div>

      <p className="mb-4 font-mono text-xs text-zinc-400 leading-relaxed">
        Our defensive neural agent evaluates intruder vectors (IP {profile.ip}, OS {profile.os}) to synthesize 
        behavioral characteristics, geographical hacker groups, and strategic tactical countermeasures.
      </p>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-8 font-mono text-xs text-zinc-500 gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-500 opacity-75"></span>
            <Sparkles className="h-5 w-5 text-indigo-400 animate-spin" />
          </div>
          <span>RUNNING GEMINI DEEP RECONNAISSANCE PATTERNS...</span>
        </div>
      ) : error ? (
        <div className="rounded border border-red-950/40 bg-red-950/5 p-4 font-mono text-xs text-red-400 space-y-2">
          <div className="font-bold flex items-center gap-1.5 text-red-500">
            <ShieldAlert className="h-4 w-4" />
            <span>AI ENGINE CONNECTION DELAYED</span>
          </div>
          <p className="text-[11px] text-zinc-500 leading-relaxed">
            The AI profiling system is awaiting local sandbox configuration. Please make sure the backend is active.
          </p>
          <button
            onClick={generateAIAnalysis}
            className="rounded border border-red-950/80 bg-red-950/20 px-3 py-1 text-[10px] hover:bg-red-950/40 text-red-300 font-bold"
          >
            RE-TRIGGER AI DOSSIER
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-4 font-mono text-xs text-zinc-300 leading-relaxed max-h-64 overflow-y-auto custom-scrollbar whitespace-pre-wrap">
            <div className="flex items-center gap-2 text-indigo-400 mb-2 font-bold text-[11px] border-b border-zinc-800/60 pb-1.5">
              <FileText className="h-4 w-4" />
              <span>CLASSIFIED INTRUDER ASSESSMENT DOSSIER</span>
            </div>
            {report || "Awaiting profile data..."}
          </div>

          <div className="flex items-center gap-2 rounded bg-indigo-950/15 p-2 border border-indigo-500/10 font-mono text-[10px] text-indigo-400">
            <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0" />
            <span>Threat tactics auto-updated based on Gemini 3.5 Reconnaissance model.</span>
          </div>
        </div>
      )}
    </div>
  );
};
