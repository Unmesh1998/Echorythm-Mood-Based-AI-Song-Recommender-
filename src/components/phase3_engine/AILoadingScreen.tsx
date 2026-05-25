import React, { useEffect, useState } from "react";
import { Sparkles, Brain, Music, ShieldAlert } from "lucide-react";

interface AILoadingScreenProps {
  prompt: string;
  tag: string;
}

export default function AILoadingScreen({ prompt, tag }: AILoadingScreenProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const stepsList = [
    "Reading user emotional mood spectrum...",
    "Injecting vibe tags to neural compiler...",
    "Fine-tuning acoustic intensity vectors...",
    "Querying GROQ Llama 3.3-70b model...",
    "Synthesizing customized melodic descriptions...",
    "Compiling 10 fictional sonic structures..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev < stepsList.length - 1 ? prev + 1 : prev));
    }, 1800);
    return () => clearInterval(timer);
  }, [stepsList.length]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#fbfcff] select-none relative" id="ai-loading-screen">
      {/* Absolute floating glowing orb */}
      <div className="absolute w-[440px] h-[440px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none animate-pulse" />

      {/* Decorative center spinning circles */}
      <div className="relative w-44 h-44 mb-10 flex items-center justify-center">
        {/* Glowing concentric rings */}
        <div className="absolute inset-0 rounded-full border border-emerald-500/10" style={{ animation: "ping 3s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
        <div className="absolute inset-4 rounded-full border border-emerald-500/20" style={{ animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite" }} />
        <div className="absolute inset-8 rounded-full border-2 border-dashed border-emerald-500/30" style={{ animation: "spin 12s linear infinite" }} />
        
        {/* Core brain/crystal AI chip visual */}
        <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/15 relative z-10" style={{ animation: "bounce 4s infinite" }}>
          <Brain className="w-10 h-10 text-emerald-400 animate-pulse" />
        </div>
      </div>

      {/* Title Details */}
      <div className="text-center space-y-3.5 max-w-md relative z-10">
        <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-3.5 py-1 rounded-full border border-emerald-100 font-extrabold text-[10px] uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" style={{ animation: "spin 6s linear infinite" }} />
          <span>Echorythm Core V3</span>
        </div>

        <h3 className="text-2xl font-black text-zinc-900 tracking-tight font-display">
          Curating Your Vibe
        </h3>

        <p className="text-zinc-400 text-xs font-semibold leading-relaxed uppercase tracking-wider">
          Analyzing: <span className="text-zinc-600">"{prompt || tag}"</span>
        </p>
      </div>

      {/* Dynamic step status logs */}
      <div className="mt-8 bg-white border border-zinc-200/80 rounded-2xl p-4 w-full max-w-sm shadow-sm relative z-10" id="loader-steps-console">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5 mb-2.5">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            Active Compilation Stream
          </span>
          <span className="text-[9px] font-mono text-zinc-400">
            {stepIndex + 1}/{stepsList.length}
          </span>
        </div>

        <div className="space-y-2">
          {stepsList.map((step, idx) => {
            const isDone = idx < stepIndex;
            const isActive = idx === stepIndex;
            const isPending = idx > stepIndex;

            return (
              <div 
                key={step} 
                className={`flex items-center justify-between text-[11px] font-semibold transition-all duration-300 ${
                  isActive 
                    ? "text-emerald-950 translate-x-1" 
                    : isDone 
                    ? "text-zinc-400" 
                    : "text-zinc-300 opacity-60"
                }`}
              >
                <span className="truncate pr-4">{step}</span>
                <span className="font-mono text-[9px] shrink-0">
                  {isDone ? "[ PASS ]" : isActive ? "[ COMPILING ]" : "[ PEND ]"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Waveform footer animation */}
      <div className="absolute bottom-12 flex items-end gap-[3px] h-8 opacity-45">
        {[2, 4, 3, 5, 2, 7, 4, 3, 2, 5, 6, 4, 3, 5, 3, 6, 2, 4, 5, 3].map((val, idx) => (
          <div 
            key={idx} 
            className="w-1 bg-emerald-400 rounded-full" 
            style={{ 
              height: `${val * 14}%`,
              animation: `pulse ${0.8 + (idx % 4) * 0.2}s cubic-bezier(0.4, 0, 0.6, 1) infinite`
            }} 
          />
        ))}
      </div>
    </div>
  );
}
