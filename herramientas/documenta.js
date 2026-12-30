// Mantiene al día docs/como-funciona.md. Tiene dos trabajos:
//  1. Escribe solo lo que se puede sacar del código: el mapa de archivos, qué hace cada uno, los topes y los conteos.
//  2. Cada diagrama hecho a mano dice de qué archivos habla. Si uno cambió desde la última revisión, avisa y las pruebas no pasan.
// node herramientas/documenta.js           escribe lo automático y dice qué diagramas hay que revisar
// node herramientas/documenta.js --visto   los da por revisados. Se usa después de leerlos, no antes.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const RAIZ = new URL('../', import.meta.url), lee = f => readFileSync(new URL(f, RAIZ), 'utf8');
export const DOCS = ['docs/como-funciona.md', 'README.md', 'README.en.md'], GUIA = DOCS[0];
export const ARCHIVOS = ['api', 'lib'].flatMap(d => readdirSync(new URL(d, RAIZ)).filter(f => f.endsWith('.js')).map(f => `${d}/${f}`)).sort();

// En qué parte del mapa va cada archivo. Uno nuevo se agrega aquí; si falta, las pruebas lo dicen
const PARTES = {
  'Puertas de entrada':['api/chat.js', 'api/estado.js', 'api/limpia.js'],
  'Los agentes':['lib/agente.js', 'lib/modos.js', 'lib/analista.js', 'lib/alba.js'],
  'Lo que comparten':['lib/motor.js', 'lib/control.js', 'lib/pase.js', 'lib/registro.js', 'lib/contrato.js', 'lib/verifica.js'],
  'Dónde buscan':['lib/buscar.js', 'lib/datos.js', 'lib/lector.js', 'lib/esquema.js', 'lib/etiquetas.js', 'lib/salud.js', 'lib/urgencias.js']
};
export const sinParte = () => ARCHIVOS.filter(f => !Object.values(PARTES).flat().includes(f));

