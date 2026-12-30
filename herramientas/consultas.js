// Qué pregunta la gente: vercel env run -e development -- node herramientas/consultas.js [días] [--todo]. Con --todo sale también cada respuesta.
// Junta lo guardado, dice qué interesa y qué no se supo contestar, y borra lo de más de 90 días.
import { readFileSync } from 'node:fs';
const VIDA = 90;
export function resume(L) {
  const cuenta = f => { const m = new Map(); for (const x of L) for (const k of [f(x)].flat().filter(Boolean)) m.set(k, (m.get(k) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1]); };
  return {total:L.length, agentes:cuenta(x => x.agente), idiomas:cuenta(x => x.idioma), proyectos:cuenta(x => [...new Set([x.proyecto, ...(x.nombrados || [])])]), visuales:cuenta(x => x.visuales), repetidas:cuenta(x => x.pregunta?.toLowerCase().replace(/[¿?¡!.]/g, '').trim()).filter(x => x[1] > 1),
    sin_proyecto:L.filter(x => x.agente === 'agente' && !x.proyecto && !x.nombrados?.length && x.pregunta).map(x => x.pregunta), revisar:L.filter(x => x.falla || x.quitado).map(x => x.pregunta || `(${x.agente})`), ultimas:L.slice(-20).filter(x => x.pregunta).map(x => `${x.dia}  ${x.pregunta}`)};
}
export async function junta(B, dias, ahora = Date.now()) {
  const L = []; let cursor;
  do { const r = await B.list({prefix:'consultas/', limit:1000, cursor}); cursor = r.hasMore ? r.cursor : null;
    for (const b of r.blobs) { const edad = (ahora - Date.parse(b.pathname.split('/')[1])) / 864e5; if (edad > VIDA) await B.del(b.pathname); else if (edad <= dias) { const x = await B.get(b.pathname, {access:'private'}); if (x?.statusCode === 200) L.push(JSON.parse(await new Response(x.stream).text())); } }
  } while (cursor);
  return L.sort((a, b) => a.dia < b.dia ? -1 : 1);
}
if (process.argv[1]?.endsWith('consultas.js')) {
  const L = await junta(await import('@vercel/blob'), +process.argv[2] || 30), r = resume(L), nombre = Object.fromEntries(JSON.parse(readFileSync(new URL('../indice/cerebro.json', import.meta.url))).es.map(n => [n.id, n.titulo]));
  const lista = (t, F) => F.length && console.log(`\n${t}\n` + F.slice(0, 15).map(x => Array.isArray(x) ? `  ${x[1]}  ${nombre[x[0]] || x[0]}` : `  · ${x}`).join('\n'));
  console.log(`${r.total} consultas`); lista('Por agente', r.agentes); lista('Proyectos que interesan', r.proyectos); lista('Se repite', r.repetidas); lista('Sin un proyecto que contestara', r.sin_proyecto); lista('Para revisar', r.revisar); lista('Las últimas', r.ultimas);
  if (process.argv.includes('--todo')) for (const x of L) console.log(`\n${x.dia} · ${x.agente} · ${x.pregunta || 'sin texto'}\n${x.respuesta || ''}`);
}
