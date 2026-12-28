(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))u(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&u(r)}).observe(document,{childList:!0,subtree:!0});function l(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function u(e){if(e.ep)return;e.ep=!0;const t=l(e);fetch(e.href,t)}})();const y="modulepreload",P=function(i){return"/ats-detector/"+i},p={},v=function(c,l,u){let e=Promise.resolve();if(l&&l.length>0){let f=function(o){return Promise.all(o.map(s=>Promise.resolve(s).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),n=r?.nonce||r?.getAttribute("nonce");e=f(l.map(o=>{if(o=P(o),o in p)return;p[o]=!0;const s=o.endsWith(".css"),d=s?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${d}`))return;const a=document.createElement("link");if(a.rel=s?"stylesheet":y,s||(a.as="script"),a.crossOrigin="",a.href=o,n&&a.setAttribute("nonce",n),document.head.appendChild(a),s)return new Promise((E,h)=>{a.addEventListener("load",E),a.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${o}`)))})}))}function t(r){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=r,window.dispatchEvent(n),!n.defaultPrevented)throw r}return e.then(r=>{for(const n of r||[])n.status==="rejected"&&t(n.reason);return c().catch(t)})},A=`Analista de Datos Senior

Empresa: Nortia Logística (ejemplo ficticio)
Ubicación: Santiago, Chile. Modalidad híbrida (2 días en oficina)

Funciones:
- Diseñar cuadros de mando en Power BI para operaciones y finanzas.
- Automatizar procesos ETL y asegurar la calidad de datos.

Requisitos imprescindibles:
- Mínimo 4 años de experiencia en análisis de datos.
- Título en Ingeniería, Estadística o carrera similar.
- Dominio de SQL y Python (Pandas).
- Inglés B2 o superior.

Se valorará:
- Conocimientos de Azure y Databricks.
- Certificación PL-300.`,S=`Persona Ejemplo Ficticia
Analista de Datos
Santiago, Chile
persona@example.com

Resumen
Analista de datos con 5 años de experiencia en reportes para ventas y operaciones.

Experiencia
Analista de Datos, Empresa de Ejemplo
Marzo 2021 - Actualidad
Diseñé 12 informes en Power BI para el equipo de operaciones y reduje el cierre mensual de 5 a 2 días.
Escribí consultas SQL para revisar la calidad de los datos de inventario.
Preparé reportes semanales para la gerencia.

Asistente de Control de Gestión, Otra Empresa de Ejemplo
Enero 2019 - Febrero 2021
Automaticé planillas de Excel para el seguimiento de costos.

Educación
Ingeniería en Información y Control de Gestión, Universidad de Ejemplo, 2018

Competencias
SQL, Power BI, Excel, Python

Idiomas
Español nativo
Inglés B1`,g="56949965135",m=i=>`https://wa.me/${g}?text=${encodeURIComponent(i)}`,L=m("Hola, vi ATS Detector y quiero más información."),b=m("Hola, vi ATS Detector y quiero agendar una hora para revisar mi CV.");export{b as B,A as E,L as W,v as _,S as a,m as w};
