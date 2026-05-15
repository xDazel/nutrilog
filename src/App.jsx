import { useState } from "react";

const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const COMIDAS = ["Desayuno", "Almuerzo", "Comida", "Merienda", "Cena"];
const ICONS = { Desayuno: "☀️", Almuerzo: "🍎", Comida: "🍽️", Merienda: "☕", Cena: "🌙" };
const HORA_DEFAULT = { Desayuno: "08:00", Almuerzo: "11:00", Comida: "14:00", Merienda: "17:00", Cena: "21:00" };
const MAX_VASOS = 12;

const MULTI_OPS = new Set([
  "helado_alm","helado_mer",
  "fruta_des","fruta_alm","fruta_mer",
  "ensalada_com","ensalada_cen",
  "p1","p2","p3","p1_cen","p2_cen","p3_cen",
  "postre_com","postre_cen","picoteo_com","picoteo_cen",
]);

// Fruta: los ítems que tienen selector de unidad personalizado
const FRUTA_IDS = new Set(["fruta_des","fruta_alm","fruta_mer"]);
const UNIDAD_FRUTA = ["g","rodajas","ud"];

const FRUTAS = ["🍊 Naranja","🍎 Manzana","🍌 Plátano","🍓 Fresas","🍇 Uvas","🍑 Melocotón","🍐 Pera","🍒 Cerezas","🥭 Mango","🍍 Piña","🍉 Sandía","🍈 Melón","🫐 Arándanos","🍋 Limón","🥝 Kiwi","🍅 Tomate","Natural","En su jugo","En almíbar"];
const HELADO_OPS  = ["Fresas","Plátano","Leche","Yogur","Chocolate","Queso","Otros"];
const ENSALADA_OPS = ["🥬 Lechuga","🌿 Canónigos","🍅 Tomate","🫒 Aceitunas negras","🧅 Cebolla","🥒 Pepino","🫑 Pimiento","🥕 Zanahoria","🌽 Maíz","Atún","Huevo"];
const P1_OPS  = ["Verdura cocida","Verdura plancha","Puré de verduras","Ensalada","Crema","Gazpacho","Sopa"];
const P2_OPS  = ["Pasta","Arroz","Arroz con tomate","Legumbres","Sopa","Pollo","Ternera","Huevo"];
const P3_OPS  = ["Pescado blanco","Pescado azul","Carne blanca","Carne roja","Verduras","Huevo","Marisco"];
const POSTRE_OPS = ["Yogur","Fruta","Flan","Tarta","Natillas","Helado"];