const clave = f => f.replace(/\W/g, '_'), corto = f => f.split('/')[1];
const usa = f => [...new Set([...lee(f).matchAll(/['"]\.\.?\/(?:lib\/)?([a-z]+\.js)['"]/g)].map(m => `lib/${m[1]}`))].filter(x => ARCHIVOS.includes(x));
const mapa = () => ['```mermaid', 'flowchart LR', '  accTitle: Mapa del código', '  accDescr: Los archivos del servidor en cuatro grupos. Cada flecha va de un archivo al que usa.',
  ...Object.entries(PARTES).flatMap(([n, F], i) => [`  subgraph g${i}["${n}"]`, ...F.filter(f => ARCHIVOS.includes(f)).map(f => `    ${clave(f)}["${corto(f)}"]`), '  end', `  style g${i} fill:transparent,stroke:#888`]),
  ...ARCHIVOS.flatMap(f => usa(f).map(x => `  ${clave(f)} --> ${clave(x)}`)), '```'].join('\n');
const primera = f => { const r = lee(f).split('\n')[0].replace(/^\/\/ /, '').replace(/\|/g, '/').trim(); return /[.:]$/.test(r) ? r.replace(/:$/, '.') : r.slice(0, r.lastIndexOf('. ') + 1) || r; }; // la primera línea de cada archivo dice qué hace
const archivos = () => ['| Archivo | Qué hace |', '| --- | --- |', ...Object.values(PARTES).flat().filter(f => ARCHIVOS.includes(f)).map(f => `| [\`${f}\`](../${f}) | ${primera(f)} |`)].join('\n');
const n = x => x.toLocaleString('en-US');
function topes() {
  const {todos, _, ...A} = JSON.parse(lee('agentes/control.json')), N = {portafolio:'Portafolio', analista:'Lakehouse Analyst', alba:'Dra. Alba', more:'Moré AI'};
  return ['| Agente | Modelo | Cuánto piensa | Vueltas | Por minuto | Por día | Tokens por día |', '| --- | --- | --- | --- | --- | --- | --- |', ...Object.entries(A).map(([k, a]) => `| ${N[k]} | \`${a.modelo}\` | \`${a.esfuerzo}\` | ${a.vueltas} | ${a.persona.por_minuto} | ${a.persona.por_dia} | ${n(a.persona.tokens_por_dia)} |`), '', `Todos los visitantes juntos: ${todos.por_hora} preguntas por hora y ${todos.por_dia} por día.`].join('\n');
}
function conteo() {
  const C = JSON.parse(lee('indice/cerebro.json')).es, V = JSON.parse(lee('indice/visuales.json')), P = C.filter(x => x.tipo === 'proyecto').length;
  return ['| Qué | Cuánto |', '| --- | --- |', `| Notas en cada idioma | ${C.length} |`, `| Proyectos | ${P} |`, `| Enlaces entre notas | ${C.reduce((a, x) => a + (x.enlaces?.length || 0), 0)} |`, `| Dibujos y tablas que el agente puede pedir | ${Object.values(V).reduce((a, x) => a + Object.keys(x).length, 0)} |`, `| Temas con su lista completa | ${JSON.parse(lee('agentes/portafolio/temas.json')).length} |`].join('\n');
}
const AUTO = {mapa, archivos, topes, conteo};
/** El texto de un documento con sus partes automáticas al día. */
export const alDia = t => t.replace(/(<!-- auto:(\w+) -->\n\n?)[\s\S]*?(\n?<!-- \/auto -->)/g, (x, a, k) => { if (!AUTO[k]) throw new Error(`No sé escribir «${k}»`); return `<!-- auto:${k} -->\n\n${AUTO[k]()}\n\n<!-- /auto -->`; });

// El sello es una huella de los archivos. Los comentarios y los espacios no cuentan
const limpio = f => lee(f).split('\n').filter(r => !/^\s*(\/\/|\/?\*)/.test(r)).join('').replace(/\s+/g, '');
export const sello = F => createHash('sha256').update(F.map(limpio).join('|')).digest('hex').slice(0, 10);
const MARCA = /<!-- diagrama: (.+?) \| (\S+?) -->\n+```mermaid\n([\s\S]*?)```/g;
export const diagramas = t => [...t.matchAll(MARCA)].map(m => ({archivos:m[1].split(', '), sello:m[2], texto:m[3], nombre:m[3].match(/accTitle: (.*)/)?.[1] || 'sin nombre'}));
/** Lo que está mal en un documento, en palabras. Vacío si todo va. */
export function revisa(doc) {
  const t = lee(doc), D = diagramas(t), MAL = [], total = (t.replace(/<!-- auto:[\s\S]*?<!-- \/auto -->/g, '').match(/```mermaid/g) || []).length;
  if (alDia(t) !== t) MAL.push(`${doc}: lo automático quedó viejo. Corre node herramientas/documenta.js`);
  if (total !== D.length) MAL.push(`${doc}: hay ${total - D.length} diagrama(s) sin decir de qué archivos hablan`);
  for (const d of D) {
    const faltan = d.archivos.filter(f => !existsSync(new URL(f, RAIZ))); if (faltan.length) { MAL.push(`${doc}, «${d.nombre}»: ya no existe ${faltan.join(', ')}`); continue; }
    if (!/accDescr: /.test(d.texto)) MAL.push(`${doc}, «${d.nombre}»: le falta su descripción para lectores de pantalla`);
    if (sello(d.archivos) !== d.sello) MAL.push(`${doc}, «${d.nombre}»: cambió ${d.archivos.join(' o ')}. Lee el diagrama, corrígelo si hace falta y corre node herramientas/documenta.js --visto`);
  }
  for (const [, f] of t.matchAll(/`((?:api|lib|agentes|herramientas|pruebas|evaluacion|notas|datos|salud|indice)\/[\w./-]*\w)`/g)) if (!existsSync(new URL(f, RAIZ))) MAL.push(`${doc}: nombra ${f}, que no existe`);
  return MAL;
}

if (process.argv[1]?.endsWith('documenta.js')) {
  const visto = process.argv.includes('--visto');
  for (const d of DOCS) { let t = alDia(lee(d)); if (visto) t = t.replace(/<!-- diagrama: (.+?) \| \S+? -->/g, (x, F) => `<!-- diagrama: ${F} | ${sello(F.split(', '))} -->`); if (t !== lee(d)) writeFileSync(new URL(d, RAIZ), t); }
  const MAL = DOCS.flatMap(revisa); console.log(MAL.join('\n') || `Documentación al día: ${DOCS.reduce((a, d) => a + diagramas(lee(d)).length, 0)} diagramas a mano y uno automático`); process.exitCode = MAL.length ? 1 : 0;
}
