"use client";

import { useRef, useState } from "react";

/* Subtle synthesized construction-site ambience (no audio asset needed):
   layered low drones + a slow filtered noise "wind". Off by default. */
export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  function build(ctx: AudioContext) {
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // two detuned low drones
    [55, 82.5].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.12 : 0.06;
      o.connect(g).connect(master);
      o.start();
    });

    // filtered noise wind
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 420;
    const ng = ctx.createGain();
    ng.gain.value = 0.05;
    noise.connect(lp).connect(ng).connect(master);
    noise.start();

    gainRef.current = master;
  }

  function toggle() {
    if (!ctxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctxRef.current = new Ctx();
      build(ctxRef.current);
    }
    const ctx = ctxRef.current!;
    const g = gainRef.current!;
    if (ctx.state === "suspended") ctx.resume();
    const next = !on;
    g.gain.cancelScheduledValues(ctx.currentTime);
    g.gain.linearRampToValueAtTime(next ? 0.5 : 0, ctx.currentTime + (next ? 1.2 : 0.5));
    setOn(next);
  }

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Mute ambience" : "Play ambience"}
      className="pointer-events-auto fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-void/60 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-titanium-300/70 backdrop-blur transition hover:text-white"
    >
      <span className="flex h-3 items-end gap-[2px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-[2px] bg-energy transition-all"
            style={{ height: on ? `${6 + i * 3}px` : "3px", opacity: on ? 1 : 0.5 }}
          />
        ))}
      </span>
      {on ? "Sound on" : "Sound off"}
    </button>
  );
}
