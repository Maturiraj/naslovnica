"use client";

import { isParentPortalEnabled } from "@/lib/config/featureFlags";
import { sljedeciRok } from "@/components/landing/rok";
import { PLANS } from "@/lib/billing/plans";

export default function RoditeljiUrgency({ onRoditelji, onPlan, onSkripte }) {
  const parentPortalEnabled = isParentPortalEnabled();
  const rok = sljedeciRok();
  return (
    <section style={{background:"var(--bg)",borderTop:"1px solid var(--bdr)",padding:"96px 0",overflow:"hidden",position:"relative"}}>
      <div style={{position:"absolute",top:"30%",left:"-5%",width:500,height:500,background:"radial-gradient(circle,rgba(233,180,70,.06),transparent 65%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"10%",right:"-5%",width:400,height:400,background:"radial-gradient(circle,rgba(75,123,255,.06),transparent 65%)",pointerEvents:"none"}}/>

      <div className="wrap" style={{position:"relative",zIndex:1}}>

        {/* ── RODITELJSKA SEKCIJA ── */}
        <div className="reveal reveal-up" style={{marginBottom:80}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))",gap:48,alignItems:"center"}}>

            {/* Lijevo */}
            <div>
              <div className="eye" style={{marginBottom:12}}>Za roditelje</div>
              <h2 className="d3" style={{marginBottom:16,lineHeight:1.2}}>
                Vi plaćate.<br/><span className="g-gold">Neka se isplati.</span>
              </h2>
              <p style={{color:"var(--muted)",fontSize:15,lineHeight:1.85,marginBottom:24}}>
                Znamo — vi niste ti koji će rješavati zadatke. Ali vi ste ti koji brinu hoće li dijete upisati željeni fakultet. Maturiraj vam daje uvid, mirnoću i alate da to stvarno podržite.
              </p>

              <div style={{display:"flex",flexDirection:"column",gap:14,marginBottom:28}}>
                {[
                  {ic:"📊", t:"Roditeljski uvid",  d:parentPortalEnabled ? "Pratite napredak djeteta: koliko vježba i koji su mu predmeti slabiji." : "Uvid u napredak djeteta pripremamo. Još nije dostupan.", cta:true},
                  {ic:"🎯", t:"Kalkulator bodova",      d:"Vidite realnu sliku — koji fakulteti su dostižni s trenutnim znanjem, što treba poboljšati.", cta:false},
                  {ic:"💬", t:"AI profesor 24/7",       d:"Dijete ne mora čekati privatnog učitelja — može pitati na hrvatskom (uz Pro plan).", cta:false},
                ].map((f, i) => (
                  <div key={i}
                    onClick={f.cta && parentPortalEnabled ? onRoditelji : undefined}
                    style={{display:"flex",gap:14,alignItems:"flex-start",padding:"14px 16px",borderRadius:12,
                      background:f.cta ? "rgba(233,180,70,.06)" : "transparent",
                      border:f.cta ? "1px solid rgba(233,180,70,.2)" : "1px solid transparent",
                      transition:"all .15s", cursor:f.cta && parentPortalEnabled ? "pointer" : "default"}}
                    onMouseEnter={e => { if(f.cta) e.currentTarget.style.background = "rgba(233,180,70,.1)"; }}
                    onMouseLeave={e => { if(f.cta) e.currentTarget.style.background = "rgba(233,180,70,.06)"; }}>
                    <div style={{width:40,height:40,borderRadius:10,background:"rgba(233,180,70,.1)",border:"1px solid rgba(233,180,70,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
                      {f.ic}
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:14,marginBottom:3,display:"flex",alignItems:"center",gap:8}}>
                        {f.t}
                        {f.cta && (
                          <span style={{fontSize:10,fontWeight:700,color:"var(--gold)",background:"rgba(233,180,70,.15)",border:"1px solid rgba(233,180,70,.3)",borderRadius:99,padding:"1px 7px"}}>
                            Otvori →
                          </span>
                        )}
                      </div>
                      <div style={{fontSize:13,color:"var(--muted)",lineHeight:1.6}}>{f.d}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                {parentPortalEnabled ? (
                  <button className="btn bo btn-lg" onClick={onRoditelji}>📊 Za roditelje →</button>
                ) : (
                  <button className="btn bo btn-lg" disabled style={{ opacity: 0.55, cursor: "not-allowed" }}>📊 Za roditelje — uskoro</button>
                )}
                <button className="btn bgh btn-lg" onClick={onPlan}>Pogledaj Pro plan</button>
              </div>
            </div>

            {/* Desno */}
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[
                  {n:"24/7", l:"dostupno, svaki dan",        c:"var(--blue)"},
                  {n:"24",   l:"predmeta u jednoj pretplati",c:"var(--gold)"},
                  {n:"100%", l:"online, bez putovanja",      c:"var(--teal)"},
                ].map((s, i) => (
                  <div key={i} style={{background:"var(--s1)",border:"1px solid var(--bdr)",borderRadius:14,padding:"16px 18px",textAlign:"center"}}>
                    <div style={{fontFamily:"var(--fh)",fontSize:28,fontWeight:900,color:s.c,lineHeight:1,marginBottom:4}}>{s.n}</div>
                    <div style={{fontSize:12,color:"var(--muted)",lineHeight:1.4}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── URGENCY ── */}
        <div className="reveal reveal-up">
          <div style={{background:"linear-gradient(135deg,rgba(248,113,113,.07),rgba(233,180,70,.07))",border:"1px solid rgba(248,113,113,.2)",borderRadius:24,padding:"44px 48px",textAlign:"center",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(248,113,113,.04) 1px,transparent 1px)",backgroundSize:"28px 28px",pointerEvents:"none"}}/>
            <div style={{position:"relative",zIndex:1}}>
              <div style={{fontSize:13,fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:"#f87171",marginBottom:16}}>
                ⏰ Matura se ne čeka
              </div>
              <h2 className="d3" style={{marginBottom:12}}>
                {rok ? <>Sljedeći rok počinje <span style={{color:"#f87171"}}>{rok.datum}</span></> : "Pripremi se na vrijeme"}
              </h2>
              <p style={{color:"var(--muted)",fontSize:15,lineHeight:1.75,maxWidth:520,margin:"0 auto 32px"}}>
                Svaki tjedan bez pripreme je tjedan koji ne možeš vratiti. Kreni na vrijeme i rasporedi gradivo po tjednima.
              </p>

              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:16,maxWidth:520,margin:"0 auto 32px"}}>
                {[
                  {l:"Besplatni račun",      d:"Sve skripte i službeni ispiti", c:"var(--green)", btn:"Otvori skripte", a:onSkripte},
                  {l:`${PLANS.starter.name} — ${PLANS.starter.priceLabel}`, d:"Svi predmeti, objašnjenja, vježbanje",     c:"var(--teal)",  btn:"Počni Standard",  a:onPlan},
                  {l:`${PLANS.pro.name} — ${PLANS.pro.priceLabel}`,    d:"I statistika, AI i roditelji",      c:"var(--blue)",  btn:"Uzmi Pro",       a:onPlan},
                ].map((o, i) => (
                  <div key={i} style={{background:"rgba(7,9,15,.6)",border:`1px solid ${o.c}33`,borderRadius:14,padding:"18px 16px",backdropFilter:"blur(8px)"}}>
                    <div style={{fontWeight:700,fontSize:13,color:o.c,marginBottom:4}}>{o.l}</div>
                    <div style={{fontSize:12,color:"var(--muted)",marginBottom:14,lineHeight:1.5}}>{o.d}</div>
                    <button onClick={o.a}
                      style={{width:"100%",padding:"8px 0",borderRadius:9,border:`1px solid ${o.c}55`,background:`${o.c}18`,color:o.c,fontFamily:"var(--fb)",fontSize:12,fontWeight:700,cursor:"pointer",transition:"all .18s"}}
                      onMouseEnter={e => e.currentTarget.style.background=`${o.c}30`}
                      onMouseLeave={e => e.currentTarget.style.background=`${o.c}18`}>
                      {o.btn} →
                    </button>
                  </div>
                ))}
              </div>

              <div style={{fontSize:13,color:"var(--muted)"}}>
                🔒 Sigurno plaćanje · Otkaži bilo kada · Bez obaveza
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}