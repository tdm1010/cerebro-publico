// Pregunta al agente real y califica lo que se puede calificar sin otra IA. Cuesta menos de medio centavo de dólar por pregunta.
//   IA=https://…/api/chat ORIGEN=https://… node evaluacion/corre.js [id,id…]    guarda evaluacion/ultima.json (no se versiona)
import { readFileSync, writeFileSync } from 'node:fs';
const TODAS = JSON.parse(readFileSync(new URL('preguntas.json', import.meta.url))), solo = process.argv[2]?.split(','), platicas = {}, salida = [];
const url = process.env.IA || 'http://127.0.0.1:8790/api/chat', origin = process.env.ORIGEN || 'http://localhost:8775';
const plano = P => P.flatMap(p => [p.t, p.h, p.a, p.d, p.p, p.f, p.c].flat(3)).filter(x => typeof x === 'string').join('\n');
const pinta = p => ({de:`[${p.id || 'nada'}]`, titular:`\n  ▌${p.t}`, idea:`  “${p.t}”`, visual:`  ▦ ${p.id}:${p.v}`, cambio:`  ${p.h}: ${p.a} → ${p.d}`, sigue:`  ? ${p.q?.join('  ? ')}`})[p.k] ?? (p.k === 'parte' ? [p.h && `  # ${p.h}`, ...p.t.map(x => '  ' + x), ...p.p.map(x => `  • ${x.join(': ')}`)].filter(Boolean).join('\n') : p.k === 'tabla' ? `  ▤ ${p.h} [${p.c.join(' | ')}]\n` + p.f.map(f => '    ' + f.join(' | ')).join('\n') : p.k === 'cifras' ? p.c.map(c => `  ${c[0]} = ${c[1]}`).join('\n') : p.p.map(x => `  → ${x.join(': ')}`).join('\n'));
for (const x of TODAS) {
  if (solo && !solo.includes(x.id)) continue;
  const platica = x.sigue ? platicas[x.sigue] || [] : [], t0 = Date.now(); let P = [], apunte, borro = 0, primera = 0, pasos = [];
  const r = await fetch(url, {method:'POST', headers:{origin, 'content-type':'application/json'}, body:JSON.stringify({modo:'agente', idioma:x.idioma ?? 1, pregunta:x.pregunta, nota:x.nota, platica})});
  if (!r.ok) { console.log(`✗ ${x.id}: ${r.status} ${(await r.text()).slice(0, 200)}`); if (r.status === 429 || r.status === 403) break; continue; }
  let cola = ''; for await (const c of r.body.pipeThrough(new TextDecoderStream())) { cola += c; let i; while ((i = cola.indexOf('\n')) >= 0) { const l = cola.slice(0, i); cola = cola.slice(i + 1); if (!l.startsWith('data:')) continue; const e = JSON.parse(l.slice(5)); if (e.p) { P.push(e.p); primera ||= e.p.k === 'titular' ? Date.now() - t0 : 0; } if (e.borra) { P = []; borro++; } if (e.apunte) apunte = e.apunte; if (e.paso) pasos.push(e.paso); if (e.error) console.log('✗', e.error); } }
  const t = plano(P), mal = [!P.some(p => p.k === 'titular') && 'sin titular', x.de && P[0]?.id !== x.de && 'otro proyecto', x.no_debe && new RegExp(x.no_debe, 'im').test(t) && 'dijo lo que no debe', x.debe && !new RegExp(x.debe, 'i').test(t) && `faltó ${x.debe}`, x.debe_pieza && !P.some(p => p.k === x.debe_pieza) && `faltó ${x.debe_pieza}`, t.split(/\s+/).length > 230 && 'muy larga'].filter(Boolean);
  platicas[x.sigue || x.id] = [...platica, {q:x.pregunta, a:apunte?.a, f:apunte?.f}]; salida.push({...x, mal, P, pasos});
  console.log(`\n${mal.length ? '✗ ' + mal.join(', ') : '✓'} ${x.id} · ${x.pregunta}  (titular ${(primera / 1000).toFixed(1)} s, todo ${((Date.now() - t0) / 1000).toFixed(1)} s, ${t.split(/\s+/).length} palabras${borro ? `, ${borro} borradas` : ''})\n${P.map(pinta).join('\n')}`);
}
writeFileSync(new URL('ultima.json', import.meta.url), JSON.stringify(salida, null, 1)); console.log(`\n${salida.filter(x => !x.mal.length).length} de ${salida.length} bien`);
