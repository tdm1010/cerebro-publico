// El agente del portafolio. Junta en cada pregunta lo que la IA necesita, como capas:
//   1. Fijo, igual para todos (se guarda en caché): agentes/portafolio/*.md, lo que sabe de Tomás y el índice de todos sus proyectos.
//   2. De esta plática: los apuntes firmados de lo que ya contestó.
//   3. De esta pregunta: las notas completas que más se le parecen. Si necesita otras, las abre con sus dos herramientas.
// Las herramientas solo leen notas públicas. No hay ninguna que escriba, navegue o vea otras pláticas.
import { readFileSync } from 'node:fs';
import { buscador, norma } from './buscar.js';
import { lector, VERSION } from './contrato.js';
import { revisor } from './verifica.js';
import { apunta, firma, vale } from './pase.js';

const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), LEN = ['en', 'es'];
const CEREBRO = JSON.parse(lee('indice/cerebro.json')), VISUALES = JSON.parse(lee('indice/visuales.json'));
const REGLAS = ['1-identidad', '2-verdad', '3-tono', '4-respuesta'].map(f => lee(`agentes/portafolio/${f}.md`).trim()).join('\n\n'), EJEMPLOS = LEN.map(l => lee(`agentes/portafolio/5-ejemplos.${l}.md`).trim());
const NOTA = LEN.map(l => new Map(CEREBRO[l].map(n => [n.id, n]))), BUSCA = LEN.map(l => buscador(CEREBRO[l], {titulo:5, resumen:3, claves:3, id:3, texto:1}));
// De qué proyecto habla un punto de una lista: el que comparte al menos dos palabras de su título
const palabras = t => new Set(norma(t).split(/[^a-z0-9]+/).filter(w => w.length > 3 || /^(ia|ai|ml|llm|rag|api|qa)$/.test(w))), TITULOS = LEN.map(l => CEREBRO[l].filter(n => n.tipo === 'proyecto').map(n => [n.id, palabras(n.titulo)]));
const cual = (t, i) => { const W = palabras(t), R = TITULOS[i].map(([id, T]) => [id, [...T].filter(w => W.has(w)).length, T.size]).sort((a, b) => b[1] - a[1] || a[2] - b[2]), [x, y] = R; return x[1] > 1 && (x[1] > y[1] || x[2] < y[2]) ? x[0] : null; }; // si dos se parecen igual, no se adivina
const FRASES = LEN.map(l => CEREBRO[l].flatMap(n => (n.claves || '').split(', ').map(norma).filter(f => f.includes(' ')).map(f => [f, n.id])).sort((a, b) => b[0].length - a[0].length));
const plano = q => ` ${norma(q).replace(/[^a-z0-9]+/g, ' ')} `;
const porFrase = (q, i) => { const n = plano(q); return [...new Set(FRASES[i].filter(([f]) => n.includes(` ${f} `)).map(x => x[1]))].slice(0, 2); };

