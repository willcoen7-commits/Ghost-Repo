import React, { useEffect, useRef, useState } from "react";
import { Mic, MicOff, VolumeX, Volume2, AudioLines, Settings, Sliders } from "lucide-react";

export const VoiceChanger: React.FC = () => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [effectType, setEffectType] = useState<"robotic" | "alien" | "distortion" | "lowpitch">("robotic");
  const [feedbackLevel, setFeedbackLevel] = useState<number>(0.4);
  const [volume, setVolume] = useState<number>(0.7);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  // Audio effect nodes
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const delayNodeRef = useRef<DelayNode | null>(null);
  const feedbackGainRef = useRef<GainNode | null>(null);
  const waveshaperNodeRef = useRef<WaveShaperNode | null>(null);
  const outputGainRef = useRef<GainNode | null>(null);

  // Stop all active voice processing
  const stopVoiceChanger = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    setIsActive(false);
  };

  // Start Voice Changer Audio Graph
  const startVoiceChanger = async () => {
    setErrorMsg("");
    try {
      // 1. Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      mediaStreamRef.current = stream;
      setHasPermission(true);

      // 2. Initialize Audio Context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioContextRef.current = audioCtx;

      if (audioCtx.state === "suspended") {
        await audioCtx.resume();
      }

      // 3. Create Source Node from stream
      const source = audioCtx.createMediaStreamSource(stream);
      sourceNodeRef.current = source;

      // 4. Create Effect Nodes
      const filter = audioCtx.createBiquadFilter();
      filterNodeRef.current = filter;

      const delay = audioCtx.createDelay(1.0);
      delayNodeRef.current = delay;

      const feedbackGain = audioCtx.createGain();
      feedbackGainRef.current = feedbackGain;

      const waveshaper = audioCtx.createWaveShaper();
      waveshaperNodeRef.current = waveshaper;

      const outputGain = audioCtx.createGain();
      outputGainRef.current = outputGain;

      // Configure output volume from current volume state
      outputGain.gain.setValueAtTime(volume, audioCtx.currentTime);

      // Connect filter to output destination
      outputGain.connect(audioCtx.destination);

      // 5. Connect and set parameters based on selected mode
      applyAudioSettings(
        audioCtx,
        source,
        filter,
        delay,
        feedbackGain,
        waveshaper,
        outputGain,
        effectType,
        feedbackLevel
      );

      setIsActive(true);
    } catch (err: any) {
      console.error("Microphone access error:", err);
      setHasPermission(false);
      setErrorMsg(err.message || "Microphone access denied or unsupported on this device.");
      setIsActive(false);
    }
  };

  // Distortion curve math helper
  const makeDistortionCurve = (amount = 50) => {
    const k = typeof amount === "number" ? amount : 50;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  };

  // Apply effect graph values cleanly
  const applyAudioSettings = (
    ctx: AudioContext,
    source: MediaStreamAudioSourceNode,
    filter: BiquadFilterNode,
    delay: DelayNode,
    feedbackGain: GainNode,
    waveshaper: WaveShaperNode,
    outputGain: GainNode,
    selectedEffect: "robotic" | "alien" | "distortion" | "lowpitch",
    fbLevel: number
  ) => {
    // Reset configurations by disconnecting node outputs
    try { source.disconnect(); } catch (e) {}
    try { filter.disconnect(); } catch (e) {}
    try { delay.disconnect(); } catch (e) {}
    try { feedbackGain.disconnect(); } catch (e) {}
    try { waveshaper.disconnect(); } catch (e) {}

    // Setup feedback gain
    feedbackGain.gain.setValueAtTime(fbLevel, ctx.currentTime);

    switch (selectedEffect) {
      case "robotic":
        // Robotic comb-filter effect
        filter.type = "peaking";
        filter.frequency.setValueAtTime(150, ctx.currentTime);
        filter.Q.setValueAtTime(20, ctx.currentTime);
        delay.delayTime.setValueAtTime(0.03, ctx.currentTime);

        source.connect(filter);
        filter.connect(outputGain);

        // Feedback line
        filter.connect(delay);
        delay.connect(feedbackGain);
        feedbackGain.connect(filter);
        break;

      case "alien":
        // Alien resonant frequency bandpass
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1100, ctx.currentTime);
        filter.Q.setValueAtTime(12, ctx.currentTime);
        delay.delayTime.setValueAtTime(0.09, ctx.currentTime);

        source.connect(filter);
        filter.connect(outputGain);

        filter.connect(delay);
        delay.connect(feedbackGain);
        feedbackGain.connect(filter);
        break;

      case "distortion":
        // Overdrive fuzz clipping distortion
        waveshaper.curve = makeDistortionCurve(100);
        waveshaper.oversample = "4x";

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1600, ctx.currentTime);

        source.connect(waveshaper);
        waveshaper.connect(filter);
        filter.connect(outputGain);
        break;

      case "lowpitch":
        // Deep low-pass dark force voice
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(400, ctx.currentTime);
        filter.Q.setValueAtTime(6, ctx.currentTime);
        delay.delayTime.setValueAtTime(0.06, ctx.currentTime);

        source.connect(filter);
        filter.connect(outputGain);

        filter.connect(delay);
        delay.connect(feedbackGain);
        feedbackGain.connect(filter);
        break;
    }
  };

  // Re-apply audio values when feedback or effect change live
  useEffect(() => {
    if (
      isActive &&
      audioContextRef.current &&
      sourceNodeRef.current &&
      filterNodeRef.current &&
      delayNodeRef.current &&
      feedbackGainRef.current &&
      waveshaperNodeRef.current &&
      outputGainRef.current
    ) {
      applyAudioSettings(
        audioContextRef.current,
        sourceNodeRef.current,
        filterNodeRef.current,
        delayNodeRef.current,
        feedbackGainRef.current,
        waveshaperNodeRef.current,
        outputGainRef.current,
        effectType,
        feedbackLevel
      );
    }
  }, [effectType, feedbackLevel]);

  // Update output volume dynamically
  useEffect(() => {
    if (isActive && outputGainRef.current && audioContextRef.current) {
      try {
        outputGainRef.current.gain.linearRampToValueAtTime(
          volume,
          audioContextRef.current.currentTime + 0.05
        );
      } catch (e) {
        outputGainRef.current.gain.setValueAtTime(volume, audioContextRef.current.currentTime);
      }
    }
  }, [volume, isActive]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      stopVoiceChanger();
    };
  }, []);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
      {/* Title */}
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <Mic className="h-5 w-5 text-sky-400 animate-pulse" />
          <h2 className="font-mono text-sm font-bold tracking-wider text-zinc-200">
            ACOUSTIC VOICE ALTERATION RADAR
          </h2>
        </div>
        <span className="rounded bg-sky-950/40 px-2 py-0.5 font-mono text-[10px] text-sky-400 border border-sky-500/20">
          REAL-TIME MIC FEEDBACK
        </span>
      </div>

      <p className="mb-4 font-mono text-xs text-zinc-400 leading-relaxed">
        Speak into your microphone to simulate safe communication or taunt threat agents. 
        Your true voice is altered via real-time synthesis filters to preserve maximum anonymity.
      </p>

      {/* Main Activation Trigger */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-900/40 p-4 rounded-lg border border-zinc-800">
          <div className="flex items-center gap-3">
            <button
              onClick={isActive ? stopVoiceChanger : startVoiceChanger}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all ${
                isActive
                  ? "bg-red-500 border-red-400 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)] animate-pulse"
                  : "bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700 hover:text-white"
              }`}
            >
              {isActive ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            <div>
              <div className="font-mono text-xs font-bold text-zinc-200">
                {isActive ? "VOICE ENCODER: ON-AIR" : "ACTIVATE AUDIO GRAPH"}
              </div>
              <div className="font-mono text-[10px] text-zinc-500">
                {isActive ? "Microphone stream altered safely" : "Requires microphone permission"}
              </div>
            </div>
          </div>

          {/* Graphic Equalizer Wave Simulation */}
          {isActive ? (
            <div className="flex items-center gap-0.5 h-6 px-4">
              <span className="w-1 bg-sky-500 h-2 animate-[pulse_0.4s_infinite_alternate]" />
              <span className="w-1 bg-sky-400 h-5 animate-[pulse_0.6s_infinite_alternate]" />
              <span className="w-1 bg-sky-500 h-3 animate-[pulse_0.5s_infinite_alternate]" />
              <span className="w-1 bg-sky-400 h-6 animate-[pulse_0.7s_infinite_alternate]" />
              <span className="w-1 bg-sky-500 h-4 animate-[pulse_0.3s_infinite_alternate]" />
              <span className="w-1 bg-sky-400 h-1 animate-[pulse_0.8s_infinite_alternate]" />
            </div>
          ) : (
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-600">
              <AudioLines className="h-4 w-4" />
              <span>LINK READY</span>
            </div>
          )}
        </div>

        {/* Warning messages if permission is blocked */}
        {errorMsg && (
          <div className="rounded border border-red-500/20 bg-red-500/5 p-2.5 font-mono text-[10px] text-red-400">
            <strong>HARDWARE ERROR:</strong> {errorMsg}
          </div>
        )}

        {/* Controls block (disabled if voice modifier is inactive) */}
        <div className={`space-y-4 transition-opacity duration-200 ${isActive ? "opacity-100" : "opacity-50 pointer-events-none"}`}>
          {/* Effect Selector Toggles */}
          <div>
            <label className="mb-2 block font-mono text-[10px] font-bold text-zinc-500">
              SELECT SOUND DSP ALGORITHM:
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { id: "robotic", label: "CYBER ROBOT" },
                { id: "alien", label: "SPACE BEAM" },
                { id: "distortion", label: "FUZZ DIST" },
                { id: "lowpitch", label: "DARK VOID" },
              ].map((eff) => (
                <button
                  key={eff.id}
                  onClick={() => setEffectType(eff.id as any)}
                  className={`rounded border py-1.5 px-2 text-center font-mono text-[10px] font-bold transition-all ${
                    effectType === eff.id
                      ? "border-sky-500 bg-sky-950/35 text-sky-400 shadow-[0_0_8px_rgba(14,165,233,0.1)]"
                      : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"
                  }`}
                >
                  {eff.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders Grid: Volume & Feedback */}
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Output Volume Control Slider */}
            <div className="rounded-lg bg-zinc-900/30 p-3 border border-zinc-900">
              <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 mb-1.5">
                <span className="flex items-center gap-1">
                  {volume === 0 ? (
                    <VolumeX className="h-3 w-3 text-red-400" />
                  ) : (
                    <Volume2 className="h-3 w-3 text-sky-400" />
                  )}
                  OUTPUT VOLUME GAIN
                </span>
                <span className="text-sky-400 font-bold">{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1.5"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-sky-500 bg-zinc-800"
              />
            </div>

            {/* Feedback Level Knob Slider */}
            <div className="rounded-lg bg-zinc-900/30 p-3 border border-zinc-900">
              <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 mb-1.5">
                <span className="flex items-center gap-1">
                  <Sliders className="h-3 w-3 text-sky-400" />
                  FEEDBACK DECAY RATIO
                </span>
                <span className="text-sky-400 font-bold">{Math.round(feedbackLevel * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.85"
                step="0.05"
                value={feedbackLevel}
                onChange={(e) => setFeedbackLevel(parseFloat(e.target.value))}
                className="w-full accent-sky-500 bg-zinc-800"
              />
            </div>
          </div>
        </div>

        {/* Audio feedback notice block */}
        <div className="flex items-start gap-2 rounded border border-zinc-800 bg-zinc-900/10 p-2 font-mono text-[10px] text-zinc-500">
          <Settings className="h-3.5 w-3.5 mt-0.5 shrink-0 text-sky-500" />
          <p>
            <strong>Note:</strong> To prevent howling speaker squeals or feedback, please use headphones when operating the active mic feedback loop.
          </p>
        </div>
      </div>
    </div>
  );
};

