// La entrada de los cuatro agentes. Revisa de dónde viene la pregunta y si cabe en el tope, y contesta en pedacitos.
// Al final anota la pregunta en el registro privado (lib/registro.js), sin nombre ni dirección.
import Anthropic from '@anthropic-ai/sdk';
import { arma } from '../lib/modos.js';
import { armaAgente } from '../lib/agente.js';
import { conversa, platica } from '../lib/motor.js';
import { ajustes, contador } from '../lib/control.js';
import { anota, ficha } from '../lib/registro.js';

const ORIGENES = (process.env.ORIGENES || 'https://tdm1010.github.io').split(','), cuenta = contador();
const cabeceras = o => ({'access-control-allow-origin':o, 'access-control-expose-headers':'retry-after', vary:'origin', 'cache-control':'no-store', 'x-content-type-options':'nosniff'});
const json = (x, s, o, mas) => new Response(JSON.stringify(x), {status:s, headers:{'content-type':'application/json', ...cabeceras(o), ...mas}});
const origen = r => { const o = r.headers.get('origin') || ''; return ORIGENES.includes(o) ? o : null; };
const direccion = r => (r.headers.get('x-real-ip') || r.headers.get('x-forwarded-for') || 'x').split(',')[0].trim();

export function OPTIONS(r) {
  const o = origen(r); if (!o) return new Response('No', {status:403});
  return new Response(null, {status:204, headers:{...cabeceras(o), 'access-control-allow-methods':'POST', 'access-control-allow-headers':'content-type', 'access-control-max-age':'86400'}});
}

/** Las páginas abiertas desde antes no conocen el renglón [[…]] del principio: se les quita. */
function sinPrimerRenglon(envia) {
  let cabeza = '';
  return x => {
    if (cabeza === null || !x.t) return envia(x);
    cabeza += x.t; if (/^\s*(\[\[[^\]\n]*\]?|\[)?$/.test(cabeza)) return;
    const t = cabeza.replace(/^\s*\[\[[^\]\n]*\]\]\s*/, ''); if (t) { cabeza = null; envia({t}); } else cabeza = '';
  };
}

export async function POST(r) {
  const o = origen(r); if (!o) return new Response('No', {status:403});
  if (+r.headers.get('content-length') > 48000) return json({error:'largo'}, 413, o);
  const crudo = await r.text(); if (crudo.length > 24000) return json({error:'largo'}, 413, o);
  let b = null, p = null; try { b = JSON.parse(crudo); p = b?.modo === 'agente' ? armaAgente(b) : arma(b); } catch {}
  if (!p) return json({error:'pregunta'}, 400, o);
  const ip = direccion(r), no = cuenta.pide(ip, b.modo); if (no) return json(no, 429, o, {'retry-after':String(no.en)});
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY_RESPALDO && !globalThis.CONVERSA) return json({error:'ia'}, 503, o);
  const a = ajustes(b.modo); Object.assign(p, {modelo:a.modelo, esfuerzo:a.esfuerzo, tope:a.respuesta, pasos:a.vueltas});

  const e = new TextEncoder(), corta = new AbortController(); r.signal?.addEventListener('abort', () => corta.abort());
  return new Response(new ReadableStream({
    async start(c) {
      let abierto = true; const envia = x => { if (abierto) try { c.enqueue(e.encode(`data: ${JSON.stringify(x)}\n\n`)); } catch { abierto = false; } };
      const manda = b.modo === 'about' && b.forma !== 2 ? sinPrimerRenglon(envia) : envia, late = setInterval(() => manda({late:1}), 5000);
      const t0 = Date.now(), uso = {}, registra = x => b.prueba ? null : anota(ficha(b, x.piezas, x, Math.round((Date.now() - t0) / 1000))); p.uso = uso; // las pruebas propias no se anotan
      if (p.ids?.length) manda({paso:{k:p.respuesta ? 'lee' : 'notas', ids:p.ids}});
      try {
        let x; if (p.respuesta) x = await platica(p, manda, corta.signal, globalThis.CONVERSA);
        else if (p.directo) { x = {}; manda({t:p.directo.t}); manda({alarma:p.directo.alarma}); } // una urgencia no espera a la IA
        else {
          x = await (globalThis.CONVERSA || conversa)(p, manda, corta.signal);
          if (x.alarma) { manda({t:p.textoAlarma}); manda({alarma:'alarma'}); } else { if (!p.vivo || x.rechazo) manda({t:p.limpia ? p.limpia(x.texto) : x.texto}); const f = p.alFin?.(x.texto); if (f) manda(f); }
        }
        const quedan = cuenta.gasta(ip, b.modo, x.uso || {}); manda({fin:1, quedan, seg:+((Date.now() - t0) / 1000).toFixed(1)}); await registra(x);
        console.log(JSON.stringify({modo:p.modo, seg:Math.round((Date.now() - t0) / 1000), ...x.uso, ...(x.quitado?.length ? {quitado:x.quitado.map(y => y[1])} : {}), ...(x.revisado ? {revisado:x.revisado} : {})}));
      } catch (x) {
        const s = x instanceof Anthropic.APIError ? x.status : 0; cuenta.gasta(ip, b.modo, uso);
        console.error('falla', p.modo, s || x.name, String(x.message).slice(0, 160)); manda({error:s === 429 || s === 529 ? 'espera' : 'ia'}); if (!corta.signal.aborted) await registra({falla:String(s || x.name)});
      } finally { clearInterval(late); abierto = false; try { c.close(); } catch {} }
    },
    cancel() { corta.abort(); }
  }), {headers:{'content-type':'text/event-stream; charset=utf-8', 'x-accel-buffering':'no', ...cabeceras(o)}});
}