// Los temas por los que más preguntan, con TODOS sus proyectos (agentes/portafolio/temas.json), y las herramientas, que se buscan en las notas.
// Así una lista sale completa siempre y no depende de lo que la IA alcance a recordar.
const IDS = new Set(CEREBRO[LEN[0]].filter(n => n.tipo === 'proyecto').map(n => n.id));
const TEMAS = JSON.parse(lee('agentes/portafolio/temas.json')).map(t => ({...t, re:new RegExp(` (${t.palabras}) `)}));
const propio = n => plano(n.texto.split('\n').filter(r => !/^\s*- .*\([a-z0-9-]+\)\s*$/.test(r) || !IDS.has(r.match(/\(([a-z0-9-]+)\)\s*$/)[1])).join('\n')); // lo que la nota dice de sí misma, sin los proyectos que solo enlaza
const TECNICAS = LEN.map(l => { const L = CEREBRO[l].filter(n => n.tipo === 'proyecto'), T = new Set(L.flatMap(n => (n.texto.match(/\n## (?:Herramientas|Tools)\n([^\n]*)/)?.[1] || '').split(' · ')).map(t => plano(t).trim().replace(/^(amazon|aws|azure|apache) /, '')).filter(t => t.length > 2 && !['aws', 'sql', 'python', 'rag', 'data quality', 'data architecture'].includes(t))); return [...T].map(t => ({tema:t, re:new RegExp(` ${t} `), proyectos:L.filter(n => propio(n).includes(` ${t} `)).map(n => n.id)})); });
const LISTA = / (compar\w* (?:entre |todos |all )?(?:tus|sus|los|las|your|his|the)|que|cual|cuales|cuantos|cuantas|tipos?|clases|ejemplos?|lista|todos|todas|hablame de|cuentame de|experiencia|ha hecho|has hecho|ha trabajado|has trabajado|sabe de|what|which|how many|kinds?|types?|examples?|list|all|tell me about|experience|has he|have you|done|work) /;
/** De qué tema piden una lista. Si caben dos («agentes en salud»), los proyectos que están en los dos; si no hay, el tema más chico. */
export function tema(q, i) {
  const n = plano(q); if (!LISTA.test(n) || / (como funciona|como esta construid\w*|how does|por que|why|(que|what) (hace|hacia|decidio|paso|pasa|logro|does|did|happens|happened) (el|la|si|su|the|it|its|if)) /.test(n)) return null;
  const T = [...TEMAS, ...TECNICAS[i]].filter(t => t.re.test(n) && t.proyectos.length).sort((a, b) => a.proyectos.length - b.proyectos.length); if (!T.length) return null;
  const ambos = T[0].proyectos.filter(id => T.every(t => t.proyectos.includes(id))); return {tema:(ambos.length ? T : [T[0]]).map(t => t.tema).join(' + '), proyectos:ambos.length ? ambos : T[0].proyectos};
}

const esProyecto = id => NOTA[1].get(id)?.tipo === 'proyecto';
const sinEnlaces = t => t.replace(/\n## (?:Ver también|See also)\n[\s\S]*?(?=\n## |$)/, '').replace(/\n+(?:Ver también|See also):\n[\s\S]*$/, '').trim();
const seccion = (t, ...N) => { for (const n of N) { const m = t.match(new RegExp(`(?:^|\\n)## ${n}\\n([\\s\\S]*?)(?=\\n## |$)`)); if (m) return m[1].trim(); } return ''; };
const nota = (id, i) => { const n = NOTA[i].get(id); return `<nota id="${id}" titulo="${n.titulo}">\n${sinEnlaces(n.texto)}\n</nota>`; };

// Estos los tiene casi todo proyecto y las reglas ya dicen para qué sirven
const COMUNES = new Set(['arquitectura', 'ficha', 'decisiones', 'problemas']);
/** Un proyecto en el índice: qué es, qué se consiguió, sus cifras y lo que se puede dibujar. */
const renglon = (n, i) => {
  const s = (...N) => seccion(n.texto, ...N).replace(/\n- /g, '; ').replace(/^- |\*\*/g, '').replace(/\n+/g, ' '), v = VISUALES[n.id] || {}, L = Object.keys(v);
  const f = Object.fromEntries([...s('Ficha', 'Project facts').matchAll(/(?:^|; )(Mercado|Market|Tipo de trabajo|Type of work): (.*?)(?=; [A-ZÁÉ][^:;]{2,24}: |$)/g)].map(m => [m[1], m[2]])), q = [f.Mercado || f.Market, f['Tipo de trabajo'] || f['Type of work']].filter(Boolean).join(' · ');
  return [`${n.id} · ${n.titulo}`, q && `  ${q}`, `  ${s('Qué es', 'What it is')}`, `  ${i ? 'Resultado' : 'Result'}: ${s('Resultado', 'Result')}`, s('Números', 'Numbers') && `  ${i ? 'Cifras' : 'Numbers'}: ${s('Números', 'Numbers')}`,
    s('Herramientas', 'Tools') && `  ${i ? 'Con' : 'With'}: ${s('Herramientas', 'Tools')}`, L.length && `  @visual: ${L.map(k => COMUNES.has(k) ? k : `${k} (${v[k][i]})`).join(' · ')}`].filter(Boolean).join('\n');
};
const etapa = (id, i) => { const t = NOTA[i].get(id).texto; return t.match(/\n- \*?\*?(?:Tipo de trabajo|Type of work)\*?\*?: ([^\n]*)/)?.[1] || ''; };
const SOBRE = LEN.map((l, i) => CEREBRO[l].filter(n => !['proyecto', 'area', 'demo'].includes(n.tipo)).map(n => nota(n.id, i)).join('\n')), INDICE = LEN.map((l, i) => CEREBRO[l].filter(n => n.tipo === 'proyecto').map(n => renglon(n, i)).join('\n\n'));
const FIJO = LEN.map((_, i) => `${REGLAS}\n\n# Idioma\nEscribe todo en ${i ? 'español de México, con palabras sencillas y de tú a quien pregunta' : 'English: plain and direct. Tomás is «he». The rules above are in Spanish, but every word the visitor reads is in English'}. Los nombres de las piezas (@de, @visual…) no cambian.\n\n# Respuestas modelo\nMira cómo cada una contesta lo que se preguntó y nada más. No las copies ni sigas siempre la misma forma.\n\n${EJEMPLOS[i]}\n\n<sobre_mi>\n${SOBRE[i]}\n</sobre_mi>\n\n<proyectos>\nTodos los proyectos de Tomás, en corto. Para contar uno con detalle usa su nota completa.\n\n${INDICE[i]}\n</proyectos>`);
export const huella = () => FIJO.map(t => t.length);

const HERRAMIENTAS = [
  {name:'leer_notas', description:'Abre notas completas de los proyectos por su id. Úsala solo si vas a contar con detalle un proyecto cuya nota no te dieron ya en <notas>. Pide juntas todas las que necesites.', input_schema:{type:'object', properties:{ids:{type:'array', items:{type:'string'}, description:'De 1 a 4 ids de <proyectos>'}}, required:['ids'], additionalProperties:false}},
  {name:'buscar', description:'Busca palabras dentro de todas las notas y regresa los renglones donde salen. Úsala si preguntan por una herramienta, una técnica o un detalle que no ves en lo que ya tienes.', input_schema:{type:'object', properties:{palabras:{type:'string', description:'De 1 a 6 palabras'}}, required:['palabras'], additionalProperties:false}}
];

const recorta = (x, n) => typeof x === 'string' ? x.replace(/[<>]/g, ' ').replace(/^\s*@/gm, '').slice(0, n).trim() : '';

/** Lo que manda la página: {modo:'agente', idioma, pregunta, nota, platica:[{q, a, f}]}. Los apuntes sin firma válida no cuentan. */
export function armaAgente(b) {
  const i = b.idioma === 1 ? 1 : 0, q = recorta(b.pregunta, 600); if (!q) return null;
  const antes = (Array.isArray(b.platica) ? b.platica : []).slice(-8).filter(x => x && typeof x.q === 'string').map(x => ({q:recorta(x.q, 300), a:x.a && typeof x.a === 'object' && vale(x.q, x.a, x.f) ? x.a : null}));
  const buenos = antes.filter(x => x.a), ultimo = buenos.at(-1)?.a, vistos = [...new Set(buenos.flatMap(x => x.a.v))], salieron = [...new Set(buenos.flatMap(x => [x.a.de, ...x.a.p]).filter(Boolean))];
  const pedida = typeof b.nota === 'string' && NOTA[i].has(b.nota) ? b.nota : null, sigue = pedida ? null : ultimo?.de || null;
  // Las notas que se ponen a la mano: la que tocaron, la de la que venían hablando y las que más se parecen
  const L = BUSCA[i](q, 4).map(x => x.doc.id); if (q.split(/\s+/).length < 6 && antes.length) L.push(...BUSCA[i](antes.at(-1).q, 2).map(x => x.doc.id));
  // De una nota sobre mí o una idea se toman los proyectos que menciona
  const afines = id => { const n = NOTA[i].get(id); return ['proyecto', 'demo'].includes(n.tipo) ? [id] : n.enlaces.filter(esProyecto).slice(0, 3); };
  const mano = [...new Set([pedida, sigue, ...[...porFrase(q, i), ...L].flatMap(afines)])].filter(id => id && NOTA[i].has(id)), abiertas = new Set(mano.filter(id => ['proyecto', 'demo'].includes(NOTA[i].get(id).tipo)).slice(0, 5));
  let leido = FIJO[i] + [...abiertas].map(id => NOTA[i].get(id).texto).join('\n');

  const lista = pedida ? null : tema(q, i);
  // Los proyectos que se parecen a la pregunta, muchos y en corto, para que en una lista no se quede ninguno fuera
  const parecidos = [...new Set([...BUSCA[i](q, 16).map(x => x.doc), ...(antes.length && q.split(/\s+/).length < 6 ? BUSCA[i](antes.at(-1).q, 8).map(x => x.doc) : [])].flatMap(n => n.tipo === 'proyecto' ? [n.id] : n.tipo === 'area' ? n.enlaces.filter(esProyecto) : []))].slice(0, 20).map(id => `${id} · ${NOTA[i].get(id).titulo}`);

  const platica = antes.length ? `<platica>\n${antes.map((x, k) => `Preguntó: ${x.q}${x.a ? `\nContestaste${x.a.de ? ` sobre ${x.a.de}` : ''}: ${k >= antes.length - 2 ? x.a.t : x.a.t.split('\n')[0]}` : ''}`).join('\n\n')}\n${vistos.length ? `Visuales que ya salieron: ${vistos.join(', ')}\n` : ''}${salieron.length ? `Proyectos que ya salieron: ${salieron.join(', ')}\n` : ''}</platica>\n\n` : '';
  const pista = pedida && esProyecto(pedida) ? `Quien pregunta acaba de tocar ${pedida}: la respuesta es sobre ese proyecto.${salieron.includes(pedida) ? '' : ' Es la primera vez que lo ve.'}` : sigue ? `Venían hablando de ${sigue}. Si la pregunta no nombra otra cosa, es sobre eso, y no repitas lo que ya contaste.` : '';
  const mensaje = `${platica}<notas>\n${[...abiertas].map(id => nota(id, i)).join('\n')}\n</notas>\n\n${lista ? `<tema nombre="${lista.tema}" total="${lista.proyectos.length}" disenos="${lista.proyectos.filter(id => /^(diseño|propuesta) de arquitectura|^architecture (design|proposal)/i.test(etapa(id, i))).length}">\n${lista.proyectos.map(id => `${id} · ${NOTA[i].get(id).titulo} · ${etapa(id, i)}`).join('\n')}\n</tema>\n\n` : parecidos.length ? `<parecidos>\n${parecidos.join('\n')}\n</parecidos>\n\n` : ''}${pista ? `<pista>${pista}</pista>\n\n` : ''}<pregunta_del_visitante>\n${q}\n</pregunta_del_visitante>\n\n¿Qué quiere saber? Contéstalo desde la primera frase, ${i ? 'en español' : 'in English'}. Empieza con el renglón @de.`;

  const corre = (nombre, x) => {
    if (nombre === 'leer_notas') {
      const ids = x.ids.filter(id => NOTA[i].has(id)).slice(0, 4), nuevas = ids.filter(id => !abiertas.has(id)); if (!ids.length) return {r:'Ninguno de esos ids existe. Usa los de <proyectos>.', mal:true};
      nuevas.forEach(id => { abiertas.add(id); leido += '\n' + NOTA[i].get(id).texto; }); return {r:nuevas.map(id => nota(id, i)).join('\n') || 'Esas notas ya las tienes.', paso:{k:'lee', ids}};
    }
    const p = recorta(x.palabras, 80), W = norma(p).split(/[^a-z0-9+#]+/).filter(w => w.length > 2), R = BUSCA[i](p, 6).map(({doc}) => { const H = doc.texto.split('\n').filter(r => { const n = norma(r); return W.some(w => n.includes(w)); }).slice(0, 4); return H.length ? `${doc.id} · ${doc.titulo}\n${H.map(h => '  ' + h.trim().slice(0, 400)).join('\n')}` : ''; }).filter(Boolean);
    leido += '\n' + R.join('\n'); return {r:R.join('\n\n') || 'No sale en ninguna nota: no lo has hecho o no lo has contado.', paso:{k:'busca', q:p}};
  };

  // Las piezas se revisan una por una y salen en cuanto están bien
  const pideVer = /otra vez|de nuevo|mu[eé]stra|ens[eé][ñn]a|\bver\b|arquitectura|diagrama|\bshow\b|again|\bsee\b|architecture|diagram/i.test(q);
  // Solo si preguntan por el estado o los resultados se habla de lo que no llegó a producción
  const pideEtapa = /producci[oó]n|production|\ben uso\b|\bin use\b|\blive\b|se (us[aóo]|usan)(?![a-z])|\b(lo|la) usan|\b(customers|clients|people|anyone) (really |actually )?use|implement|en qu[eé] (qued|termin)|c[oó]mo termin|qu[eé] pas[oó] con|how did .* end|what happened|status|resultados?\b|results?\b|midi[oó]|medici[oó]n|measur/i.test(q) || (/constru|built/i.test(q) && !/c[oó]mo|\bhow\b|qu[eé] ha|\bwhat has\b/i.test(q));
  // Quien pregunta cómo funciona o cómo está construido un proyecto ve su arquitectura, aunque la IA no la haya puesto
  const pideComo = /c[oó]mo (funciona|trabaja el|opera|est[aá] (construid|hech|armad)|(lo|la) (constru|hic|arm))|how (does|do|did|is|was)\b.*\b(work|built|build|made)|arquitectura|architecture|diagram/i.test(q);
  const respuesta = alSalir => {
    let P = [], R, l; const DICE = new Set(['parte', 'tabla', 'visual', 'proyectos']);
    const nuevo = () => { P = []; R = revisor({proyecto:esProyecto, cual:n => cual(n, i), nota:id => NOTA[i].get(id)?.texto, visual:(id, v) => !!v && Object.hasOwn(VISUALES, id) && Object.hasOwn(VISUALES[id], v), get leido() { return leido; }, vistos, pideVer, pideEtapa, hechas:[...antes.map(x => x.q), q]}); l = lector(p => { const x = R.revisa(p); if (x && (['parte', 'visual'].includes(x.k) || !P.some(y => y.k === x.k))) { P.push(x); alSalir({p:x}); } }); };
    nuevo(); return {
      recibe:t => l.recibe(t), borra() { const habia = P.length; nuevo(); if (habia) alSalir({borra:1}); },
      termina() { l.termina(); const de = P.find(p => p.k === 'de')?.id; if (pideComo && de && P.some(p => p.k === 'parte') && !P.some(p => p.k === 'visual') && !vistos.includes(`${de}:arquitectura`) && VISUALES[de]?.arquitectura) { const x = R.revisa({k:'visual', id:de, v:'arquitectura'}); if (x) { P.push(x); alSalir({p:x}); } } return P; }, get quitado() { return R.quitado; }, cuenta:() => ({cifras:R.cifras, quitadas:R.quitado.filter(x => !/ya salió/.test(x[1])).length, notas:abiertas.size}),
      // Si no quedó nada que leer, se le pide una vez que la rehaga
      falta() { l.termina(); if (P.some(p => DICE.has(p.k))) return null; return `No quedó respuesta: faltó el texto o traía algo que no está en tus notas${R.quitado.length ? ` (${R.quitado.map(x => x[1]).slice(0, 3).join(', ')})` : ''}. Escríbela completa otra vez, empezando con @de y luego el texto.`; },
      apunte() { const a = apunta(P); return {v:VERSION, a, f:firma(b.pregunta, a)}; }
    };
  };
  return {modo:'agente', idioma:i, ids:[...abiertas], vivo:true, tools:HERRAMIENTAS, corre, system:FIJO[i], mensajes:[{role:'user', content:mensaje}], respuesta};
}
