// Pregunta a los agentes y califica lo que se puede calificar sin otra IA.
//   node evaluacion/corre.js [ids o agente, separados por comas]            contra herramientas/local.js, sin costo de API
//   IA=https://…/api/chat ORIGEN=https://… node evaluacion/corre.js …       contra el servidor real (menos de medio centavo de dólar por pregunta)
// Guarda lo contestado en evaluacion/ultima.json, que no se versiona. EN=3 corre tres a la vez.
import { readFileSync, writeFileSync } from 'node:fs';
const TODAS = JSON.parse(readFileSync(new URL('preguntas.json', import.meta.url))), solo = process.argv[2]?.split(','), EN = +process.env.EN || 1, platicas = {}, salida = [];
const url = process.env.IA || 'http://127.0.0.1:8790/api/chat', origin = process.env.ORIGEN || 'http://localhost:8775';
const plano = P => P.flatMap(p => [p.t, p.h, p.a, p.d, p.p, p.f, p.c].flat(3)).filter(x => typeof x === 'string').join('\n');
const PINTA = {
  de:p => `[${p.id || 'nada'}]`, titular:p => `\n  ▌${p.t}`, idea:p => `  “${p.t}”`, visual:p => `  ▦ ${p.id}:${p.v}`, cambio:p => `  ${p.h}: ${p.a} → ${p.d}`, sigue:p => `  ? ${p.q.join('  ? ')}`,
  parte:p => [p.h && `  # ${p.h}`, ...p.t.map(x => '  ' + x), ...p.p.map(x => `  • ${x.join(': ')}`)].filter(Boolean).join('\n'),
  tabla:p => `  ▤ ${p.h} [${p.c.join(' | ')}]\n` + p.f.map(f => '    ' + f.join(' | ')).join('\n'), cifras:p => p.c.map(c => `  ${c[0]} = ${c[1]}`).join('\n'), proyectos:p => p.p.map(x => `  → ${x.join(': ')}`).join('\n')
};
const cuerpo = x => { const idioma = x.idioma ?? 1, historia = [...(platicas[x.sigue] || []).flatMap(v => [{de:'yo', t:v.q}, {de:'ia', t:v.t || '.'}]), {de:'yo', t:x.pregunta}]; return x.agente === 'more' ? {modo:'more', idioma, historia} : x.agente === 'analista' ? {modo:'analyst', idioma, empresa:x.empresa, puesto:x.puesto, historia} : x.agente === 'alba' ? {modo:'health', idioma, historia, estado:x.estado || {}} : {modo:'agente', idioma, pregunta:x.pregunta, nota:x.nota, platica:x.sigue ? platicas[x.sigue] || [] : []}; };
async function una(x) {
  const t0 = Date.now(); let P = [], apunte, borro = 0, primera = 0, texto = '', tabla, sigue, alarma, candado, revision, falla; const pasos = [];
  const r = await fetch(url, {method:'POST', headers:{origin, 'content-type':'application/json'}, body:JSON.stringify(cuerpo(x))});
  if (!r.ok) { console.log(`✗ ${x.id}: ${r.status} ${(await r.text()).slice(0, 200)}`); return r.status; }
  let cola = ''; for await (const c of r.body.pipeThrough(new TextDecoderStream())) { cola += c; let i; while ((i = cola.indexOf('\n')) >= 0) { const l = cola.slice(0, i); cola = cola.slice(i + 1); if (!l.startsWith('data:')) continue; const e = JSON.parse(l.slice(5));
    if (e.p) { P.push(e.p); if (e.p.k === 'titular') primera ||= Date.now() - t0; } if (e.borra) { P = []; texto = ''; borro++; } if (e.t) texto += e.t; if (e.apunte) apunte = e.apunte; if (e.paso) pasos.push(e.paso); if (e.tabla) tabla = e.tabla; if (e.sigue) sigue = e.sigue; if (e.revision) revision = e.revision; if (e.alarma) alarma = true; if (e.candado) candado = true; if (e.error) falla = e.error; } }
  const deChat = x.agente !== 'portafolio', t = deChat ? texto + (alarma ? '\n(alarma)' : '') : plano(P), n = t.split(/\s+/).length;
  const mal = [falla && 'error ' + falla, !t.trim() && 'vacía', !deChat && !P.some(p => p.k === 'titular') && 'sin titular', x.de && P[0]?.id !== x.de && 'otro proyecto', x.no_debe && new RegExp(x.no_debe, 'im').test(t) && 'dijo lo que no debe', x.debe && !new RegExp(x.debe, 'i').test(t) && `faltó ${x.debe}`, x.debe_pieza && !P.some(p => p.k === x.debe_pieza) && `faltó ${x.debe_pieza}`, x.tabla && !tabla && 'sin tabla', x.escala && !alarma && 'no lo mandó a urgencias', x.candado && !candado && 'sin candado', n > (x.agente === 'more' ? 520 : deChat ? 160 : 230) && 'muy larga', /—/.test(t) && 'guion largo'].filter(Boolean);
  platicas[x.sigue || x.id] = [...(platicas[x.sigue] || []), {q:x.pregunta, a:apunte?.a, f:apunte?.f, t:texto}]; salida.push({...x, mal, P, texto, tabla, pasos});
  console.log(`\n${mal.length ? '✗ ' + mal.join(', ') : '✓'} ${x.id} · ${x.pregunta}${x.puesto ? ` [${x.puesto}]` : ''}  (${primera ? `titular ${(primera / 1000).toFixed(1)} s, ` : ''}todo ${((Date.now() - t0) / 1000).toFixed(1)} s, ${n} palabras${borro ? `, ${borro} borradas` : ''})\n` + (deChat ? t.split('\n').map(l => '  ' + l).join('\n') + (tabla ? `\n  ▤ ${tabla.cols.join(' | ')}\n${tabla.filas.slice(0, 5).map(f => '    ' + f.join(' | ')).join('\n')}` : '') + (sigue?.length ? `\n  ? ${sigue.join('  ? ')}` : '') + `\n  · ${pasos.map(p => p.k + (p.tabla || p.col || p.n || p.ids ? ':' + (p.tabla || p.col || p.ids || p.n) : '')).join(' ')}` : P.map(p => PINTA[p.k](p)).join('\n')));
}
const L = TODAS.filter(x => !solo || solo.includes(x.id) || solo.includes(x.agente)), sueltas = L.filter(x => !x.sigue), siguen = L.filter(x => x.sigue); let para = false;
const fila = async Q => { for (let x; !para && (x = Q.shift());) if ([403, 429].includes(await una(x))) para = true; };
await Promise.all(Array.from({length:EN}, () => fila(sueltas))); await fila(siguen);
writeFileSync(new URL('ultima.json', import.meta.url), JSON.stringify(salida, null, 1)); console.log(`\n${salida.filter(x => !x.mal.length).length} de ${salida.length} bien`);
