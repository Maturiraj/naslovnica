"use client";
import { useState, useEffect } from "react";
import { sljedeciRok } from "@/components/landing/rok";

export default function HeroCountdown() {
  const [rok, setRok] = useState(null);

  useEffect(() => {
    const calc = () => setRok(sljedeciRok());
    calc();
    const t = setInterval(calc, 60000);
    return () => clearInterval(t);
  }, []);

  if (rok === null) return null;

  const color = rok.dana > 90 ? "var(--teal)" : rok.dana > 30 ? "var(--gold)" : "#f87171";

  return (
    <div className="hero-countdown" style={{display:"inline-flex",alignItems:"center",gap:10,padding:"8px 16px",borderRadius:99,background:`${color}12`,border:`1px solid ${color}33`,marginBottom:16}}>
      {rok.dana > 0 && (
        <span style={{fontFamily:"var(--fh)",fontSize:22,fontWeight:900,color,lineHeight:1}}>
          {rok.dana}
        </span>
      )}
      <span style={{fontSize:12,color:"var(--muted)"}}>
        {rok.dana > 0 ? "dana do mature" : "Ispiti su u tijeku"} &middot; {rok.naziv} {rok.godina}.
      </span>
    </div>
  );
}