const OPCIONES = {
  Desayuno: [
    { id:"leche",        label:"Leche de vaca",           ops:["Entera","Semidesnatada","Desnatada"],                     unidad:"ml" },
    { id:"tostadas",     label:"Tostadas / Biscotes",      ops:["Normal","Integral","Sin sal"],                            unidad:"ud" },
    { id:"mermelada",    label:"Mermelada",                ops:["Normal","Sin azúcar"],                                    unidad:"g" },
    { id:"aceite",       label:"Aceite",                   ops:["Oliva virgen ext.","Oliva refinado","Girasol"],           unidad:"ml" },
    { id:"mantequilla",  label:"Mantequilla / Margarina",  ops:["Normal","Light"],                                         unidad:"g" },
    { id:"cereales",     label:"Cereales",                 ops:["Normal","Muesli","Con fibra"],                            unidad:"g" },
    { id:"zumo",         label:"Zumo",                     ops:["Natural","Comercial","Sin azúcar"],                       unidad:"ml" },
    { id:"galletas",     label:"Galletas",                 ops:["Normal","Integral","Con cereales"],                       unidad:"ud" },
    { id:"pan",          label:"Pan",                      ops:["Blanco","Integral","Fibra"],                              unidad:"g" },
    { id:"pansand",      label:"Pan sandwich",             ops:["Blanco","Integral","Multicereales"],                      unidad:"ud" },
    { id:"bebveg",       label:"Bebida vegetal",           ops:["Soja","Almendra","Avena"],                                unidad:"ml" },
    { id:"colacao",      label:"Cola Cao / Nesquik",       ops:["Normal","Light"],                                         unidad:"g" },
    { id:"azucar",       label:"Azúcar",                   ops:["Blanca","Moreno"],                                        unidad:"g" },
    { id:"miel",         label:"Miel",                     ops:["Romero","Azahar","Multifloral"],                          unidad:"g" },
    { id:"fruta_des",    label:"Fruta",                    ops:FRUTAS,                                                     unidad:"g" },
    { id:"yogur",        label:"Yogur",                    ops:["Normal","Desnatado","Con frutas"],                        unidad:"ud" },
    { id:"fsecos",       label:"Frutos secos",             ops:["Avellana","Almendras","Nueces"],                          unidad:"g" },
    { id:"fiambre",      label:"Fiambre",                  ops:["Bacon","Jamón serrano","Jamón pavo/pollo"],               unidad:"lonchas" },
    { id:"queso",        label:"Queso",                    ops:["Burgos","Untar","Semicurado"],                            unidad:"g" },
    { id:"bebna",        label:"Bebida no alcohólica",     ops:["Agua","Refresco","Infusión/café"],                        unidad:"ml" },
  ],
  Almuerzo: [
    { id:"fruta_alm",    label:"Fruta",                    ops:FRUTAS,                                                     unidad:"g" },
    { id:"yogur_alm",    label:"Yogur",                    ops:["Normal","Desnatado","Con frutas"],                        unidad:"ud" },
    { id:"helado_alm",   label:"Helado",                   ops:HELADO_OPS,                                                 unidad:"ml" },
    { id:"tortitas_alm", label:"Tortitas de legumbres",    ops:["Garbanzos","Lentejas","Guisantes","Mixtas"],              unidad:"ud" },
    { id:"fsecos_alm",   label:"Frutos secos",             ops:["Avellana","Almendras","Nueces"],                          unidad:"g" },
    { id:"galletas_alm", label:"Galletas",                 ops:["Normal","Integral","Con cereales"],                       unidad:"ud" },
    { id:"pan_alm",      label:"Pan",                      ops:["Blanco","Integral","Fibra"],                              unidad:"g" },
    { id:"fiambre_alm",  label:"Fiambre",                  ops:["Bacon","Jamón serrano","Jamón pavo/pollo"],               unidad:"lonchas" },
    { id:"queso_alm",    label:"Queso",                    ops:["Burgos","Untar","Semicurado"],                            unidad:"g" },
    { id:"bebna_alm",    label:"Bebida no alcohólica",     ops:["Agua","Coca-Cola normal","Coca-Cola 0","Refresco","Infusión/café"], unidad:"ml" },
    { id:"beba_alm",     label:"Bebida alcohólica",        ops:["Vino","Cerveza","Destilados"],                            unidad:"ml" },
  ],
  Comida: [
    { id:"p1",           label:"Primer plato",             ops:P1_OPS,                                                     unidad:"g" },
    { id:"ensalada_com", label:"Ingredientes ensalada",    ops:ENSALADA_OPS,                                               unidad:"g" },
    { id:"p2",           label:"Segundo plato",            ops:P2_OPS,                                                     unidad:"g" },
    { id:"p3",           label:"Tercer plato",             ops:P3_OPS,                                                     unidad:"g" },
    { id:"postre_com",   label:"Postre",                   ops:POSTRE_OPS,                                                 unidad:"ud/g" },
    { id:"picoteo_com",  label:"Picoteo",                  ops:["Moluscos","Fiambre","Frutos secos","Snacks"],             unidad:"g" },
    { id:"aceite_com",   label:"Aceite (cocina)",          ops:["Oliva virgen ext.","Oliva refinado","Girasol"],           unidad:"ml" },
    { id:"pan_com",      label:"Pan",                      ops:["Blanco","Integral","Fibra","Sándwich"],                   unidad:"g" },
    { id:"beba_com",     label:"Bebida alcohólica",        ops:["Vino","Cerveza","Destilados","Licores"],                  unidad:"ml" },
    { id:"bebna_com",    label:"Bebida no alcohólica",     ops:["Agua","Coca-Cola normal","Coca-Cola 0","Refresco","Infusión/café"], unidad:"ml" },
  ],
  Merienda: [
    { id:"fruta_mer",    label:"Fruta",                    ops:FRUTAS,                                                     unidad:"g" },
    { id:"yogur_mer",    label:"Yogur",                    ops:["Normal","Desnatado","Con frutas"],                        unidad:"ud" },
    { id:"helado_mer",   label:"Helado",                   ops:HELADO_OPS,                                                 unidad:"ml" },
    { id:"tortitas_mer", label:"Tortitas de legumbres",    ops:["Garbanzos","Lentejas","Guisantes","Mixtas"],              unidad:"ud" },
    { id:"fsecos_mer",   label:"Frutos secos",             ops:["Avellana","Almendras","Nueces"],                          unidad:"g" },
    { id:"galletas_mer", label:"Galletas",                 ops:["Normal","Integral","Con cereales"],                       unidad:"ud" },
    { id:"pan_mer",      label:"Pan",                      ops:["Blanco","Integral","Fibra"],                              unidad:"g" },
    { id:"fiambre_mer",  label:"Fiambre",                  ops:["Bacon","Jamón serrano","Jamón pavo/pollo"],               unidad:"lonchas" },
    { id:"queso_mer",    label:"Queso",                    ops:["Burgos","Untar","Semicurado"],                            unidad:"g" },
    { id:"bebna_mer",    label:"Bebida no alcohólica",     ops:["Agua","Coca-Cola normal","Coca-Cola 0","Refresco","Infusión/café"], unidad:"ml" },
  ],
  Cena: [
    { id:"p1_cen",       label:"Primer plato",             ops:P1_OPS,                                                     unidad:"g" },
    { id:"ensalada_cen", label:"Ingredientes ensalada",    ops:ENSALADA_OPS,                                               unidad:"g" },
    { id:"p2_cen",       label:"Segundo plato",            ops:P2_OPS,                                                     unidad:"g" },
    { id:"p3_cen",       label:"Tercer plato",             ops:P3_OPS,                                                     unidad:"g" },
    { id:"postre_cen",   label:"Postre",                   ops:POSTRE_OPS,                                                 unidad:"ud/g" },
    { id:"picoteo_cen",  label:"Picoteo",                  ops:["Moluscos","Fiambre","Frutos secos","Snacks"],             unidad:"g" },
    { id:"aceite_cen",   label:"Aceite (cocina)",          ops:["Oliva virgen ext.","Oliva refinado","Girasol"],           unidad:"ml" },
    { id:"pan_cen",      label:"Pan",                      ops:["Blanco","Integral","Fibra","Sándwich"],                   unidad:"g" },
    { id:"beba_cen",     label:"Bebida alcohólica",        ops:["Vino","Cerveza","Destilados","Licores"],                  unidad:"ml" },
    { id:"bebna_cen",    label:"Bebida no alcohólica",     ops:["Agua","Coca-Cola normal","Coca-Cola 0","Refresco","Infusión/café"], unidad:"ml" },
  ],
};

