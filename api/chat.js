// La función de Vercel. Recibe una pregunta de la página y contesta en pedacitos. No guarda lo que se escribe.
import Anthropic from '@anthropic-ai/sdk'; import { arma } from '../lib/modos.js'; import { conversa } from '../lib/motor.js';
const ORIGENES = (process.env.ORIGENES || 'https://tdm1010.github.io').split(','), POR_MINUTO = +process.env.POR_MINUTO || 12, POR_HORA = +process.env.POR_HORA || 80, POR_DIA = +process.env.POR_DIA || 200, POR_PERSONA = +process.env.POR_PERSONA || 40;
// Freno rápido en memoria. El tope que de verdad manda es el de gasto, en la Console de Anthropic.
const veces = new Map(); let hora = [0, 0], dia = [0, 0];
const cabe = ip => { const a = Date.now(); if (a - hora[0] > 36e5) hora = [a, 0]; if (a - dia[0] > 864e5) { dia = [a, 0]; veces.clear(); } const v = veces.get(ip) || {L:[], n:0}; v.L = v.L.filter(t => a - t < 6e4); if (v.L.length >= POR_MINUTO || v.n >= POR_PERSONA || hora[1] >= POR_HORA || dia[1] >= POR_DIA) return false; v.L.push(a); v.n++; hora[1]++; dia[1]++; if (veces.size > 5000) veces.clear(); veces.set(ip, v); return true; };
const cab = o => ({'access-control-allow-origin':o, vary:'origin', 'cache-control':'no-store', 'x-content-type-options':'nosniff'}), json = (x, s, o) => new Response(JSON.stringify(x), {status:s, headers:{'content-type':'application/json', ...cab(o)}});
const origen = r => { const o = r.headers.get('origin') || ''; return ORIGENES.includes(o) ? o : null; };

export function OPTIONS(r) { const o = origen(r); return o ? new Response(null, {status:204, headers:{...cab(o), 'access-control-allow-methods':'POST', 'access-control-allow-headers':'content-type', 'access-control-max-age':'86400'}}) : new Response('No', {status:403}); }
export async function POST(r) { const o = origen(r); if (!o) return new Response('No', {status:403});
  if (!cabe((r.headers.get('x-real-ip') || r.headers.get('x-forwarded-for') || 'x').split(',')[0].trim())) return json({error:'espera'}, 429, o);
  if (+r.headers.get('content-length') > 48000) return json({error:'largo'}, 413, o); const crudo = await r.text(); if (crudo.length > 24000) return json({error:'largo'}, 413, o); let p = null; try { p = arma(JSON.parse(crudo)); } catch {} if (!p) return json({error:'pregunta'}, 400, o);
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY_RESPALDO && !globalThis.CONVERSA) return json({error:'ia'}, 503, o);
  const e = new TextEncoder(), corta = new AbortController(); r.signal?.addEventListener('abort', () => corta.abort());
  return new Response(new ReadableStream({ async start(c) { let abierto = true; const manda = x => { if (abierto) try { c.enqueue(e.encode(`data: ${JSON.stringify(x)}\n\n`)); } catch { abierto = false; } }; const late = setInterval(() => manda({late:1}), 5000); if (p.ids) manda({paso:{k:'notas', ids:p.ids}});
      try { const x = await (globalThis.CONVERSA || conversa)(p, manda, corta.signal); if (x.alarma) manda({alarma:1}); else { if (!p.vivo || x.rechazo) manda({t:x.texto}); const f = p.alFin?.(x.texto); if (f) manda(f); } manda({fin:1}); console.log(JSON.stringify({modo:p.modo, ...x.uso, ...(x.revisado ? {revisado:1} : {})})); }
      catch (x) { const s = x instanceof Anthropic.APIError ? x.status : 0; console.error('falla', p.modo, s || x.name, String(x.message).slice(0, 160)); manda({error:s === 429 || s === 529 ? 'espera' : 'ia'}); }
      finally { clearInterval(late); abierto = false; try { c.close(); } catch {} } }, cancel() { corta.abort(); } }), {headers:{'content-type':'text/event-stream; charset=utf-8', 'x-accel-buffering':'no', ...cab(o)}}); }
