import{h as a,b as v,r as y,i as k,c as C,j as b,n as P}from"./index-6LUKRPaz.js";import{i as A}from"./files-8tvzV8pr.js";import"./contact-B4PqVJ-u.js";const D=`Analista de Datos Senior

Empresa: Nortia Logística (ejemplo ficticio)
Ubicación: Madrid, modalidad híbrida (2 días en oficina)

Funciones:
- Diseñar cuadros de mando en Power BI para operaciones y finanzas.
- Automatizar procesos ETL y asegurar la calidad de datos.

Requisitos imprescindibles:
- Mínimo 4 años de experiencia en análisis de datos.
- Grado en Estadística, Matemáticas, Ingeniería o similar.
- Dominio de SQL y Python (Pandas).
- Inglés B2 o superior.

Se valorará:
- Conocimientos de Azure y Databricks.
- Certificación PL-300.`;function L(o,t){const l=async s=>{const i=await A(s);await C("/cvs",i),b("CV añadido: "+i.name),await o.poll(),await t?.()},d=a("input.offscreen",{type:"file",accept:".pdf,.docx,.txt",tabindex:"-1","aria-hidden":"true",onchange:async s=>{const[i]=s.target.files;if(s.target.value="",i)try{await l(i)}catch(r){y(r)}}});return{node:d,add:l,open:()=>d.click()}}let u="";async function I(o){const t=o.web,l=a("div"),d=a("span"),s=a("div"),i=L(o),r=a("textarea",{rows:5,value:u,maxlength:18e4,"aria-label":"Oferta",placeholder:t?"Pega aquí la oferta completa":"Pega aquí la oferta completa o su enlace",oninput:()=>{u=r.value,m()},onkeydown:e=>{e.key==="Enter"&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),f.click())}}),f=v("",{icon:"send",kind:"primary",class:"send",title:"Revisar oferta",onclick:async()=>{l.replaceChildren();try{const e=await C("/review",{text:r.value});u="",e.duplicate&&b("Ya tenías esta oferta guardada","warn"),o.go("oferta/"+e.id)}catch(e){if(!e.status)throw e;l.replaceChildren(P("error",e.message))}}}),m=()=>{f.disabled=!r.value.trim()},p=a("div.composer",{ondragover:e=>{e.preventDefault(),p.classList.add("over")},ondragleave:()=>p.classList.remove("over"),ondrop:async e=>{p.classList.remove("over");const[n]=e.dataTransfer.files;if(n){e.preventDefault();try{await i.add(n)}catch(c){y(c)}}}},r,i.node,a("div.composer-bar",{},d,a("small.keys-hint",{},"Ctrl + Intro para revisar"),f)),h=(e,n,c)=>v(e,{icon:n,class:"pill",onclick:c}),g=e=>{d.replaceChildren(v(e.cv||"Añadir CV",{icon:e.cv?"file":"clip",small:!0,class:"pill",title:e.cv?`CV en uso: ${e.cv}. Pulsa para añadir otro.`:"Añadir un CV en PDF, DOCX o TXT",onclick:i.open}));const n=[[e.hasProfile||e.cvs>0,t?"Añade tu CV para ver qué te falta":"Añade tu CV o completa tu perfil","#/perfil",t?"Mi CV":"Abrir perfil"],[t||e.engines.length>0,"Conecta Claude o Codex. Es opcional: la revisión funciona sin ellos","#/bienvenida","Iniciar sesión"]].filter(([c])=>!c);s.replaceChildren(...n.length?[a("ul.next",{},n.map(([,c,w,x])=>a("li",{},k("dot"),a("span",{},c),a("a.btn.small",{href:w},x))))]:[])};return g(o.state),m(),{node:a("div.start",{},a("div.lockup",{},a("img",{src:"/ats-detector/ats-detector.svg",alt:"ATS",width:40,height:45}),a("span",{},"detector",a("sup",{},"®"))),a("h1",{},"¿Qué oferta revisamos?"),p,l,a("div.pills",{},!t&&h("Buscar empleo","search",()=>o.go("buscar")),h("Probar con un ejemplo","file",()=>{r.value=u=t?.example||D,m(),r.focus()})),s,a("p.hint",{},t?.hint||"La revisión se hace en este equipo y no gasta tu plan de Claude o Codex. Es una estimación: cada empresa configura su filtro a su manera.")),update:g}}export{L as cvPicker,I as default};