const makeDay = () => {
  const d = { _agua: 0 };
  COMIDAS.forEach(c => {
    d[c] = { _hora: HORA_DEFAULT[c], _notas: "" };
    (OPCIONES[c] || []).forEach(it => {
      d[c][it.id] = {
        on: false,
        op: MULTI_OPS.has(it.id) ? [] : "",
        cantidad: "",
        unidadSel: FRUTA_IDS.has(it.id) ? "g" : null,
        nombre: ""
      };
    });
  });
  return d;
};

const makeAll = () => {
  const d = {};
  DIAS.forEach(dia => { d[dia] = makeDay(); });
  return d;
};

const diaConDatos = (data, d) => {
  if (data[d]?._agua > 0) return true;
  return COMIDAS.some(c =>
    (OPCIONES[c] || []).some(it => data[d]?.[c]?.[it.id]?.on) ||
    !!data[d]?.[c]?._notas
  );
};

const buildDayHTML = (data, d) => {
  let html = `<div style="margin-bottom:28px;">
    <div style="font-size:17px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;color:#1a3a1a;border-bottom:2px solid #a8d8a0;padding-bottom:7px;margin-bottom:14px;">${d}</div>`;
  COMIDAS.forEach(c => {
    const cd = data[d]?.[c];
    const items = (OPCIONES[c]||[]).filter(it => cd?.[it.id]?.on);
    if (!items.length && !cd?._notas) return;
    html += `<div style="border:1px solid #dde;border-radius:6px;padding:10px 14px;margin-bottom:10px;background:#fafffe;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;border-bottom:1px solid #eee;padding-bottom:5px;">
        <span style="font-weight:bold;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#3a6a3a;">${ICONS[c]} ${c}</span>
        ${cd._hora ? `<span style="font-size:11px;color:#999;">🕐 ${cd._hora}</span>` : ""}
      </div>`;
    items.forEach(it => {
      const v = cd[it.id];
      const opLabel = Array.isArray(v.op) ? v.op.join(", ") : v.op;
      const unidadMostrar = FRUTA_IDS.has(it.id) ? (v.unidadSel || "g") : it.unidad;
      html += `<div style="font-size:12px;padding:3px 0;color:#333;">• <strong>${it.label}</strong>`;
      if (opLabel) html += ` <span style="color:#555;">— ${opLabel}</span>`;
      if (v.cantidad) html += ` <span style="font-weight:bold;color:#2a6a2a;">${v.cantidad} ${unidadMostrar}</span>`;
      if (v.nombre)   html += ` <em style="color:#777;">(${v.nombre})</em>`;
      html += `</div>`;
    });
    if (cd._notas) html += `<div style="margin-top:6px;padding-top:5px;border-top:1px dashed #ccc;font-size:11px;color:#888;font-style:italic;">📝 ${cd._notas}</div>`;
    html += `</div>`;
  });
  const vasos = data[d]?._agua || 0;
  html += `<div style="border:1px solid #aad4f5;border-radius:6px;padding:8px 14px;background:#f0f8ff;font-size:12px;color:#2a6a9a;">
    💧 <strong>Agua diaria:</strong> ${vasos} vaso${vasos!==1?"s":""} (≈ ${vasos*250} ml)
  </div></div>`;
  return html;
};

