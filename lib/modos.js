// Qué sabe hacer cada conversación: sus instrucciones, sus herramientas y lo que se revisa antes de contestar.
import { readFileSync } from 'node:fs';
import { EMPRESAS, PUESTOS } from './esquema.js'; import { analista } from './analista.js'; import { alba, CON } from './alba.js'; import { urgencia } from './urgencias.js';

const lengua = l => l ? 'Spanish (Mexico), using "tú"' : 'English', txt = (x, n) => typeof x === 'string' ? x.replace(/[<>]/g, ' ').slice(0, n).trim() : '';
const obj = (props, req = Object.keys(props)) => ({type:'object', properties:props, required:req, additionalProperties:false}), T = (type, description, mas = {}) => ({type, description, ...mas});

// ---------- Pestañas abiertas desde antes del 30 de diciembre de 2026: su chat pide «about», que ya no existe. Se les pide recargar, sin llamar a la IA ----------
const RECARGA = ['This tab has an earlier version of the page. Reload it and ask me again: the agent now answers better, and your chat is still saved.', 'Esta pestaña tiene una versión anterior de la página. Recárgala y vuelve a preguntarme: el agente ya contesta mejor y tu plática sigue guardada.'];
const vieja = b => ({vivo:true, pasos:1, tools:[], directo:{t:RECARGA[b.idioma]}});

// ---------- Moré AI: la IA explica y dice qué versículos citar; el texto lo pone el sistema ----------
// Si alguien habla de quitarse la vida no se le da un estudio: primero la ayuda, con un texto ya aprobado
const VIDA_MORE = 'Gracias por decirlo aquí. Antes que cualquier estudio, tu vida importa: habla hoy con alguien, ahora mismo si puedes. En México, la Línea de la Vida atiende gratis las 24 horas en el **800 911 2000**. Si hay peligro, marca al **911**. Y busca a una persona de confianza que se quede cerca.\n\nNo tienes que cargar esto en soledad. Dios está cerca de quien tiene el corazón quebrantado: [[Salmos 34:18]].';
const more = b => ({effort:'low', tope:6000, vivo:true, pasos:1, tools:[], system:MORE, ...(urgencia(b.historia.at(-1).content)?.k === 'vida' ? {directo:{t:VIDA_MORE, alarma:'vida'}} : {})});

// ---------- Lo que llega se revisa aquí. Lo que no cumple, se rechaza ----------
const MORE = readFileSync(new URL('./more.txt', import.meta.url), 'utf8');
const MODOS = {about:vieja, analyst:analista, health:alba, more};
export const arma = b => { if (!b || typeof b !== 'object' || !Object.hasOwn(MODOS, b.modo) || !Array.isArray(b.historia)) return null; const o = {modo:b.modo, idioma:b.idioma === 1 ? 1 : 0};
  const h = b.historia.slice(-10).map(m => ({role:m?.de === 'ia' ? 'assistant' : 'user', content:txt(m?.t, m?.de === 'ia' ? 1500 : 600)})).filter(m => m.content), J = []; for (const m of h) J.at(-1)?.role === m.role ? J.at(-1).content += '\n' + m.content : J.push(m); while (J.length && J[0].role === 'assistant') J.shift(); if (!J.length || J.at(-1).role !== 'user') return null; o.historia = J;
  if (o.modo === 'analyst') { if (!Object.hasOwn(EMPRESAS, b.empresa) || !Object.hasOwn(PUESTOS, b.puesto)) return null; o.empresa = b.empresa; o.puesto = b.puesto; }
  if (o.modo === 'health') { const e = b.estado && typeof b.estado === 'object' ? b.estado : {}, letras = (x, n) => txt(x, n).replace(/[^\p{L} ,]/gu, ''); o.estado = {nombre:letras(e.nombre, 20), edad:e.edad != null && e.edad >= 0 && e.edad < 116 ? Math.floor(e.edad) : null, sexo:['hombre', 'mujer'].includes(e.sexo) ? e.sexo : '', al:(Array.isArray(e.al) ? e.al : []).map(a => letras(a, 30)).filter(Boolean).slice(0, 8), sin:e.sin === true, emb:e.emb === true, sinEmb:e.sinEmb === true && e.emb !== true, cui:e.cui === true, rara:e.rara === true, ubicacion:e.ubicacion === true, nino:e.nino === true, condiciones:(Array.isArray(e.condiciones) ? e.condiciones : []).filter(c => CON.includes(c))}; if (!Number.isFinite(o.estado.edad)) o.estado.edad = null; }
  const m = MODOS[o.modo](o), mensajes = o.historia.map(x => ({...x})); return {...m, modo:o.modo, idioma:o.idioma, mensajes}; };
// Revisa los datos que la IA le manda a una herramienta antes de usarla
export const valida = (tool, x) => { const s = tool?.input_schema; if (!s || !x || typeof x !== 'object' || Array.isArray(x)) return false; const ok = (v, d) => (d.type === 'array' ? Array.isArray(v) && v.every(y => ok(y, d.items)) : d.type === 'integer' ? Number.isInteger(v) : typeof v === d.type) && (!d.enum || d.enum.includes(v)); return s.required.every(k => k in x) && Object.entries(x).every(([k, v]) => Object.hasOwn(s.properties, k) && ok(v, s.properties[k])); };
export const FRASE = {fallo:['I couldn’t check that safely just now. The pharmacist at your branch can help you, and if it is strong or sudden, call 911.','Ahora no pude revisar eso con seguridad. El farmacéutico de tu sucursal te puede ayudar, y si es fuerte o empezó de golpe, marca al 911.'], rechazo:['I can’t help with that one. Ask me something else.','Con eso no puedo ayudar. Pregúntame otra cosa.']};
