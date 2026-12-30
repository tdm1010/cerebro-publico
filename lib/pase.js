// La memoria de una plática, sin usuarios ni base de datos. De cada respuesta se guarda un apunte corto en el navegador de quien
// escribe, firmado aquí. Cuando vuelve, se comprueba la firma: nadie puede ponerle palabras en la boca al agente.
import { createHmac, timingSafeEqual } from 'node:crypto';
const clave = () => createHmac('sha256', process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY_RESPALDO || 'solo-pruebas').update('platicas-v1').digest();
export const firma = (pregunta, apunte) => createHmac('sha256', clave()).update(JSON.stringify([pregunta, apunte])).digest('base64url').slice(0, 32);
export const vale = (pregunta, apunte, f) => { if (typeof f !== 'string') return false; const a = Buffer.from(f), b = Buffer.from(firma(pregunta, apunte)); return a.length === b.length && timingSafeEqual(a, b); };

/** Lo que el agente necesita recordar de una respuesta suya: qué dijo, de qué proyecto y qué enseñó. */
export function apunta(P) {
  const x = {de:null, t:'', v:[], p:[]}, T = [];
  for (const b of P) {
    if (b.k === 'de') x.de = b.id;
    if (b.k === 'titular' || b.k === 'idea') T.push(b.t);
    if (b.k === 'parte') T.push([b.h, ...b.t, ...b.p.map(([n, d]) => (n ? n + ': ' : '') + d)].filter(Boolean).join(' '));
    if (b.k === 'tabla') T.push(`${b.h}: ${b.f.map(f => f.join(', ')).join('; ')}`);
    if (b.k === 'cambio') T.push(`${b.h}: de ${b.a} a ${b.d}`);
    if (b.k === 'cifras') T.push(b.c.map(c => c.join(' ')).join(', '));
    if (b.k === 'visual') x.v.push(`${b.id}:${b.v}`);
    if (b.k === 'proyectos') x.p.push(...b.p.map(y => y[0]));
    if (b.k === 'sigue') x.s = b.q;
  }
  x.t = T.join('\n').slice(0, 1400); return x;
}