const buildPDFHTML = (data, pac) => {
  const diasOk = DIAS.filter(d => diaConDatos(data, d));
  let html = `<div style="text-align:center;border-bottom:2px solid #2a5a2a;padding-bottom:14px;margin-bottom:24px;">
    <div style="font-size:22px;font-weight:bold;letter-spacing:3px;color:#2a5a2a;text-transform:uppercase;">🥗 NutriLog</div>
    <div style="font-size:13px;color:#555;margin-top:4px;">Registro Dietético</div>
    ${pac.nombre||pac.fecha||pac.telefono ? `<div style="font-size:12px;color:#777;margin-top:8px;padding:6px 14px;background:#f5f5f5;border-radius:6px;display:inline-block;">
      ${pac.nombre?`<strong>${pac.nombre}</strong>`:""}
      ${pac.fecha?` &nbsp;·&nbsp; Fecha: ${pac.fecha}`:""}
      ${pac.telefono?` &nbsp;·&nbsp; Tel: ${pac.telefono}`:""}
    </div>` : ""}
    <div style="font-size:11px;color:#aaa;margin-top:8px;">
      ${diasOk.length} día${diasOk.length!==1?"s":""} registrado${diasOk.length!==1?"s":""}: ${diasOk.join(", ")}
    </div>
  </div>`;
  if (diasOk.length===0) {
    html += `<p style="text-align:center;color:#aaa;font-style:italic;">No hay datos registrados todavía.</p>`;
  } else {
    diasOk.forEach(d => { html += buildDayHTML(data, d); });
  }
  return html;
};

