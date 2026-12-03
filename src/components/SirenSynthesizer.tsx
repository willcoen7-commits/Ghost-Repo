import React, { useEffect, useRef, useState } from "react";
import { Siren, Volume2, VolumeX, HelpCircle, Flame, ShieldAlert } from "lucide-react";

export const SirenSynthesizer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [frequency, setFrequency] = useState<number>(650); // Base Siren Tone
  const [speed, setSpeed] = useState<number>(5); // Alternations per second
  const [volume, setVolume] = useState<number>(0.6);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Stop the acoustic siren synthesizer
  const stopSiren = () => {
    if (osc1Ref.current) {
      try { osc1Ref.current.stop(); } catch (e) {}
      osc1Ref.current = null;
    }
    if (osc2Ref.current) {
      try { osc2Ref.current.stop(); } catch (e) {}
      osc2Ref.current = null;
    }
    if (lfoRef.current) {
      try { lfoRef.current.stop(); } catch (e) {}
      lfoRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
  };

  // Start dual pitch acoustic oscillator warning siren
  const startSiren = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioCtxRef.current = audioCtx;

      // Master Gain Node for volume configuration
      const masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(volume, audioCtx.currentTime);
      gainNodeRef.current = masterGain;

      // Primary Siren Oscillator (Sawtooth waveform for aggressive buzzing alarm)
      const osc1 = audioCtx.createOscillator();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      osc1Ref.current = osc1;

      // Secondary Siren Oscillator (Sine wave to add thickness to the tone)
      const osc2 = audioCtx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(frequency * 0.8, audioCtx.currentTime);
      osc2Ref.current = osc2;

      // LFO (Low Frequency Oscillator) to modulate pitch and make it sound like an acoustic warning siren
      const lfo = audioCtx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(speed, audioCtx.currentTime);
      lfoRef.current = lfo;

      // Depth of pitch sweep modulation
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(250, audioCtx.currentTime); // sweep range

      // Connect LFO to sweep pitch of both oscillators
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfoGain.connect(osc2.frequency);

      // Connect Oscillators to Master Gain and Destination
      osc1.connect(masterGain);
      osc2.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      // Start sound generation
      osc1.start();
      osc2.start();
      lfo.start();

      setIsPlaying(true);
    } catch (e) {
      console.error("Failed to initialize Siren Audio Context", e);
    }
  };

  // Update volume and pitch properties on the active graph
  useEffect(() => {
    if (isPlaying && gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.linearRampToValueAtTime(volume, audioCtxRef.current.currentTime + 0.1);
    }
  }, [volume, isPlaying]);

  useEffect(() => {
    if (isPlaying && osc1Ref.current && osc2Ref.current && audioCtxRef.current) {
      osc1Ref.current.frequency.setValueAtTime(frequency, audioCtxRef.current.currentTime);
      osc2Ref.current.frequency.setValueAtTime(frequency * 0.8, audioCtxRef.current.currentTime);
    }
  }, [frequency, isPlaying]);

  useEffect(() => {
    if (isPlaying && lfoRef.current && audioCtxRef.current) {
      lfoRef.current.frequency.setValueAtTime(speed, audioCtxRef.current.currentTime);
    }
  }, [speed, isPlaying]);

  // Cleanup synthesizer
  useEffect(() => {
    return () => stopSiren();
  }, []);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <Siren className={`h-5 w-5 text-red-500 ${isPlaying ? "animate-spin" : ""}`} />
          <h2 className="font-mono text-sm font-bold tracking-wider text-zinc-200">
            ACOUSTIC LOCKDOWN WARNING SYNTH
          </h2>
        </div>
        <span className="rounded bg-red-950/40 px-2 py-0.5 font-mono text-[10px] text-red-400 border border-red-500/20">
          DISRUPTION SYNTH
        </span>
      </div>

      <p className="mb-4 font-mono text-xs text-zinc-400 leading-relaxed">
        Trigger a loud high-intensity pitch sweep warning alarm. The acoustic synthesizer alternates 
        oscillators up and down to signify physical and network active lockdown.
      </p>

      <div className="space-y-4">
        {/* Toggle Siren trigger button */}
        <button
          onClick={isPlaying ? stopSiren : startSiren}
          className={`w-full flex items-center justify-center gap-2.5 rounded-lg border py-3 px-4 font-mono text-xs font-bold tracking-widest text-white transition-all duration-200 ${
            isPlaying
              ? "bg-red-500 border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse"
              : "bg-zinc-900 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-850"
          }`}
        >
          {isPlaying ? (
            <>
              <Volume2 className="h-4 w-4 animate-bounce" />
              <span>HALT ACTIVE WARNING ALARM</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4" />
              <span>DISPATCH LOCKDOWN SIREN</span>
            </>
          )}
        </button>

        {/* Adjusting params sliders */}
        <div className="grid gap-3 sm:grid-cols-3">
          {/* Tone Knob */}
          <div className="rounded-lg bg-zinc-900/30 p-2.5 border border-zinc-900">
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 mb-1">
              <span>BASE PITCH FREQ</span>
              <span className="text-red-400 font-bold">{frequency}Hz</span>
            </div>
            <input
              type="range"
              min="300"
              max="1500"
              step="50"
              value={frequency}
              onChange={(e) => setFrequency(parseInt(e.target.value))}
              disabled={!isPlaying}
              className="w-full accent-red-500 bg-zinc-850 disabled:opacity-30"
            />
          </div>

          {/* Sweep Speed */}
          <div className="rounded-lg bg-zinc-900/30 p-2.5 border border-zinc-900">
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 mb-1">
              <span>ALARM MOD SPEED</span>
              <span className="text-red-400 font-bold">{speed}Hz</span>
            </div>
            <input
              type="range"
              min="1"
              max="12"
              step="1"
              value={speed}
              onChange={(e) => setSpeed(parseInt(e.target.value))}
              disabled={!isPlaying}
              className="w-full accent-red-500 bg-zinc-850 disabled:opacity-30"
            />
          </div>

          {/* Volume Control */}
          <div className="rounded-lg bg-zinc-900/30 p-2.5 border border-zinc-900">
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 mb-1">
              <span>ALERT GAIN LEVEL</span>
              <span className="text-red-400 font-bold">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-red-500 bg-zinc-850"
            />
          </div>
        </div>

        {/* Security Warning Notice */}
        <div className="flex items-start gap-2 rounded border border-red-950/40 bg-red-950/5 p-2 font-mono text-[10px] text-red-400">
          <Flame className="h-3.5 w-3.5 mt-0.5 shrink-0 animate-pulse text-red-500" />
          <p>
            <strong>EMERGENCY OVERRIDE SIMULATOR:</strong> The active alarm simulates target isolation by sweeping frequencies rapidly. High decibels verify active presence tracking.
          </p>
        </div>
      </div>
    </div>
  );
};
