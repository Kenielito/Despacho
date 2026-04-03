import { useState, useEffect, useRef } from "react";

/* ─── Auth ─── */
const USERS = {
  "Arvin":    "5532",
  "Oswald":   "5534",
  "Jonathan": "5533",
};

/* ─── Login Screen ─── */
function LoginScreen({ onLogin }) {
  const [user, setUser]   = useState("");
  const [pass, setPass]   = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const attempt = () => {
    const match = Object.keys(USERS).find(u => u.toLowerCase() === user.trim().toLowerCase());
    if (match && USERS[match] === pass.trim()) {
      onLogin(match);
    } else {
      setError("¡QUE CABILDADA! deja el azúcar que te tiene mal chico 🤦");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={{minHeight:"100vh",background:"#000",display:"flex",alignItems:"center",
      justifyContent:"center",fontFamily:"'SF Pro Display',-apple-system,'Helvetica Neue',sans-serif",
      padding:20,position:"relative",overflow:"hidden"}}>

      <style>{`
        @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-10px)}40%{transform:translateX(10px)}60%{transform:translateX(-7px)}80%{transform:translateX(7px)}}
        @keyframes floatA{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(30px,-40px) scale(1.08)}}
        @keyframes floatB{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-25px,35px) scale(1.05)}}
        @keyframes floatC{0%,100%{transform:translate(0,0)}50%{transform:translate(20px,25px)}}
        .linp{width:100%;padding:14px 16px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);
          border-radius:14px;font-size:15px;color:#fff;box-sizing:border-box;font-family:inherit;outline:none;
          backdrop-filter:blur(10px);transition:border .2s}
        .linp::placeholder{color:rgba(255,255,255,.3)}
        .linp:focus{border-color:rgba(139,92,246,.6);background:rgba(139,92,246,.08)}
      `}</style>

      {/* Ambient blobs */}
      <div style={{position:"absolute",width:500,height:500,borderRadius:"50%",
        background:"radial-gradient(circle,rgba(139,92,246,.35) 0%,transparent 70%)",
        top:-100,left:-100,animation:"floatA 8s ease-in-out infinite",pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:400,height:400,borderRadius:"50%",
        background:"radial-gradient(circle,rgba(59,130,246,.3) 0%,transparent 70%)",
        bottom:-80,right:-60,animation:"floatB 10s ease-in-out infinite",pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:300,height:300,borderRadius:"50%",
        background:"radial-gradient(circle,rgba(236,72,153,.2) 0%,transparent 70%)",
        top:"40%",right:"20%",animation:"floatC 12s ease-in-out infinite",pointerEvents:"none"}}/>

      <div style={{width:"100%",maxWidth:380,display:"flex",flexDirection:"column",alignItems:"center",gap:28,position:"relative"}}>

        {/* Logo */}
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
          <div style={{width:80,height:80,borderRadius:22,
            background:"linear-gradient(135deg,#8B5CF6,#3B82F6)",
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:38,
            boxShadow:"0 0 40px rgba(139,92,246,.5),0 0 80px rgba(59,130,246,.2)"}}>⚡</div>
          <div style={{color:"#fff",fontWeight:700,fontSize:24,letterSpacing:.5,textAlign:"center"}}>Despacho de Materiales</div>
          <div style={{color:"rgba(255,255,255,.4)",fontSize:13}}>Contratistas Eléctricos</div>
        </div>

        {/* Glass card */}
        <div style={{width:"100%",background:"rgba(255,255,255,.05)",
          border:"1px solid rgba(255,255,255,.1)",borderRadius:28,padding:"32px 28px",
          backdropFilter:"blur(40px)",WebkitBackdropFilter:"blur(40px)",
          boxShadow:"0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.1)",
          animation:shake?"shake .4s ease":"none"}}>

          <div style={{fontWeight:700,fontSize:20,color:"#fff",marginBottom:4}}>Iniciar Sesión</div>
          <div style={{fontSize:13,color:"rgba(255,255,255,.4)",marginBottom:24}}>Solo personal autorizado</div>

          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            <div>
              <label style={{fontSize:11,fontWeight:600,color:"rgba(255,255,255,.4)",
                textTransform:"uppercase",letterSpacing:1,display:"block",marginBottom:8}}>Usuario</label>
              <input className="linp" placeholder="Ej: Arvin" value={user}
                onChange={e=>{setUser(e.target.value);setError("");}}
                onKeyDown={e=>e.key==="Enter"&&attempt()} autoFocus/>
            </div>
            <div>
              <label style={{fontSize:11,fontWeight:600,color:"rgba(255,255,255,.4)",
                textTransform:"uppercase",letterSpacing:1,display:"block",marginBottom:8}}>Contraseña</label>
              <input className="linp" type="password" placeholder="••••••" value={pass}
                onChange={e=>{setPass(e.target.value);setError("");}}
                onKeyDown={e=>e.key==="Enter"&&attempt()}/>
            </div>

            {error&&(
              <div style={{background:"rgba(239,68,68,.15)",border:"1px solid rgba(239,68,68,.3)",
                borderRadius:12,padding:"10px 14px",fontSize:13,color:"#FCA5A5",fontWeight:500}}>
                🔒 {error}
              </div>
            )}

            <button onClick={attempt}
              style={{padding:"14px",background:"linear-gradient(135deg,#8B5CF6,#3B82F6)",
                color:"#fff",border:"none",borderRadius:16,fontSize:15,fontWeight:700,
                cursor:"pointer",fontFamily:"inherit",marginTop:4,
                boxShadow:"0 8px 24px rgba(139,92,246,.4)",letterSpacing:.3}}>
              Entrar →
            </button>
          </div>
        </div>

        <div style={{color:"rgba(255,255,255,.2)",fontSize:11,textAlign:"center"}}>
          Solo personal autorizado puede acceder al sistema
        </div>
      </div>
    </div>
  );
}

/* ─── Employees ─── */
const EMPLOYEES = [
  "Arvin Otero","Jerry Otero","Oswald Vázquez","Resley Díaz",
  "Ángel Narváez","Jonathan Meléndez","Olvin Otero","Brian Quiñones",
  "Christian Dávila","Alexis Colón","Kevin Miranda","Bryan Aviles",
  "Waldemar Villanueva"
];

/* ─── Default categories (editable at runtime) ─── */
const DEFAULT_CATEGORIES = ["Tubería","Luminaria","Cable","Breaker","Conduit","Conector","Otro"];
// "Otro" is the only non-material category by default
const NON_MATERIAL = ["Otro"];

/* ─── Initial inventory ─── */
const INITIAL_INVENTORY = [
  {id:1,category:"Tubería",  name:'Tubería EMT 1/2"',         unit:"tubos", qty:50},
  {id:2,category:"Tubería",  name:'Tubería EMT 3/4"',         unit:"tubos", qty:30},
  {id:3,category:"Tubería",  name:'Tubería EMT 1"',           unit:"tubos", qty:20},
  {id:4,category:"Luminaria",name:"Luminaria LED 2x4 40W",    unit:"QTY",   qty:15},
  {id:5,category:"Luminaria",name:"Luminaria LED 2x2 20W",    unit:"QTY",   qty:10},
  {id:6,category:"Cable",    name:"Cable #12 AWG THHN Negro", unit:"rollos",qty:8},
  {id:7,category:"Cable",    name:"Cable #12 AWG THHN Blanco",unit:"rollos",qty:8},
  {id:8,category:"Cable",    name:"Cable #10 AWG THHN Verde", unit:"rollos",qty:5},
];

/* ─── Stock level ─── */
const stockLevel = qty => {
  if (qty <= 5)  return {level:"LOW",    color:"#F87171",bg:"rgba(239,68,68,.15)",  bar:"linear-gradient(90deg,#EF4444,#F97316)", pct:Math.max(5,(qty/5)*33)};
  if (qty <= 15) return {level:"MEDIUM", color:"#FCD34D",bg:"rgba(245,158,11,.15)", bar:"linear-gradient(90deg,#F59E0B,#EAB308)", pct:33+((qty-5)/10)*34};
  return               {level:"FULL",   color:"#34D399",bg:"rgba(16,185,129,.15)", bar:"linear-gradient(90deg,#10B981,#06B6D4)", pct:Math.min(100,67+((qty-15)/35)*33)};
};
const LVL = {LOW:"🔴",MEDIUM:"🟡",FULL:"🟢"};

/* ─── Helpers ─── */
const ff        = "'SF Pro Display',-apple-system,'Helvetica Neue',sans-serif";
const fmt       = d => new Date(d).toLocaleString("es-PR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:true});
const fmtDate   = d => new Date(d).toLocaleDateString("es-PR",{day:"2-digit",month:"2-digit",year:"numeric"});
const fmtTime   = d => new Date(d).toLocaleTimeString("es-PR",{hour:"2-digit",minute:"2-digit",hour12:true});
const todayKey  = () => new Date().toISOString().slice(0,10);
const catIcon   = c => ({"Tubería":"🔩","Luminaria":"💡","Cable":"🔌","Breaker":"⚡","Conduit":"🔧","Conector":"🔗","Otro":"📦"}[c]||"🏷️");
const fuzzyMatch = (dispName, inv) => {
  const dn = dispName.toLowerCase().trim();
  return inv.find(i=>i.name.toLowerCase()===dn)
      || inv.find(i=>{ const n=i.name.toLowerCase(); return dn.includes(n)||n.includes(dn); })
      || null;
};

/* ─── Printable Slip ─── */
function generateSlipHTML(slip) {
  const {date,dispatches,closedAt} = slip;
  const total     = dispatches.length;
  const delivered = dispatches.filter(d=>d.status==="Entregado").length;
  const pending   = total-delivered;
  const rows = dispatches.map(d=>`
    <tr>
      <td class="td">#${d.id}</td>
      <td class="td">${d.employee}</td>
      <td class="td">${d.items.map(i=>`${i.qty} ${i.unit} — ${i.name}`).join("<br/>")}</td>
      <td class="td">${fmtTime(d.exitTime)}</td>
      <td class="td">${d.deliveryTime?fmtTime(d.deliveryTime):"—"}</td>
      <td class="td"><span class="pill ${d.status==="Entregado"?"ok":"pend"}">${d.status}</span></td>
    </tr>`).join("");
  return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"/>
<title>Dispatch Slip — ${date}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#fff;color:#1E293B;padding:40px;font-size:13px}
.print-btn{display:block;margin:0 auto 28px;padding:11px 32px;background:#1E3A5F;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}
.header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:28px;padding-bottom:20px;border-bottom:3px solid #1E3A5F}
.bolt{font-size:30px;background:#F59E0B;border-radius:10px;width:52px;height:52px;display:flex;align-items:center;justify-content:center}
.logo{display:flex;align-items:center;gap:14px}
.co{font-size:21px;font-weight:800;color:#1E3A5F;letter-spacing:1px}
.sub{font-size:11px;color:#64748B;margin-top:3px}
.slip-title{font-size:18px;font-weight:800;color:#1E3A5F;text-align:right;letter-spacing:1.5px}
.slip-date{font-size:13px;color:#64748B;text-align:right;margin-top:4px}
.slip-gen{font-size:11px;color:#94A3B8;text-align:right;margin-top:2px}
.summary{display:flex;gap:14px;margin-bottom:24px}
.sc{flex:1;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:14px;text-align:center}
.sc-num{font-size:30px;font-weight:800;color:#1E3A5F}
.sc.ok .sc-num{color:#10B981}.sc.warn .sc-num{color:#F59E0B}
.sc-lbl{font-size:10px;color:#64748B;text-transform:uppercase;letter-spacing:.5px;margin-top:4px}
table{width:100%;border-collapse:collapse;margin-bottom:32px}
thead{background:#1E3A5F;color:#fff}
th{padding:10px 12px;text-align:left;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px}
.td{padding:9px 12px;border-bottom:1px solid #F1F5F9;vertical-align:top;font-size:12.5px}
tr:nth-child(even){background:#F8FAFC}
.pill{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:12px}
.ok{background:#D1FAE5;color:#065F46}.pend{background:#FFF3CD;color:#856404}
.footer{margin-top:20px;padding-top:16px;border-top:2px solid #E2E8F0;display:flex;justify-content:space-between;align-items:flex-end}
.fnote{font-size:11px;color:#94A3B8}
.sig-line{width:200px;border-bottom:1.5px solid #334155;margin-bottom:4px;margin-left:auto}
.sig-lbl{font-size:10px;color:#64748B;text-align:center}
@media print{.print-btn{display:none}}
</style></head><body>
<button class="print-btn" onclick="window.print()">🖨 Imprimir / Descargar PDF</button>
<div class="header">
  <div class="logo"><div class="bolt">⚡</div><div><div class="co">CONTRATISTAS ELÉCTRICOS</div><div class="sub">SISTEMA DE DESPACHO DE MATERIALES</div></div></div>
  <div><div class="slip-title">DISPATCH SLIP</div><div class="slip-date">📅 ${date}</div><div class="slip-gen">Generado: ${fmt(closedAt)}</div></div>
</div>
<div class="summary">
  <div class="sc"><div class="sc-num">${total}</div><div class="sc-lbl">Total</div></div>
  <div class="sc ok"><div class="sc-num">${delivered}</div><div class="sc-lbl">Entregados</div></div>
  <div class="sc warn"><div class="sc-num">${pending}</div><div class="sc-lbl">Pendientes</div></div>
</div>
<table>
  <thead><tr><th>#</th><th>Empleado</th><th>Materiales / Herramientas</th><th>Salida</th><th>Entrega</th><th>Estatus</th></tr></thead>
  <tbody>${rows}</tbody>
</table>
<div class="footer">
  <div class="fnote">Documento generado automáticamente · Despacho de Materiales<br/>Conserve este registro para sus archivos.</div>
  <div><div class="sig-line"></div><div class="sig-lbl">Supervisor / Encargado</div></div>
</div></body></html>`;
}
function openSlip(slip, setSlipView){ setSlipView(slip); }
const Overlay = ({children}) => (
  <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.75)",backdropFilter:"blur(20px)",
    WebkitBackdropFilter:"blur(20px)",display:"flex",alignItems:"center",justifyContent:"center",
    zIndex:1000,padding:20}}>{children}</div>
);
const Modal = ({title,onClose,children,narrow}) => (
  <div style={{...S.modalBox,maxWidth:narrow?400:580}}>
    <div style={S.mHead}>
      <span style={S.mTitle}>{title}</span>
      <button style={S.mClose} onClick={onClose}>✕</button>
    </div>
    <div style={{padding:"20px 24px",display:"flex",flexDirection:"column",gap:8,maxHeight:"72vh",overflowY:"auto"}}>
      {children}
    </div>
  </div>
);
const MFoot = ({children}) => (
  <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:8,paddingTop:12,
    borderTop:"1px solid rgba(255,255,255,.08)"}}>{children}</div>
);
const Lbl = ({children}) => (
  <label style={{fontSize:11,fontWeight:600,color:"rgba(255,255,255,.4)",textTransform:"uppercase",
    letterSpacing:.8,marginTop:4,display:"block"}}>{children}</label>
);

/* ─── Styles ─── */
const glass = {background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)"};
const S = {
  root:       {fontFamily:ff,background:"#050508",minHeight:"100vh",color:"#fff",position:"relative"},
  loading:    {display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",fontSize:20,color:"rgba(255,255,255,.5)",fontFamily:ff,background:"#050508"},
  header:     {background:"rgba(5,5,8,.85)",backdropFilter:"blur(30px)",WebkitBackdropFilter:"blur(30px)",borderBottom:"1px solid rgba(255,255,255,.07)",padding:"14px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,position:"sticky",top:0,zIndex:100},
  hL:         {display:"flex",alignItems:"center",gap:12},
  bolt:       {fontSize:20,background:"linear-gradient(135deg,#8B5CF6,#3B82F6)",borderRadius:12,width:40,height:40,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:"0 0 16px rgba(139,92,246,.4)"},
  hTitle:     {fontSize:15,fontWeight:700,letterSpacing:.3,color:"#fff"},
  hSub:       {fontSize:10,color:"rgba(255,255,255,.3)",marginTop:1},
  hR:         {display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},
  badge:      {background:"linear-gradient(135deg,#F59E0B,#EF4444)",color:"#fff",fontSize:11,fontWeight:700,padding:"4px 11px",borderRadius:20,boxShadow:"0 4px 12px rgba(245,158,11,.3)"},
  alertBadge: {background:"rgba(239,68,68,.18)",color:"#FCA5A5",border:"1px solid rgba(239,68,68,.25)",fontSize:11,fontWeight:700,padding:"4px 11px",borderRadius:20,cursor:"pointer"},
  clock:      {fontSize:13,fontWeight:600,color:"rgba(255,255,255,.35)",fontVariantNumeric:"tabular-nums"},
  btnClose:   {padding:"7px 13px",background:"rgba(239,68,68,.12)",color:"#FCA5A5",border:"1px solid rgba(239,68,68,.2)",borderRadius:10,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:ff},
  nav:        {display:"flex",background:"rgba(5,5,8,.7)",backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,.06)",padding:"0 20px",flexWrap:"nowrap",overflowX:"auto"},
  tab:        {padding:"12px 18px",border:"none",background:"none",cursor:"pointer",fontSize:12,fontWeight:500,color:"rgba(255,255,255,.3)",borderBottom:"2px solid transparent",marginBottom:-1,display:"flex",alignItems:"center",gap:5,fontFamily:ff,whiteSpace:"nowrap",transition:"color .2s"},
  tabA:       {padding:"12px 18px",border:"none",background:"none",cursor:"pointer",fontSize:12,fontWeight:700,color:"#fff",borderBottom:"2px solid #8B5CF6",marginBottom:-1,display:"flex",alignItems:"center",gap:5,fontFamily:ff,whiteSpace:"nowrap"},
  tBadge:     {background:"linear-gradient(135deg,#8B5CF6,#3B82F6)",color:"#fff",fontSize:9,fontWeight:700,padding:"1px 6px",borderRadius:8},
  main:       {padding:"20px 20px",maxWidth:1100,margin:"0 auto"},
  bar:        {display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18,flexWrap:"wrap",gap:10},
  filters:    {display:"flex",gap:8,flexWrap:"wrap"},
  sel:        {padding:"7px 12px",...glass,borderRadius:12,fontSize:12,color:"rgba(255,255,255,.75)",cursor:"pointer",fontFamily:ff},
  btnP:       {padding:"9px 18px",background:"linear-gradient(135deg,#8B5CF6,#3B82F6)",color:"#fff",border:"none",borderRadius:12,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:ff,boxShadow:"0 4px 16px rgba(139,92,246,.35)"},
  btnOk:      {padding:"8px 14px",background:"linear-gradient(135deg,#10B981,#059669)",color:"#fff",border:"none",borderRadius:10,fontSize:12,fontWeight:600,cursor:"pointer",flex:1,fontFamily:ff,boxShadow:"0 4px 12px rgba(16,185,129,.25)"},
  btnX:       {padding:"7px 10px",background:"rgba(239,68,68,.12)",color:"#FCA5A5",border:"1px solid rgba(239,68,68,.18)",borderRadius:10,fontSize:12,cursor:"pointer",fontWeight:700,fontFamily:ff},
  btnOut:     {padding:"7px 14px",background:"rgba(139,92,246,.12)",color:"#A78BFA",border:"1px solid rgba(139,92,246,.25)",borderRadius:10,fontSize:12,cursor:"pointer",fontWeight:600,fontFamily:ff,marginTop:4},
  btnCan:     {padding:"9px 18px",...glass,color:"rgba(255,255,255,.55)",borderRadius:12,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:ff},
  empty:      {textAlign:"center",color:"rgba(255,255,255,.18)",padding:"60px 20px",fontSize:15},
  grid:       {display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:12},
  card:       {...glass,borderRadius:20,padding:18},
  cTop:       {display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12},
  avatar:     {width:38,height:38,borderRadius:11,background:"linear-gradient(135deg,#8B5CF6,#3B82F6)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,flexShrink:0},
  cName:      {fontWeight:700,fontSize:14,color:"#fff"},
  cId:        {fontSize:11,color:"rgba(255,255,255,.28)",marginTop:1},
  pill:       {fontSize:10,fontWeight:700,padding:"3px 9px",borderRadius:20,display:"flex",alignItems:"center",gap:4,whiteSpace:"nowrap"},
  dot:        {width:6,height:6,borderRadius:"50%",display:"inline-block",flexShrink:0},
  iBox:       {background:"rgba(255,255,255,.04)",borderRadius:12,padding:"9px 11px",marginBottom:10,border:"1px solid rgba(255,255,255,.05)"},
  iRow:       {display:"flex",justifyContent:"space-between",padding:"3px 0",fontSize:12},
  notes:      {fontSize:11,color:"rgba(255,255,255,.38)",background:"rgba(245,158,11,.07)",border:"1px solid rgba(245,158,11,.13)",padding:"5px 9px",borderRadius:9,marginBottom:9},
  times:      {display:"flex",gap:14,marginBottom:10,flexWrap:"wrap"},
  tBlock:     {display:"flex",flexDirection:"column",gap:1},
  tLbl:       {fontSize:9,color:"rgba(255,255,255,.28)",fontWeight:600,textTransform:"uppercase",letterSpacing:.5},
  tVal:       {fontSize:12,fontWeight:600,color:"rgba(255,255,255,.75)"},
  cActs:      {display:"flex",gap:7,alignItems:"center"},
  levelBar:   {display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"},
  levelCard:  {flex:"1 1 100px",...glass,borderRadius:16,padding:"12px 14px",display:"flex",alignItems:"center",gap:8,transition:"all .2s",cursor:"pointer"},
  invSec:     {...glass,borderRadius:20,marginBottom:12,overflow:"hidden"},
  invHdr:     {display:"flex",alignItems:"center",gap:8,padding:"12px 18px",background:"rgba(139,92,246,.12)",borderBottom:"1px solid rgba(255,255,255,.06)"},
  invTHdr:    {display:"flex",padding:"9px 18px",background:"rgba(255,255,255,.02)",fontSize:10,fontWeight:700,color:"rgba(255,255,255,.28)",textTransform:"uppercase",letterSpacing:.6,borderBottom:"1px solid rgba(255,255,255,.05)"},
  invRow:     {display:"flex",alignItems:"center",padding:"10px 18px",borderBottom:"1px solid rgba(255,255,255,.04)"},
  qBtn:       {width:26,height:26,borderRadius:8,...glass,cursor:"pointer",fontSize:15,fontWeight:700,color:"rgba(255,255,255,.65)",display:"flex",alignItems:"center",justifyContent:"center"},
  lvlPill:    {fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:10,display:"inline-block",whiteSpace:"nowrap"},
  recCard:    {...glass,borderRadius:16,padding:"15px 18px",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"},
  recL:       {display:"flex",alignItems:"center",gap:12,flex:"1 1 180px"},
  recIcon:    {fontSize:22,background:"rgba(139,92,246,.18)",border:"1px solid rgba(139,92,246,.25)",borderRadius:12,width:44,height:44,display:"flex",alignItems:"center",justifyContent:"center"},
  recDate:    {fontWeight:700,fontSize:14,color:"#fff"},
  recSub:     {fontSize:11,color:"rgba(255,255,255,.28)",marginTop:2},
  recStats:   {display:"flex",gap:18,flex:"1 1 160px",justifyContent:"center"},
  rStat:      {display:"flex",flexDirection:"column",alignItems:"center",gap:1},
  rNum:       {fontSize:20,fontWeight:800,color:"#fff"},
  rLbl:       {fontSize:9,color:"rgba(255,255,255,.28)",textTransform:"uppercase",letterSpacing:.4},
  modalBox:   {background:"rgba(15,15,22,.96)",border:"1px solid rgba(255,255,255,.1)",backdropFilter:"blur(40px)",WebkitBackdropFilter:"blur(40px)",borderRadius:24,width:"100%",boxShadow:"0 30px 80px rgba(0,0,0,.8)",overflow:"hidden"},
  mHead:      {display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 22px",background:"rgba(255,255,255,.03)",borderBottom:"1px solid rgba(255,255,255,.07)"},
  mTitle:     {fontWeight:700,fontSize:16,color:"#fff"},
  mClose:     {background:"rgba(255,255,255,.08)",border:"none",fontSize:13,cursor:"pointer",color:"rgba(255,255,255,.55)",width:26,height:26,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"},
  inp:        {width:"100%",padding:"10px 13px",background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.1)",borderRadius:12,fontSize:13,color:"#fff",boxSizing:"border-box",fontFamily:ff,outline:"none"},
  tNote:      {background:"rgba(139,92,246,.1)",border:"1px solid rgba(139,92,246,.22)",padding:"9px 13px",borderRadius:12,fontSize:12,color:"#A78BFA",marginTop:4},
};

/* ══════════════════════════════════════════════════════
   ROOT — handles auth gate so App remounts on login
══════════════════════════════════════════════════════ */
export default function Root() {
  const [currentUser, setCurrentUser] = useState(null);
  if(!currentUser) return <LoginScreen onLogin={setCurrentUser}/>;
  return <App currentUser={currentUser} onLogout={()=>setCurrentUser(null)}/>;
}

/* ══════════════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════════════ */
function App({ currentUser, onLogout }) {
  /* ── State ── */
  const [tab,        setTab]        = useState("despacho");
  const [dispatches, setDispatches] = useState([]);
  const [inventory,  setInventory]  = useState(INITIAL_INVENTORY);
  const [records,    setRecords]    = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [nextId,     setNextId]     = useState(1);
  const [nextInvId,  setNextInvId]  = useState(INITIAL_INVENTORY.length+1);
  const [loaded,     setLoaded]     = useState(false);
  const [now,        setNow]        = useState(new Date());
  const [editingId,  setEditingId]  = useState(null); // inline edit item id

  /* Modals */
  const [showND,    setShowND]    = useState(false);
  const [showAI,    setShowAI]    = useState(false);
  const [showDel,   setShowDel]   = useState(null);
  const [showClose, setShowClose] = useState(false);
  const [invAlert,  setInvAlert]  = useState([]);
  const [slipView,  setSlipView]  = useState(null); // slip being previewed

  /* Filters */
  const [fEmp,      setFEmp]      = useState("Todos");
  const [fStat,     setFStat]     = useState("Todos");
  const [fRecDate,  setFRecDate]  = useState("");
  const [fLvl,      setFLvl]      = useState("Todos");

  /* New dispatch form */
  const [dEmp,   setDEmp]   = useState(EMPLOYEES[0]);
  const [dItems, setDItems] = useState([]);
  const [dNotes, setDNotes] = useState("");

  /* New inventory form */
  const [iName,   setIName]   = useState("");
  const [iCat,    setICat]    = useState(DEFAULT_CATEGORIES[0]);
  const [iUnit,   setIUnit]   = useState("");
  const [iQty,    setIQty]    = useState(1);
  const [iNewCat, setINewCat] = useState("");

  const canSave = useRef(false);
  const [dbStatus, setDbStatus] = useState("connecting"); // connecting | online | offline

  /* ── Supabase Edge Function API ── */
  const API = "/api/db";
  const call = async (payload) => {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  };

  /* Clock */
  useEffect(()=>{ const t=setInterval(()=>setNow(new Date()),30000); return()=>clearInterval(t); },[]);

  /* ── Load from Supabase on mount ── */
  useEffect(()=>{
    async function load(){
      try {
        const data = await call({ action: "load" });
        if (data.error) throw new Error(data.error);

        if(data.inventory?.length){
          const m = data.inventory.map(r=>({id:r.id,category:r.category,name:r.name,unit:r.unit==="tramos"?"tubos":r.unit,qty:r.qty}));
          setInventory(m);
          setNextInvId(Math.max(...m.map(i=>i.id))+1);
        }
        if(data.dispatches?.length){
          const m = data.dispatches.map(r=>({id:r.id,employee:r.employee,items:r.items,notes:r.notes,exitTime:r.exit_time,deliveryTime:r.delivery_time,status:r.status}));
          setDispatches(m);
          setNextId(Math.max(...m.map(d=>d.id))+1);
        }
        if(data.records?.length){
          const m = data.records.map(r=>({id:r.id,date:r.date,rawDate:r.raw_date,closedAt:r.closed_at,dispatches:r.dispatches,totalDispatches:r.total_dispatches,delivered:r.delivered,pending:r.pending}));
          setRecords(m);
          if(!data.dispatches?.length){
            const ids = m.flatMap(r=>(r.dispatches||[]).map(d=>d.id)).filter(Boolean);
            if(ids.length) setNextId(Math.max(...ids)+1);
          }
        }
        if(data.categories?.length) setCategories(data.categories.map(r=>r.name));
        setDbStatus("online");
      } catch(e) {
        console.warn("DB load failed:", e.message);
        setDbStatus("offline");
      }
      canSave.current = true;
      setLoaded(true);
    }
    const fallback = setTimeout(()=>{ canSave.current=true; setLoaded(true); setDbStatus("offline"); }, 8000);
    load().finally(()=>clearTimeout(fallback));
  },[]); // eslint-disable-line
  /* ── isMaterial ── */
  const isMat = item => !NON_MATERIAL.includes(item.category);

  /* ── Dispatch helpers ── */
  const updDItem = (id,field,val) => setDItems(p=>p.map(it=>it._key===id?{...it,[field]:val}:it));
  const remDItem = id => setDItems(p=>p.filter(it=>it._key!==id));
  const toggleSelect = (invItem) => {
    setDItems(p => {
      const exists = p.find(it=>it.linkedInvId===invItem.id);
      if(exists) return p.filter(it=>it.linkedInvId!==invItem.id);
      return [...p, {_key:`k${Date.now()}${invItem.id}`, name:invItem.name, qty:1,
        unit:invItem.unit, isHerramienta:false, linkedInvId:invItem.id}];
    });
  };
  const addTool = () => setDItems(p=>[...p,{_key:`t${Date.now()}`,name:"",qty:1,unit:"",isHerramienta:true,linkedInvId:null}]);

  const submitDispatch = async () => {
    if(!dEmp) return;
    const valid = dItems.filter(i=>i.name.trim());
    if(valid.length===0) return;
    let updInv = [...inventory];
    const deducted = [];
    const linked = valid.map(item=>{
      if(item.isHerramienta) return {...item,linkedInventory:null};
      const match = item.linkedInvId ? updInv.find(x=>x.id===item.linkedInvId) : fuzzyMatch(item.name, updInv.filter(isMat));
      if(match){
        const newQty = Math.max(0, match.qty-Number(item.qty));
        updInv = updInv.map(x=>x.id===match.id?{...x,qty:newQty}:x);
        deducted.push({invItem:{...match,qty:newQty}, dispatchQty:item.qty});
        return {...item,linkedInventory:match.id};
      }
      return {...item,linkedInventory:null};
    });
    const entry = {id:nextId,employee:dEmp,items:linked,notes:dNotes,exitTime:new Date().toISOString(),deliveryTime:null,status:"Pendiente"};
    // Write to Supabase
    await call({action:"insert", table:"dispatches", data:{id:entry.id,employee:entry.employee,items:entry.items,notes:entry.notes,exit_time:entry.exitTime,delivery_time:null,status:entry.status}});
    for(const inv of updInv){
      const orig = inventory.find(x=>x.id===inv.id);
      if(orig && orig.qty!==inv.qty) await call({action:"update", table:"inventory", id:inv.id, data:{qty:inv.qty}});
    }
    setInventory(updInv);
    setDispatches(p=>[entry,...p]);
    setNextId(n=>n+1);
    const low = deducted.filter(d=>stockLevel(d.invItem.qty).level==="LOW");
    if(low.length) setInvAlert(low);
    setDItems([]); setDNotes(""); setDEmp(EMPLOYEES[0]); setShowND(false);
  };

  const confirmDelivery = async id => {
    const now = new Date().toISOString();
    await call({action:"update", table:"dispatches", id, data:{delivery_time:now, status:"Entregado"}});
    setDispatches(p=>p.map(d=>d.id===id?{...d,deliveryTime:now,status:"Entregado"}:d));
    setShowDel(null);
  };

  const deleteDispatch = async id => {
    await call({action:"delete", table:"dispatches", id});
    setDispatches(p=>p.filter(d=>d.id!==id));
  };

  const deleteRecord = async id => {
    await call({action:"delete", table:"records", id});
    setRecords(p=>p.filter(x=>x.id!==id));
  };

  const closeShift = async () => {
    const slip={id:`slip-${Date.now()}`,date:fmtDate(new Date()),rawDate:todayKey(),
      closedAt:new Date().toISOString(),dispatches:[...dispatches],
      totalDispatches:dispatches.length,
      delivered:dispatches.filter(d=>d.status==="Entregado").length,
      pending:dispatches.filter(d=>d.status==="Pendiente").length};
    await call({action:"insert", table:"records", data:{id:slip.id,date:slip.date,raw_date:slip.rawDate,closed_at:slip.closedAt,dispatches:slip.dispatches,total_dispatches:slip.totalDispatches,delivered:slip.delivered,pending:slip.pending}});
    for(const d of dispatches) await call({action:"delete", table:"dispatches", id:d.id});
    setRecords(p=>[slip,...p]);
    openSlip(slip, setSlipView);
    setDispatches([]);
    setShowClose(false);
  };

  const addInvItem = async () => {
    if(!iName.trim()) return;
    const item = {id:nextInvId,category:iCat,name:iName,unit:iUnit,qty:Number(iQty)};
    await call({action:"insert", table:"inventory", data:item});
    setInventory(p=>[...p,item]);
    setNextInvId(n=>n+1); setIName(""); setIQty(1); setIUnit(""); setShowAI(false);
  };

  const delInvItem = async id => {
    await call({action:"delete", table:"inventory", id});
    setInventory(p=>p.filter(i=>i.id!==id));
  };

  const updQty = async (id,d) => {
    const item = inventory.find(i=>i.id===id);
    if(!item) return;
    const q = Math.max(0, item.qty+d);
    await call({action:"update", table:"inventory", id, data:{qty:q}});
    setInventory(p=>p.map(i=>i.id===id?{...i,qty:q}:i));
  };

  const updInvField = async (id,field,val) => {
    await call({action:"update", table:"inventory", id, data:{[field]:val}});
    setInventory(p=>p.map(i=>i.id===id?{...i,[field]:val}:i));
  };

  const addCategory = async name => {
    const t=name.trim(); if(!t||categories.includes(t)) return;
    await call({action:"insert", table:"categories", data:{name:t}});
    setCategories(p=>[...p,t]);
  };

  const delCategory = async cat => {
    if(inventory.some(i=>i.category===cat)) return;
    await call({action:"delete_text", table:"categories", id:cat});
    setCategories(p=>p.filter(c=>c!==cat));
  };

  /* ── Derived ── */
  const filteredD    = dispatches.filter(d=>(fEmp==="Todos"||d.employee===fEmp)&&(fStat==="Todos"||d.status===fStat));
  const filteredR    = records.filter(r=>!fRecDate||r.rawDate===fRecDate);
  const pendingCount = dispatches.filter(d=>d.status==="Pendiente").length;
  const lowCount     = inventory.filter(i=>isMat(i)&&stockLevel(i.qty).level==="LOW").length;

  const grouped = {};
  categories.forEach(cat=>{
    let items = inventory.filter(i=>i.category===cat);
    if(fLvl!=="Todos") items=items.filter(i=>stockLevel(i.qty).level===fLvl);
    if(items.length) grouped[cat]=items;
  });
  const orphans = inventory.filter(i=>!categories.includes(i.category));
  if(orphans.length) grouped["Sin Categoría"]=orphans;

  if(!loaded) return null; // show nothing until data loads (header already visible)

  /* ══════════ RENDER ══════════ */
  return (
    <div style={S.root}>
      <style>{`
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.12);border-radius:4px}
        select option{background:#0d0d14;color:#fff}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes blobA{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-50px) scale(1.1)}}
        @keyframes blobB{0%,100%{transform:translate(0,0)}50%{transform:translate(-30px,40px) scale(1.06)}}
      `}</style>
      {/* Ambient blobs */}
      <div style={{position:"fixed",width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,92,246,.18) 0%,transparent 70%)",top:-200,left:-150,animation:"blobA 12s ease-in-out infinite",pointerEvents:"none",zIndex:0}}/>
      <div style={{position:"fixed",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(59,130,246,.14) 0%,transparent 70%)",bottom:-150,right:-100,animation:"blobB 15s ease-in-out infinite",pointerEvents:"none",zIndex:0}}/>
      <div style={{position:"relative",zIndex:1}}>

      {/* ── Header ── */}
      <header style={S.header}>
        <div style={S.hL}>
          <div style={S.bolt}>⚡</div>
          <div>
            <div style={S.hTitle}>DESPACHO DE MATERIALES</div>
            <div style={S.hSub}>Control de Materiales — Contratistas Eléctricos</div>
          </div>
        </div>
        <div style={S.hR}>
          {lowCount>0&&<div style={S.alertBadge} onClick={()=>setTab("inventario")}>🔴 {lowCount} LOW</div>}
          {pendingCount>0&&<div style={S.badge}>{pendingCount} pendiente{pendingCount!==1?"s":""}</div>}
          <div style={S.clock}>{fmtTime(now)}</div>
          <div style={{color:"rgba(255,255,255,.35)",fontSize:11,fontWeight:600}}>👤 {currentUser}</div>
          <div style={{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:8,
            background: dbStatus==="online"?"rgba(16,185,129,.2)":dbStatus==="offline"?"rgba(239,68,68,.2)":"rgba(255,255,255,.1)",
            color: dbStatus==="online"?"#34D399":dbStatus==="offline"?"#FCA5A5":"#94A3B8"}}>
            {dbStatus==="online"?"● DB":dbStatus==="offline"?"✕ DB offline":"◌ DB..."}
          </div>
          {dispatches.length>0&&<button style={S.btnClose} onClick={()=>setShowClose(true)}>🔒 Cerrar Turno</button>}
          <button style={{padding:"6px 12px",background:"rgba(255,255,255,.06)",color:"rgba(255,255,255,.4)",
            border:"1px solid rgba(255,255,255,.09)",borderRadius:9,fontSize:11,cursor:"pointer",fontFamily:ff}}
            onClick={onLogout}>Salir</button>
        </div>
      </header>

      {/* ── Tabs ── */}
      <nav style={S.nav}>
        {[["despacho","📦 Despachos"],["inventario","🗄️ Inventario"],["registros","📋 Registros"]].map(([k,l])=>(
          <button key={k} style={tab===k?S.tabA:S.tab} onClick={()=>setTab(k)}>
            {l}
            {k==="registros"&&records.length>0&&<span style={S.tBadge}>{records.length}</span>}
            {k==="inventario"&&lowCount>0&&<span style={{...S.tBadge,background:"#EF4444"}}>{lowCount} LOW</span>}
          </button>
        ))}
      </nav>

      <main style={S.main}>
        {!loaded && (
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
            padding:"80px 20px",gap:16}}>
            <div style={{width:40,height:40,borderRadius:"50%",border:"3px solid rgba(139,92,246,.2)",
              borderTop:"3px solid #8B5CF6",animation:"spin 1s linear infinite"}}/>
            <div style={{color:"rgba(255,255,255,.3)",fontSize:14}}>Cargando datos...</div>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        )}

        {/* ══ DESPACHOS ══ */}
        {loaded && tab==="despacho"&&(
          <div>
            <div style={S.bar}>
              <div style={S.filters}>
                <select style={S.sel} value={fEmp} onChange={e=>setFEmp(e.target.value)}>
                  <option>Todos</option>{EMPLOYEES.map(e=><option key={e}>{e}</option>)}
                </select>
                <select style={S.sel} value={fStat} onChange={e=>setFStat(e.target.value)}>
                  <option>Todos</option><option>Pendiente</option><option>Entregado</option>
                </select>
              </div>
              <button style={S.btnP} onClick={()=>setShowND(true)}>+ Nuevo Despacho</button>
            </div>
            {filteredD.length===0
              ?<div style={S.empty}>No hay despachos registrados hoy</div>
              :<div style={S.grid}>
                {filteredD.map(d=>{
                  const ok=d.status==="Entregado";
                  const sc=ok?{bg:"#D1FAE5",tx:"#065F46",dot:"#10B981"}:{bg:"#FFF3CD",tx:"#856404",dot:"#FFC107"};
                  return(
                    <div key={d.id} style={S.card}>
                      <div style={S.cTop}>
                        <div style={{display:"flex",alignItems:"center",gap:10}}>
                          <div style={S.avatar}>{d.employee.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
                          <div>
                            <div style={S.cName}>{d.employee}</div>
                            <div style={S.cId}>Despacho #{d.id}</div>
                          </div>
                        </div>
                        <div style={{...S.pill,background:sc.bg,color:sc.tx}}>
                          <span style={{...S.dot,background:sc.dot}}/>{d.status}
                        </div>
                      </div>
                      <div style={S.iBox}>
                        {d.items.map((it,i)=>(
                          <div key={i} style={S.iRow}>
                            <span style={{color:"rgba(255,255,255,.8)"}}>{it.isHerramienta?"🔧":it.linkedInventory?"🔗":"📦"} {it.name}</span>
                            <span style={{fontWeight:700,color:"rgba(255,255,255,.5)"}}>{it.qty} {it.unit}</span>
                          </div>
                        ))}
                      </div>
                      {d.notes&&<div style={S.notes}>📝 {d.notes}</div>}
                      <div style={S.times}>
                        <div style={S.tBlock}><span style={S.tLbl}>🚪 Salida</span><span style={S.tVal}>{fmtTime(d.exitTime)}</span></div>
                        {d.deliveryTime&&<div style={S.tBlock}><span style={S.tLbl}>✅ Entrega</span><span style={S.tVal}>{fmtTime(d.deliveryTime)}</span></div>}
                      </div>
                      <div style={S.cActs}>
                        {d.status==="Pendiente"&&<button style={S.btnOk} onClick={()=>setShowDel(d.id)}>✓ Confirmar Entrega</button>}
                        <button style={S.btnX} onClick={()=>deleteDispatch(d.id)}>🗑</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            }
          </div>
        )}

        {/* ══ INVENTARIO ══ */}
        {loaded && tab==="inventario"&&(
          <div>
            {/* Level summary */}
            <div style={S.levelBar}>
              {["LOW","MEDIUM","FULL"].map(lvl=>{
                const cfg=stockLevel(lvl==="LOW"?0:lvl==="MEDIUM"?10:20);
                const count=inventory.filter(i=>isMat(i)&&stockLevel(i.qty).level===lvl).length;
                return(
                  <div key={lvl} style={{...S.levelCard,borderColor:fLvl===lvl?cfg.color:"rgba(255,255,255,.08)",
                    background:fLvl===lvl?cfg.bg:"rgba(255,255,255,.04)",cursor:"pointer"}}
                    onClick={()=>setFLvl(fLvl===lvl?"Todos":lvl)}>
                    <span style={{fontSize:22}}>{LVL[lvl]}</span>
                    <div>
                      <div style={{fontSize:22,fontWeight:800,color:cfg.color}}>{count}</div>
                      <div style={{fontSize:11,color:"rgba(255,255,255,.4)",fontWeight:700}}>{lvl}</div>
                    </div>
                    <div style={{fontSize:11,color:"rgba(255,255,255,.25)"}}>{lvl==="LOW"?"≤ 5":lvl==="MEDIUM"?"6–15":"16+"}</div>
                  </div>
                );
              })}
              <div style={{...S.levelCard,flex:1,background:"rgba(255,255,255,.04)",cursor:"pointer",
                borderColor:fLvl==="Todos"?"rgba(139,92,246,.6)":"rgba(255,255,255,.08)"}}
                onClick={()=>setFLvl("Todos")}>
                <span style={{fontSize:22}}>📦</span>
                <div>
                  <div style={{fontSize:22,fontWeight:800,color:"#fff"}}>{inventory.filter(isMat).length}</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,.4)",fontWeight:700}}>TODOS</div>
                </div>
                <div style={{fontSize:11,color:"rgba(255,255,255,.25)"}}>materiales</div>
              </div>
            </div>

            <div style={S.bar}>
              <span style={{fontSize:13,color:"rgba(255,255,255,.4)",fontWeight:600}}>
                {inventory.length} artículos · {fLvl!=="Todos"?`Filtro: ${fLvl}`:"Todos los niveles"}
              </span>
              <button style={S.btnP} onClick={()=>setShowAI(true)}>+ Añadir Material</button>
            </div>

            {Object.keys(grouped).length===0
              ?<div style={S.empty}>No hay materiales{fLvl!=="Todos"?` con nivel ${fLvl}`:""}</div>
              :Object.entries(grouped).map(([cat,items])=>(
                <div key={cat} style={S.invSec}>
                  <div style={S.invHdr}>
                    <span style={{fontSize:20}}>{catIcon(cat)}</span>
                    <span style={{fontWeight:800,fontSize:15,flex:1,letterSpacing:.5}}>{cat}</span>
                    <span style={{fontSize:12,background:"rgba(255,255,255,.2)",padding:"2px 10px",borderRadius:12}}>
                      {items.length} ítem{items.length!==1?"s":""}
                    </span>
                  </div>

                  <div style={S.invTHdr}>
                    <span style={{flex:3}}>Nombre <span style={{fontWeight:400,opacity:.6}}>(clic para editar)</span></span>
                    <span style={{flex:1,textAlign:"center"}}>Unidad</span>
                    <span style={{flex:1,textAlign:"center"}}>Cantidad</span>
                    <span style={{flex:2,textAlign:"center"}}>Nivel</span>
                    <span style={{flex:1,textAlign:"center"}}>Acción</span>
                  </div>

                  {items.map(it=>{
                    const sl=stockLevel(it.qty);
                    const mat=isMat(it);
                    const editing=editingId===it.id;
                    return(
                      <div key={it.id} style={{...S.invRow,background:sl.level==="LOW"&&mat?"rgba(239,68,68,.08)":"transparent",flexWrap:"wrap",gap:4}}>

                        {/* Name — click to edit */}
                        <div style={{flex:3,minWidth:130}}>
                          {editing?(
                            <input autoFocus
                              style={{...S.inp,padding:"5px 8px",fontSize:13,fontWeight:600}}
                              value={it.name}
                              onChange={e=>updInvField(it.id,"name",e.target.value)}
                              onBlur={()=>setEditingId(null)}
                              onKeyDown={e=>e.key==="Enter"&&setEditingId(null)}
                            />
                          ):(
                            <div style={{display:"flex",alignItems:"center",gap:5,cursor:"text"}}
                              onClick={()=>setEditingId(it.id)} title="Clic para editar">
                              <span style={{fontWeight:600,color:"#fff",fontSize:13}}>{it.name}</span>
                              <span style={{fontSize:10,color:"rgba(255,255,255,.2)",flexShrink:0}}>✏️</span>
                            </div>
                          )}
                          {/* Category — inline dropdown */}
                          <select
                            value={it.category}
                            onChange={e=>updInvField(it.id,"category",e.target.value)}
                            style={{fontSize:11,color:"rgba(255,255,255,.35)",background:"none",border:"none",
                              cursor:"pointer",padding:"2px 0",fontFamily:ff,marginTop:1,maxWidth:"100%"}}>
                            {categories.map(c=><option key={c}>{c}</option>)}
                          </select>
                        </div>

                        {/* Unit — always editable */}
                        <div style={{flex:1,minWidth:64}}>
                          <input
                            style={{...S.inp,padding:"5px 6px",fontSize:12,textAlign:"center",color:"rgba(255,255,255,.6)"}}
                            value={it.unit}
                            onChange={e=>updInvField(it.id,"unit",e.target.value)}
                            title="Editar unidad"
                          />
                        </div>

                        {/* Qty stepper */}
                        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5}}>
                          <button style={S.qBtn} onClick={()=>updQty(it.id,-1)}>−</button>
                          <span style={{fontWeight:800,fontSize:16,minWidth:30,textAlign:"center",
                            color:sl.level==="LOW"?"#EF4444":sl.level==="MEDIUM"?"#F59E0B":"#fff"}}>
                            {it.qty}
                          </span>
                          <button style={S.qBtn} onClick={()=>updQty(it.id,1)}>+</button>
                        </div>

                        {/* Level bar */}
                        {mat?(
                          <div style={{flex:2,display:"flex",alignItems:"center",gap:8,padding:"0 6px",minWidth:110}}>
                            <div style={{flex:1,height:8,borderRadius:4,background:"rgba(255,255,255,.1)",overflow:"hidden"}}>
                              <div style={{width:`${sl.pct}%`,height:"100%",background:sl.bar,borderRadius:4,transition:"width .4s"}}/>
                            </div>
                            <span style={{...S.lvlPill,background:sl.bg,color:sl.color}}>{LVL[sl.level]} {sl.level}</span>
                          </div>
                        ):(
                          <div style={{flex:2,display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <span style={{fontSize:12,color:"rgba(255,255,255,.2)"}}>—</span>
                          </div>
                        )}

                        <div style={{flex:1,display:"flex",justifyContent:"center"}}>
                          <button style={S.btnX} onClick={()=>delInvItem(it.id)}>🗑</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))
            }
          </div>
        )}

        {/* ══ REGISTROS ══ */}
        {loaded && tab==="registros"&&(
          <div>
            <div style={S.bar}>
              <div style={S.filters}>
                <input type="date" style={S.sel} value={fRecDate} onChange={e=>setFRecDate(e.target.value)}/>
                {fRecDate&&<button style={{...S.sel,cursor:"pointer",color:"#EF4444",fontFamily:ff}} onClick={()=>setFRecDate("")}>✕ Limpiar</button>}
              </div>
              <span style={{fontSize:13,color:"rgba(255,255,255,.4)",fontWeight:600}}>{filteredR.length} registro{filteredR.length!==1?"s":""}</span>
            </div>
            {filteredR.length===0
              ?<div style={S.empty}>No hay registros guardados{fRecDate?" para esta fecha":""}</div>
              :<div style={{display:"flex",flexDirection:"column",gap:12}}>
                {filteredR.map(r=>(
                  <div key={r.id} style={S.recCard}>
                    <div style={S.recL}>
                      <div style={S.recIcon}>📋</div>
                      <div>
                        <div style={S.recDate}>{r.date}</div>
                        <div style={S.recSub}>Cerrado: {fmt(r.closedAt)}</div>
                      </div>
                    </div>
                    <div style={S.recStats}>
                      <div style={S.rStat}><span style={S.rNum}>{r.totalDispatches}</span><span style={S.rLbl}>Total</span></div>
                      <div style={S.rStat}><span style={{...S.rNum,color:"#10B981"}}>{r.delivered}</span><span style={S.rLbl}>Entregados</span></div>
                      <div style={S.rStat}><span style={{...S.rNum,color:r.pending>0?"#F59E0B":"#94A3B8"}}>{r.pending}</span><span style={S.rLbl}>Pendientes</span></div>
                    </div>
                    <div style={{display:"flex",gap:8,flex:"0 0 auto"}}>
                      <button style={S.btnP} onClick={()=>openSlip(r, setSlipView)}>🖨 Ver Slip</button>
                      <button style={S.btnX} onClick={()=>deleteRecord(r.id)}>🗑</button>
                    </div>
                  </div>
                ))}
              </div>
            }
          </div>
        )}
      </main>

      {/* ══ MODAL: Nuevo Despacho ══ */}
      {showND&&(
        <Overlay>
          <div style={{...S.modalBox,maxWidth:680,display:"flex",flexDirection:"column",maxHeight:"92vh"}}>
            <div style={S.mHead}>
              <span style={S.mTitle}>📦 Nuevo Despacho</span>
              <button style={S.mClose} onClick={()=>{setShowND(false);setDItems([]);setDNotes("");}}>✕</button>
            </div>

            <div style={{overflowY:"auto",padding:"20px 24px",display:"flex",flexDirection:"column",gap:14}}>
              {/* Employee */}
              <div>
                <Lbl>Empleado</Lbl>
                <select style={S.inp} value={dEmp} onChange={e=>setDEmp(e.target.value)}>
                  {EMPLOYEES.map(e=><option key={e}>{e}</option>)}
                </select>
              </div>

              {/* ── Material quick-pick ── */}
              <div>
                <Lbl>Seleccionar Materiales</Lbl>
                <div style={{fontSize:12,color:"rgba(255,255,255,.3)",marginBottom:8}}>
                  Toca un material para seleccionarlo. Ajusta la cantidad abajo.
                </div>
                {inventory.filter(isMat).length===0
                  ?<div style={{fontSize:13,color:"rgba(255,255,255,.3)"}}>No hay materiales en inventario.</div>
                  :categories.filter(c=>c!=="Otro").map(cat=>{
                    const its=inventory.filter(i=>i.category===cat&&isMat(i));
                    if(!its.length) return null;
                    return(
                      <div key={cat} style={{marginBottom:10}}>
                        <div style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,.35)",textTransform:"uppercase",
                          letterSpacing:.6,marginBottom:6}}>{catIcon(cat)} {cat}</div>
                        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                          {its.map(it=>{
                            const sl=stockLevel(it.qty);
                            const sel=dItems.find(d=>d.linkedInvId===it.id);
                            return(
                              <button key={it.id}
                                disabled={it.qty===0}
                                style={{padding:"8px 12px",borderRadius:9,cursor:it.qty===0?"not-allowed":"pointer",
                                  border:`2px solid ${sel?sl.color:"rgba(255,255,255,.15)"}`,
                                  background:sel?`${sl.color}22`:"rgba(255,255,255,.07)",
                                  display:"flex",alignItems:"center",gap:8,
                                  opacity:it.qty===0?.35:1,fontFamily:ff,
                                  boxShadow:sel?`0 0 0 3px ${sl.color}33`:"none",
                                  transition:"all .15s"}}
                                onClick={()=>toggleSelect(it)}>
                                <div style={{textAlign:"left"}}>
                                  <div style={{fontSize:13,fontWeight:700,color:"#fff",lineHeight:1.2}}>{it.name}</div>
                                  <div style={{fontSize:11,color:sl.color,fontWeight:700,marginTop:2}}>
                                    {LVL[sl.level]} {it.qty} {it.unit} disp.
                                  </div>
                                </div>
                                {sel&&<span style={{fontSize:16,color:sl.color}}>✓</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                }
              </div>

              {/* ── Qty editors for selected materials ── */}
              {dItems.filter(it=>!it.isHerramienta).length>0&&(
                <div>
                  <Lbl>Cantidades a despachar</Lbl>
                  <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:4}}>
                    {dItems.filter(it=>!it.isHerramienta).map(it=>{
                      const inv=it.linkedInvId?inventory.find(x=>x.id===it.linkedInvId):null;
                      const sl=inv?stockLevel(inv.qty):null;
                      return(
                        <div key={it._key} style={{display:"flex",gap:8,alignItems:"center",
                          background:"rgba(255,255,255,.06)",borderRadius:10,padding:"10px 12px",border:"1px solid rgba(255,255,255,.1)"}}>
                          <div style={{flex:1}}>
                            <div style={{fontWeight:700,fontSize:13,color:"#fff"}}>{it.name}</div>
                            {sl&&<div style={{fontSize:11,color:sl.color,marginTop:1}}>{LVL[sl.level]} {inv.qty} disp.</div>}
                          </div>
                          <button style={S.qBtn} onClick={()=>updDItem(it._key,"qty",Math.max(1,Number(it.qty)-1))}>−</button>
                          <input style={{...S.inp,width:58,textAlign:"center",padding:"5px 4px",fontWeight:700,fontSize:15}}
                            type="number" min="1" value={it.qty}
                            onChange={e=>updDItem(it._key,"qty",e.target.value)}/>
                          <button style={S.qBtn} onClick={()=>updDItem(it._key,"qty",Number(it.qty)+1)}>+</button>
                          <span style={{fontSize:12,color:"rgba(255,255,255,.45)",minWidth:40}}>{it.unit}</span>
                          <button style={S.btnX} onClick={()=>remDItem(it._key)}>✕</button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ── Herramientas ── */}
              <div style={{borderTop:"1px dashed rgba(255,255,255,.1)",paddingTop:12}}>
                <div style={{fontSize:12,fontWeight:700,color:"rgba(255,255,255,.5)",marginBottom:8}}>
                  🔧 Herramientas <span style={{fontWeight:400,color:"rgba(255,255,255,.3)"}}>(no descuenta inventario)</span>
                </div>
                {dItems.filter(it=>it.isHerramienta).map(it=>(
                  <div key={it._key} style={{display:"flex",gap:6,alignItems:"center",marginBottom:6}}>
                    <span style={{fontSize:18}}>🔧</span>
                    <input style={{...S.inp,flex:3}} placeholder="Nombre herramienta"
                      value={it.name} onChange={e=>updDItem(it._key,"name",e.target.value)}/>
                    <input style={{...S.inp,flex:1,minWidth:52}} type="number" min="1"
                      value={it.qty} onChange={e=>updDItem(it._key,"qty",e.target.value)}/>
                    <input style={{...S.inp,flex:1,minWidth:70}} placeholder="Código"
                      value={it.unit} onChange={e=>updDItem(it._key,"unit",e.target.value)}/>
                    <button style={S.btnX} onClick={()=>remDItem(it._key)}>✕</button>
                  </div>
                ))}
                <button style={S.btnOut} onClick={addTool}>+ Añadir herramienta</button>
              </div>

              {/* Notes */}
              <div>
                <Lbl>Notas (opcional)</Lbl>
                <textarea style={{...S.inp,height:60,resize:"vertical"}}
                  placeholder="Proyecto, observaciones..."
                  value={dNotes} onChange={e=>setDNotes(e.target.value)}/>
              </div>
              <div style={S.tNote}>⏱ Hora de salida: <strong>{fmtTime(new Date())}</strong></div>
            </div>

            <div style={{display:"flex",justifyContent:"flex-end",gap:10,padding:"14px 24px",
              borderTop:"1px solid rgba(255,255,255,.08)",background:"rgba(255,255,255,.03)",flexShrink:0}}>
              <button style={S.btnCan} onClick={()=>{setShowND(false);setDItems([]);setDNotes("");}}>Cancelar</button>
              <button style={{...S.btnP,opacity:dItems.filter(i=>i.name.trim()).length===0?.5:1}}
                onClick={submitDispatch}>Registrar Despacho</button>
            </div>
          </div>
        </Overlay>
      )}

      {/* ══ MODAL: Low-stock alert ══ */}
      {invAlert.length>0&&(
        <Overlay>
          <div style={{...S.modalBox,maxWidth:420}}>
            <div style={{background:"#FEF2F2",borderBottom:"2px solid #FCA5A5",padding:"18px 24px",display:"flex",gap:12,alignItems:"center"}}>
              <span style={{fontSize:28}}>🔴</span>
              <div>
                <div style={{fontWeight:800,fontSize:16,color:"#991B1B"}}>¡Alerta de Inventario!</div>
                <div style={{fontSize:12,color:"#B91C1C",marginTop:2}}>Materiales en nivel LOW</div>
              </div>
            </div>
            <div style={{padding:"20px 24px",display:"flex",flexDirection:"column",gap:10}}>
              {invAlert.map((a,i)=>{
                const sl=stockLevel(a.invItem.qty);
                return(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                    background:"#FEF2F2",borderRadius:8,padding:"10px 14px",border:"1px solid #FCA5A5"}}>
                    <div>
                      <div style={{fontWeight:700,fontSize:14,color:"#1E293B"}}>{a.invItem.name}</div>
                      <div style={{fontSize:12,color:"#64748B",marginTop:2}}>Despachados: {a.dispatchQty} {a.invItem.unit}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:22,fontWeight:800,color:sl.color}}>{a.invItem.qty}</div>
                      <span style={{...S.lvlPill,background:sl.bg,color:sl.color}}>{LVL[sl.level]} {sl.level}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{padding:"0 24px 20px",display:"flex",justifyContent:"flex-end",gap:10}}>
              <button style={{...S.btnP,background:"#EF4444"}} onClick={()=>{setInvAlert([]);setTab("inventario");}}>Ver Inventario</button>
              <button style={S.btnCan} onClick={()=>setInvAlert([])}>Cerrar</button>
            </div>
          </div>
        </Overlay>
      )}

      {/* ══ MODAL: Confirmar Entrega ══ */}
      {showDel!==null&&(
        <Overlay><Modal title="✅ Confirmar Entrega" onClose={()=>setShowDel(null)} narrow>
          <p style={{color:"#475569",marginBottom:16}}>¿Confirmar la entrega del <strong>Despacho #{showDel}</strong>?</p>
          <div style={S.tNote}>📬 Hora de entrega: <strong>{fmtTime(new Date())}</strong></div>
          <MFoot>
            <button style={S.btnCan} onClick={()=>setShowDel(null)}>Cancelar</button>
            <button style={{...S.btnP,background:"#10B981"}} onClick={()=>confirmDelivery(showDel)}>Confirmar</button>
          </MFoot>
        </Modal></Overlay>
      )}

      {/* ══ MODAL: Cerrar Turno ══ */}
      {showClose&&(
        <Overlay><Modal title="🔒 Cerrar Turno" onClose={()=>setShowClose(false)} narrow>
          <p style={{color:"#475569",lineHeight:1.7,marginBottom:10}}>
            Se generará un <strong>Dispatch Slip</strong> con los <strong>{dispatches.length} despacho{dispatches.length!==1?"s":""}</strong> del día y se guardará en <strong>Registros</strong>.
          </p>
          <p style={{color:"#94A3B8",fontSize:12,marginBottom:12}}>Los despachos se limpiarán para el próximo turno.</p>
          <div style={S.tNote}>
            📅 {fmtDate(new Date())} &nbsp;|&nbsp; ✅ {dispatches.filter(d=>d.status==="Entregado").length} entregados &nbsp;|&nbsp; ⏳ {dispatches.filter(d=>d.status==="Pendiente").length} pendientes
          </div>
          <MFoot>
            <button style={S.btnCan} onClick={()=>setShowClose(false)}>Cancelar</button>
            <button style={S.btnP} onClick={closeShift}>🖨 Generar Slip & Cerrar</button>
          </MFoot>
        </Modal></Overlay>
      )}

      {/* ══ MODAL: Añadir Material ══ */}
      {showAI&&(
        <Overlay><Modal title="🗄️ Añadir Material" onClose={()=>setShowAI(false)}>
          <Lbl>Categoría</Lbl>
          <select style={S.inp} value={iCat} onChange={e=>setICat(e.target.value)}>
            {categories.map(c=><option key={c}>{c}</option>)}
          </select>

          {/* New category creator */}
          <div style={{display:"flex",gap:8,alignItems:"center",marginTop:4}}>
            <input style={{...S.inp,flex:1,padding:"7px 10px",fontSize:13}}
              placeholder="+ Nueva categoría..."
              value={iNewCat} onChange={e=>setINewCat(e.target.value)}
              onKeyDown={e=>{if(e.key==="Enter"&&iNewCat.trim()){addCategory(iNewCat);setICat(iNewCat.trim());setINewCat("");}}}/>
            <button style={{...S.btnOut,marginTop:0,padding:"7px 14px",whiteSpace:"nowrap"}}
              onClick={()=>{if(iNewCat.trim()){addCategory(iNewCat);setICat(iNewCat.trim());setINewCat("");}}}>
              + Crear
            </button>
          </div>

          {/* Custom category chips */}
          {categories.filter(c=>!DEFAULT_CATEGORIES.includes(c)).length>0&&(
            <div style={{display:"flex",flexWrap:"wrap",gap:5,marginTop:4}}>
              {categories.filter(c=>!DEFAULT_CATEGORIES.includes(c)).map(c=>{
                const hasItems=inventory.some(i=>i.category===c);
                return(
                  <span key={c} style={{display:"inline-flex",alignItems:"center",gap:3,background:"#EFF6FF",
                    color:"#1D4ED8",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:600}}>
                    {c}
                    {!hasItems&&(
                      <span style={{cursor:"pointer",color:"#94A3B8",fontSize:13,lineHeight:1}}
                        onClick={()=>delCategory(c)} title="Eliminar categoría">×</span>
                    )}
                  </span>
                );
              })}
            </div>
          )}

          <Lbl>Nombre / Descripción</Lbl>
          <input style={S.inp} placeholder='Ej: Tubería EMT 1/2"' value={iName} onChange={e=>setIName(e.target.value)}/>
          <div style={{display:"flex",gap:12}}>
            <div style={{flex:1}}><Lbl>Unidad</Lbl><input style={S.inp} placeholder="tubos / QTY / rollos" value={iUnit} onChange={e=>setIUnit(e.target.value)}/></div>
            <div style={{flex:1}}><Lbl>Cantidad inicial</Lbl><input style={S.inp} type="number" min="0" value={iQty} onChange={e=>setIQty(e.target.value)}/></div>
          </div>
          <MFoot>
            <button style={S.btnCan} onClick={()=>setShowAI(false)}>Cancelar</button>
            <button style={S.btnP} onClick={addInvItem}>Añadir</button>
          </MFoot>
        </Modal></Overlay>
      )}
      {/* ══ SLIP VIEWER ══ */}
      {slipView&&(
        <div style={{position:"fixed",inset:0,background:"rgba(15,39,68,.85)",zIndex:2000,
          display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",padding:16,gap:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
            width:"100%",maxWidth:900,flexShrink:0,flexWrap:"wrap",gap:10}}>
            <span style={{color:"#fff",fontWeight:700,fontSize:16,fontFamily:ff}}>
              📋 Dispatch Slip — {slipView.date}
            </span>
            <div style={{display:"flex",gap:10}}>
              <a
                href={"data:text/html;base64,"+btoa(unescape(encodeURIComponent(generateSlipHTML(slipView))))}
                download={`dispatch-slip-${slipView.rawDate}.html`}
                style={{padding:"9px 20px",background:"linear-gradient(135deg,#F59E0B,#EF4444)",color:"#fff",
                  borderRadius:12,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:ff,
                  textDecoration:"none",display:"flex",alignItems:"center",gap:6,
                  boxShadow:"0 4px 14px rgba(245,158,11,.35)"}}>
                ⬇️ Descargar Slip
              </a>
              <button style={{padding:"9px 18px",background:"rgba(239,68,68,.2)",color:"#FCA5A5",
                border:"1px solid rgba(239,68,68,.3)",borderRadius:12,fontSize:13,fontWeight:700,
                cursor:"pointer",fontFamily:ff}}
                onClick={()=>setSlipView(null)}>✕ Cerrar</button>
            </div>
          </div>
          <iframe
            style={{width:"100%",maxWidth:900,flex:1,borderRadius:12,border:"none",background:"#fff",minHeight:0}}
            srcDoc={generateSlipHTML(slipView)}
            title="Dispatch Slip"
          />
        </div>
      )}
      </div>
    </div>
  );
}