export default function App() {
  const [dia, setDia]           = useState("Lunes");
  const [com, setCom]           = useState("Desayuno");
  const [data, setData]         = useState(makeAll);
  const [pac, setPac]           = useState({ nombre:"", fecha:"", telefono:"" });
  const [tab, setTab]           = useState("registro");
  const [pdfPreview, setPdfPreview] = useState(false);

  const upd = (comida, id, field, val) =>
    setData(p => ({...p,[dia]:{...p[dia],[comida]:{...p[dia][comida],[id]:{...p[dia][comida][id],[field]:val}}}}));
  const updMeta = (comida, field, val) =>
    setData(p => ({...p,[dia]:{...p[dia],[comida]:{...p[dia][comida],[field]:val}}}));
  const updAgua = val =>
    setData(p => ({...p,[dia]:{...p[dia],_agua:val}}));
  const toggle = (comida, id) =>
    upd(comida, id, "on", !data[dia][comida][id].on);
  const toggleMultiOp = (comida, id, op) => {
    const cur = data[dia][comida][id].op || [];
    upd(comida, id, "op", cur.includes(op) ? cur.filter(x=>x!==op) : [...cur, op]);
  };
  const toggleSingleOp = (comida, id, op) =>
    upd(comida, id, "op", data[dia][comida][id].op===op ? "" : op);

  const countDay = d => COMIDAS.reduce((n,c) =>
    n + (OPCIONES[c]||[]).filter(it => data[d]?.[c]?.[it.id]?.on).length, 0);

  const exportPDF = () => {
    const content = buildPDFHTML(data, pac);
    const win = window.open("","_blank");
    win.document.write(`<!DOCTYPE html><html><head>
      <meta charset="utf-8">
      <title>NutriLog - Registro Dietético</title>
      <style>
        body{font-family:Georgia,serif;padding:32px;color:#111;max-width:800px;margin:0 auto;}
        @media print{body{padding:16px;}button{display:none!important;}}
      </style>
    </head><body>
      <div style="margin-bottom:16px;text-align:right;">
        <button onclick="window.print()" style="padding:8px 20px;background:#2a5a2a;color:white;border:none;border-radius:6px;font-size:13px;cursor:pointer;">🖨️ Imprimir / Guardar PDF</button>
      </div>
      ${content}
    </body></html>`);
    win.document.close();
  };

  const G="#e8dcc8", GREEN="#a8d8a0", YELLOW="#e8c87a", BLUE="#7ac8e8";
  const cardStyle = {background:"rgba(255,255,255,.04)",border:"1px solid rgba(232,220,200,.1)",borderRadius:"14px",padding:"18px",marginBottom:"16px"};
  const inpStyle  = {background:"rgba(255,255,255,.06)",border:"1px solid rgba(232,220,200,.16)",borderRadius:"8px",padding:"8px 13px",color:G,fontSize:"13px",outline:"none",fontFamily:"inherit",width:"100%",boxSizing:"border-box"};
  const lblStyle  = {fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",color:"rgba(232,220,200,.42)",display:"block",marginBottom:"5px"};
  const navBtn = (active, accent=GREEN) => ({
    padding:"7px 16px",borderRadius:"20px",border:"1px solid",
    borderColor:active?accent:"rgba(232,220,200,.2)",
    background:active?"rgba(168,216,160,.13)":"transparent",
    color:active?accent:"rgba(232,220,200,.5)",
    cursor:"pointer",fontSize:"12px",letterSpacing:"1px",fontFamily:"inherit",
  });

  const comidaData = data[dia][com];
  const items = OPCIONES[com]||[];

  if (pdfPreview) {
    return (
      <div style={{minHeight:"100vh",background:"#f0f0f0",fontFamily:"Georgia,serif"}}>
        <div style={{background:"#2a5a2a",padding:"12px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"8px"}}>
          <span style={{color:"white",fontWeight:"bold",letterSpacing:"2px",fontSize:"14px"}}>📄 VISTA PREVIA PDF</span>
          <div style={{display:"flex",gap:"8px"}}>
            <button onClick={exportPDF} style={{padding:"8px 18px",borderRadius:"8px",background:"#a8d8a0",border:"none",color:"#1a3a1a",fontWeight:"bold",cursor:"pointer",fontSize:"13px"}}>
              🖨️ Abrir para imprimir / guardar PDF
            </button>
            <button onClick={()=>setPdfPreview(false)} style={{padding:"8px 18px",borderRadius:"8px",background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"white",cursor:"pointer",fontSize:"13px"}}>
              ← Volver
            </button>
          </div>
        </div>
        <div style={{maxWidth:"820px",margin:"24px auto",background:"white",borderRadius:"8px",padding:"40px",boxShadow:"0 4px 24px rgba(0,0,0,.15)"}}>
          <div dangerouslySetInnerHTML={{__html: buildPDFHTML(data,pac)}} />
        </div>
      </div>
    );
  }

  const renderRegistro = () => (
    <>
      {/* Paciente */}
      <div style={{...cardStyle,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"14px"}}>
        {[["nombre","Nombre del paciente"],["fecha","Fecha"],["telefono","Teléfono"]].map(([k,lab])=>(
          <div key={k}>
            <label style={lblStyle}>{lab}</label>
            <input style={inpStyle} value={pac[k]} placeholder={`Introduce ${lab.toLowerCase()}...`}
              onChange={e=>setPac(p=>({...p,[k]:e.target.value}))} />
          </div>
        ))}
      </div>

      {/* Días */}
      <div style={{display:"flex",gap:"8px",marginBottom:"18px",overflowX:"auto",paddingBottom:"4px"}}>
        {DIAS.map(d=>{
          const n=countDay(d);
          return (
            <button key={d} onClick={()=>setDia(d)} style={{...navBtn(d===dia),position:"relative",whiteSpace:"nowrap",padding:"9px 15px"}}>
              {n>0&&<span style={{position:"absolute",top:"-6px",right:"-6px",background:GREEN,color:"#0f1923",borderRadius:"10px",fontSize:"9px",fontWeight:"bold",padding:"2px 5px",fontFamily:"sans-serif"}}>{n}</span>}
              {d}
            </button>
          );
        })}
      </div>

      {/* Comidas */}
      <div style={{display:"flex",gap:"6px",marginBottom:"18px",flexWrap:"wrap"}}>
        {COMIDAS.map(c=>(
          <button key={c} onClick={()=>setCom(c)} style={{...navBtn(c===com,YELLOW),display:"flex",alignItems:"center",gap:"6px"}}>
            {ICONS[c]} {c}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div style={cardStyle}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"16px",flexWrap:"wrap",gap:"10px"}}>
          <span style={{fontSize:"13px",letterSpacing:"2px",textTransform:"uppercase",color:YELLOW}}>
            {ICONS[com]} {com} — {dia}
          </span>
          <div style={{display:"flex",alignItems:"center",gap:"8px",background:"rgba(232,200,122,.07)",border:"1px solid rgba(232,200,122,.18)",borderRadius:"10px",padding:"6px 14px"}}>
            <span>🕐</span>
            <span style={{fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",color:"rgba(232,200,122,.7)"}}>Hora</span>
            <input type="time" value={comidaData._hora}
              onChange={e=>updMeta(com,"_hora",e.target.value)}
              style={{background:"transparent",border:"none",color:YELLOW,fontSize:"15px",outline:"none",fontFamily:"inherit",cursor:"pointer"}} />
          </div>
        </div>

        {items.map(it=>{
          const v = comidaData[it.id];
          const isMulti = MULTI_OPS.has(it.id);
          const isFruta = FRUTA_IDS.has(it.id);
          const selectedOps = Array.isArray(v.op) ? v.op : [];
          const unidadActual = isFruta ? (v.unidadSel||"g") : it.unidad;

          return (
            <div key={it.id} style={{marginBottom:"6px"}}>
              {/* Checkbox row */}
              <div onClick={()=>toggle(com,it.id)} style={{
                display:"flex",alignItems:"center",gap:"10px",padding:"10px 12px",
                borderRadius:"10px",cursor:"pointer",
                background:v.on?"rgba(168,216,160,.08)":"rgba(255,255,255,.02)",
                border:`1px solid ${v.on?"rgba(168,216,160,.28)":"rgba(232,220,200,.07)"}`,
              }}>
                <div style={{
                  width:"18px",height:"18px",borderRadius:"5px",border:"2px solid",
                  borderColor:v.on?GREEN:"rgba(232,220,200,.3)",
                  background:v.on?GREEN:"transparent",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  flexShrink:0,fontSize:"11px",color:"#0f1923",fontWeight:"bold",
                }}>{v.on?"✓":""}</div>
                <span style={{flex:1,fontSize:"14px",color:v.on?G:"rgba(232,220,200,.48)"}}>{it.label}</span>
                {isMulti&&v.on&&selectedOps.length>0&&(
                  <span style={{fontSize:"11px",color:"rgba(168,216,160,.6)",fontStyle:"italic",maxWidth:"180px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                    {selectedOps.join(", ")}
                  </span>
                )}
                <span style={{fontSize:"10px",color:"rgba(232,220,200,.28)",flexShrink:0}}>{unidadActual}</span>
              </div>

              {/* Opciones expandidas */}
              {v.on&&(
                <div onClick={e=>e.stopPropagation()} style={{padding:"10px 12px 8px 30px",display:"flex",flexDirection:"column",gap:"8px"}}>
                  {isMulti&&<div style={{fontSize:"10px",letterSpacing:"1px",color:"rgba(232,220,200,.4)"}}>Selecciona uno o varios:</div>}
                  <div style={{display:"flex",gap:"6px",flexWrap:"wrap"}}>
                    {it.ops.map(op=>{
                      const active=isMulti?selectedOps.includes(op):v.op===op;
                      return (
                        <button key={op}
                          onClick={()=>isMulti?toggleMultiOp(com,it.id,op):toggleSingleOp(com,it.id,op)}
                          style={{
                            padding:"5px 12px",borderRadius:"8px",border:"1px solid",
                            borderColor:active?GREEN:"rgba(232,220,200,.16)",
                            background:active?"rgba(168,216,160,.2)":"transparent",
                            color:active?GREEN:"rgba(232,220,200,.45)",
                            cursor:"pointer",fontSize:"12px",fontFamily:"inherit",
                          }}>
                          {isMulti&&active?"✓ ":""}{op}
                        </button>
                      );
                    })}
                  </div>

                  {/* Cantidad + selector unidad para fruta */}
                  <div style={{display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"6px",background:"rgba(168,216,160,.06)",border:"1px solid rgba(168,216,160,.2)",borderRadius:"8px",padding:"5px 12px"}}>
                      <span>📏</span>
                      <input type="number" min="0" placeholder="Cantidad"
                        value={v.cantidad}
                        onChange={e=>upd(com,it.id,"cantidad",e.target.value)}
                        style={{background:"transparent",border:"none",color:GREEN,fontSize:"14px",outline:"none",fontFamily:"inherit",width:"75px"}} />
                      {/* Selector de unidad solo para fruta */}
                      {isFruta ? (
                        <div style={{display:"flex",gap:"4px"}}>
                          {UNIDAD_FRUTA.map(u=>(
                            <button key={u} onClick={()=>upd(com,it.id,"unidadSel",u)} style={{
                              padding:"3px 8px",borderRadius:"6px",border:"1px solid",
                              borderColor:unidadActual===u?GREEN:"rgba(168,216,160,.25)",
                              background:unidadActual===u?"rgba(168,216,160,.25)":"transparent",
                              color:unidadActual===u?GREEN:"rgba(168,216,160,.5)",
                              cursor:"pointer",fontSize:"11px",fontFamily:"inherit",
                            }}>{u}</button>
                          ))}
                        </div>
                      ) : (
                        <span style={{fontSize:"11px",color:"rgba(168,216,160,.6)",whiteSpace:"nowrap"}}>{it.unidad}</span>
                      )}
                    </div>
                    {["p1","p1_cen","p2","p2_cen","p3","p3_cen"].includes(it.id)&&(
                      <input placeholder="Nombre del plato..."
                        value={v.nombre}
                        onChange={e=>upd(com,it.id,"nombre",e.target.value)}
                        style={{...inpStyle,flex:1,minWidth:"180px",fontSize:"12px",padding:"6px 11px"}} />
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <div style={{marginTop:"14px"}}>
          <label style={lblStyle}>Notas / Observaciones</label>
          <textarea rows={2} placeholder="Ingredientes, preparación, marca del producto..."
            value={comidaData._notas}
            onChange={e=>updMeta(com,"_notas",e.target.value)}
            style={{...inpStyle,resize:"vertical"}} />
        </div>
      </div>

      {/* Agua */}
      <div style={{...cardStyle,border:"1px solid rgba(122,200,232,.22)",background:"rgba(122,200,232,.04)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"14px",flexWrap:"wrap",gap:"8px"}}>
          <div>
            <div style={{fontSize:"13px",letterSpacing:"2px",textTransform:"uppercase",color:BLUE}}>💧 Agua diaria — {dia}</div>
            <div style={{fontSize:"11px",color:"rgba(122,200,232,.5)",marginTop:"3px"}}>Recomendación: 8 vasos / día · 1 vaso ≈ 250 ml</div>
          </div>
          <div style={{textAlign:"right"}}>
            <span style={{fontSize:"30px",fontWeight:"bold",color:data[dia]._agua>=8?GREEN:BLUE}}>{data[dia]._agua}</span>
            <span style={{fontSize:"13px",color:"rgba(122,200,232,.6)",marginLeft:"4px"}}>vasos</span>
            <div style={{fontSize:"11px",color:"rgba(122,200,232,.5)"}}>≈ {data[dia]._agua*250} ml</div>
          </div>
        </div>
        <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"12px"}}>
          {Array.from({length:MAX_VASOS}).map((_,i)=>(
            <button key={i} onClick={()=>updAgua(data[dia]._agua===i+1?i:i+1)} style={{
              width:"44px",height:"54px",borderRadius:"10px",border:"1px solid",
              borderColor:i<data[dia]._agua?BLUE:"rgba(122,200,232,.18)",
              background:i<data[dia]._agua?"rgba(122,200,232,.2)":"rgba(255,255,255,.02)",
              cursor:"pointer",fontSize:"22px",display:"flex",alignItems:"center",justifyContent:"center",
            }}>
              {i<data[dia]._agua?"🥛":"🫙"}
            </button>
          ))}
        </div>
        <div style={{background:"rgba(122,200,232,.12)",borderRadius:"10px",height:"8px",overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:"10px",transition:"width .35s",
            width:`${Math.min((data[dia]._agua/8)*100,100)}%`,
            background:data[dia]._agua>=8?`linear-gradient(90deg,${GREEN},#5ad8a0)`:`linear-gradient(90deg,${BLUE},#5ab8d8)`}} />
        </div>
        {data[dia]._agua>=8&&<div style={{marginTop:"8px",fontSize:"12px",color:GREEN,textAlign:"center"}}>✅ ¡Objetivo de hidratación alcanzado!</div>}
      </div>
    </>
  );

  const renderResumen = () => (
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:"14px"}}>
      {DIAS.map(d=>(
        <div key={d} style={cardStyle}>
          <div style={{fontSize:"14px",fontWeight:"bold",color:GREEN,marginBottom:"10px"}}>{d}</div>
          {COMIDAS.map(c=>{
            const its=(OPCIONES[c]||[]).filter(it=>data[d]?.[c]?.[it.id]?.on);
            const notas=data[d]?.[c]?._notas;
            const hora=data[d]?.[c]?._hora;
            if(!its.length&&!notas) return null;
            return (
              <div key={c} style={{marginBottom:"10px"}}>
                <div style={{fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",color:YELLOW,marginBottom:"4px",display:"flex",justifyContent:"space-between"}}>
                  <span>{ICONS[c]} {c}</span>
                  {hora&&<span style={{color:"rgba(232,200,122,.5)"}}>🕐 {hora}</span>}
                </div>
                {its.map(it=>{
                  const v=data[d][c][it.id];
                  const opLabel=Array.isArray(v.op)?v.op.join(", "):v.op;
                  const unidadMostrar=FRUTA_IDS.has(it.id)?(v.unidadSel||"g"):it.unidad;
                  return (
                    <div key={it.id} style={{fontSize:"12px",color:"rgba(232,220,200,.7)",padding:"2px 0"}}>
                      • {it.label}{opLabel?` (${opLabel})`:""}
                      {v.cantidad?<span style={{color:GREEN,fontWeight:"bold"}}> · {v.cantidad} {unidadMostrar}</span>:""}
                      {v.nombre?<span style={{fontStyle:"italic",color:"rgba(232,220,200,.5)"}}> — {v.nombre}</span>:""}
                    </div>
                  );
                })}
                {notas&&<div style={{fontSize:"11px",color:"rgba(232,220,200,.4)",fontStyle:"italic",marginTop:"3px"}}>📝 {notas}</div>}
              </div>
            );
          })}
          <div style={{marginTop:"8px",padding:"6px 10px",background:"rgba(122,200,232,.07)",borderRadius:"8px",border:"1px solid rgba(122,200,232,.15)",fontSize:"12px",color:BLUE}}>
            💧 {data[d]._agua} vasos (≈ {data[d]._agua*250} ml)
          </div>
          {countDay(d)===0&&data[d]._agua===0&&<div style={{fontSize:"12px",color:"rgba(232,220,200,.3)",fontStyle:"italic"}}>Sin datos registrados</div>}
        </div>
      ))}
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#0f1923 0%,#1a2d3d 55%,#0f2318 100%)",fontFamily:"Georgia,serif",color:G}}>
      <div style={{background:"rgba(255,255,255,.04)",borderBottom:"1px solid rgba(232,220,200,.13)",padding:"14px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",backdropFilter:"blur(10px)",flexWrap:"wrap",gap:"10px"}}>
        <div>
          <div style={{fontSize:"19px",fontWeight:"bold",letterSpacing:"2px",color:GREEN,textTransform:"uppercase"}}>NutriLog</div>
          <div style={{fontSize:"10px",color:"rgba(232,220,200,.38)",letterSpacing:"3px",textTransform:"uppercase",marginTop:"2px"}}>Registro Dietético Semanal</div>
        </div>
        <div style={{display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap"}}>
          <button style={navBtn(tab==="registro")} onClick={()=>setTab("registro")}>Registro</button>
          <button style={navBtn(tab==="resumen")}  onClick={()=>setTab("resumen")}>Resumen</button>
          <button onClick={()=>setPdfPreview(true)} style={{padding:"7px 16px",borderRadius:"20px",border:"1px solid rgba(232,200,122,.5)",background:"rgba(232,200,122,.08)",color:"rgba(232,200,122,.8)",cursor:"pointer",fontSize:"12px",fontFamily:"inherit"}}>
            👁️ Vista previa PDF
          </button>
          <button onClick={exportPDF} style={{padding:"7px 16px",borderRadius:"20px",border:`1px solid ${YELLOW}`,background:"rgba(232,200,122,.15)",color:YELLOW,cursor:"pointer",fontSize:"12px",fontFamily:"inherit",fontWeight:"bold"}}>
            📄 Exportar PDF
          </button>
        </div>
      </div>
      <div style={{maxWidth:"920px",margin:"0 auto",padding:"22px 16px"}}>
        {tab==="registro"?renderRegistro():renderResumen()}
      </div>
    </div>
  );
}
