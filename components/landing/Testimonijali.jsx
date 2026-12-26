"use client";

const STAVKE = [
  { ic:"📖", naslov:"Skripte", opis:"Gradivo po predmetima i razinama. U cijelosti uz besplatni račun." },
  { ic:"⭐", naslov:"Discere ispiti", opis:"Izvorna pitanja s državnih matura uz timer i službeni odgovori nakon predaje. Besplatno uz prijavu." },
  { ic:"🔎", naslov:"Objašnjenja i plan", opis:"Razrada, objašnjenja i vježbanje uz Standard. AI i napredna statistika uz Pro." },
  { ic:"🎯", naslov:"Kalkulator bodova", opis:"Upiši rezultate i usporedi ih s bodovima za studije." },
];

export default function Testimonijali() {
  return (
    <section style={{background:"var(--s1)",borderTop:"1px solid var(--bdr)",borderBottom:"1px solid var(--bdr)",padding:"88px 0"}}>
      <div className="wrap">
        <div style={{textAlign:"center",marginBottom:40}} className="reveal reveal-up">
          <div className="eye" style={{marginBottom:11}}>Što dobivaš</div>
          <h2 className="d2">Alati za pripremu mature</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
          {STAVKE.map(s => (
            <div key={s.naslov} style={{background:"var(--bg)",border:"1px solid var(--bdr)",borderRadius:16,padding:"22px 20px"}}>
              <div style={{fontSize:24,marginBottom:10}} aria-hidden="true">{s.ic}</div>
              <h3 style={{fontSize:15,fontWeight:700,marginBottom:6}}>{s.naslov}</h3>
              <p style={{fontSize:13,color:"var(--muted)",lineHeight:1.7}}>{s.opis}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
