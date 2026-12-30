// El analista: tres empresas inventadas, SQL de verdad y permisos en los datos. Sus instrucciones están en agentes/analista.md.
import { readFileSync } from 'node:fs';
import { consulta, describe, tablas } from './datos.js';
import { EMPRESAS, PUESTOS, HOY } from './esquema.js';
import { etiqueta } from './etiquetas.js';
import { frases } from './verifica.js';
import { norma } from './buscar.js';
const TEXTO = readFileSync(new URL('../agentes/analista.md', import.meta.url), 'utf8').trim();
const T = (type, description, mas) => ({type, description, ...mas}), obj = (properties, required = Object.keys(properties)) => ({type:'object', properties, required, additionalProperties:false});
const ESCRIBE = /\b(borra|elimina|cambia|modifica|actualiza|agrega|inserta|sube|baja|delete|drop|update|insert|change|raise)\w*\b/;
const INGLES = /\b(the|of|and|every|with|are|is|sells?|orders|sales|than)\b/i;
const VE = {consulta:'This role can see public columns only.', analista:'This role can see public and internal columns, not the confidential ones.', admin:'This role can see every column.'};

const CUENTA = /^\s*(clientes|pedidos|pacientes|equipos|productos|piezas|citas|estudios|recetas|sucursales|empleados|customers|orders|patients|products|pieces|appointments|prescriptions|branches|employees)\b/i;
// El error clásico: el filtro va en el ON del segundo LEFT JOIN, pero se suma la tabla de en medio, que no quedó filtrada. La consulta corre y la cifra sale inflada.
export const sinFiltrar = sql => {
  const J = [...String(sql).matchAll(/\bLEFT\s+(?:OUTER\s+)?JOIN\s+(\w+)(?:\s+(?:AS\s+)?(?!ON\b)(\w+))?\s+ON\b([\s\S]*?)(?=\b(?:LEFT|INNER|CROSS|JOIN|WHERE|GROUP|ORDER|HAVING|LIMIT|UNION)\b|$)/gi)].map(m => ({tabla:m[1], a:m[2] || m[1], on:m[3]}));
  for (const [i, j] of J.entries()) { if (!new RegExp(`\\b${j.a}\\.\\w+[^=<>]{0,3}(=|<|>|<>|!=|\\bIN\\b|\\bBETWEEN\\b|\\bLIKE\\b)=?\\s*\\(?\\s*['\\d]`, 'i').test(j.on)) continue;
    const m = J.slice(0, i).find(y => new RegExp(`\\b${y.a}\\.`, 'i').test(j.on) && new RegExp(`\\b(SUM|COUNT|AVG|TOTAL)\\(\\s*(DISTINCT\\s+)?(?!CASE\\b)[^()]*\\b${y.a}\\.`, 'i').test(sql)); if (m) return {suma:m.tabla, filtro:j.tabla}; }
  return null; };
// «En total» es la suma de todos los renglones. La de los primeros k solo vale si la frase dice que son k
const NUM = ['', '', 'dos|two', 'tres|three', 'cuatro|four', 'cinco|five', 'seis|six', 'siete|seven', 'ocho|eight', 'nueve|nine', 'diez|ten'];
const totalCorto = (v, tol, antes, luego, consultas) => {
  if (!/^[^.;:\n]{0,45}\b(en|in) total\b/i.test(luego) && !/\b((en|in) total,?( son| hay| suman)?|total (es de|de|es|of|is))\W{0,4}$/i.test(antes)) return false;
  const cerca = x => Math.abs(x - v) <= tol, C = consultas.flatMap(c => c.cols.map((_, i) => c.filas.map(f => f[i]).filter(x => typeof x === 'number'))).filter(c => c.length);
  if (consultas.some(c => cerca(c.filas.length)) || C.some(c => c.some(cerca) || cerca(c.reduce((a, b) => a + b, 0)))) return false;
  const frase = antes.split(/[.\n]/).at(-1) + ' ' + luego.split(/[.\n]/)[0]; return C.some(c => { let s = 0; return c.some((x, i) => { s += x; const k = i + 1; return k > 1 && cerca(s) && !new RegExp(`\\b(${k}${NUM[k] ? '|' + NUM[k] : ''})\\b`, 'i').test(frase); }); }); };
/** Comprueba que cada cifra del texto salga de las filas: tal cual, redondeada, o como suma, diferencia, porcentaje o proporción de ellas. */
export function cifrasMal(texto, consultas, permitido = '') {
  const cols = consultas.flatMap(c => c.cols.map((_, i) => c.filas.map(f => f[i]).filter(v => typeof v === 'number').slice(0, 60))), S = [], P = [];
  for (const c of cols) if (c.length) { const suma = c.reduce((a, b) => a + b, 0); S.push(...c, suma, suma / c.length); for (const a of c) { if (suma) P.push(100 * a / suma); for (const b of c) if (a !== b) { S.push(a - b); if (b) P.push(100 * a / b, 100 * (a - b) / b, a / b); } } let acumula = 0; for (const a of c) { acumula += a; S.push(acumula); if (suma) P.push(100 * acumula / suma); } }
  // Entre columnas de un mismo renglón también se puede restar y dividir
  for (const q of consultas) for (const f of q.filas.slice(0, 60)) { const n = f.filter(v => typeof v === 'number'); for (const a of n) for (const b of n) if (a !== b && b) { S.push(a - b); P.push(100 * a / b, 100 * (a - b) / b, a / b); } }
  S.push(...consultas.map(c => c.filas.length));
  const suelto = new Set([...String(permitido).matchAll(/\d+(?:[.,]\d+)*/g)].map(m => +m[0].replace(/,/g, ''))), textos = consultas.flatMap(c => c.filas.flat()).filter(v => typeof v === 'string').join(' '), mal = [];
  const limpio = texto.replace(/\d{4}-\d\d(-\d\d)?/g, ' ');
  for (const m of limpio.matchAll(/(\d+(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)\s*(%|millones|mill[oó]n|million|mil\b|thousand|M\b|K\b|k\b)?/g)) {
    const n = +m[1].replace(/,/g, ''), por = m[2] === '%', x = /^(mill|M$)/.test(m[2] || '') ? 1e6 : /^(mil$|thousand|K$|k$)/.test(m[2] || '') ? 1e3 : 1, dec = (m[1].split('.')[1] || '').length, tol = Math.max(.51 * 10 ** -dec * x, por ? .06 : 0);
    const cuenta = CUENTA.test(limpio.slice(m.index + m[0].length, m.index + m[0].length + 24)); // «12 clientes» sí se revisa; «12 meses» no
    if (!por && x === 1 && !dec && (n <= 31 && !(cuenta && n > 3) || n >= 2020 && n <= 2030)) continue;
    if (suelto.has(n) || textos.includes(m[1])) continue;
    const v = n * x, ok = (por || dec || n < 1000 ? [...P, ...S] : S).some(s => Math.abs(Math.abs(s) - v) <= tol); if (!ok || (!por && totalCorto(v, tol, limpio.slice(0, m.index), limpio.slice(m.index + m[0].length), consultas))) mal.push(m[0].trim());
  }
  return [...new Set(mal)];
}

// Las claves internas (product_id, paciente_id) sirven para agrupar, no para leer: no salen en la tabla si queda otra columna que diga quién es
const sinClaves = (cols, filas) => { const van = cols.map((c, i) => i).filter(i => !/(^|_)id$/i.test(cols[i])); return van.length < 2 || van.length === cols.length ? {cols, filas} : {cols:van.map(i => cols[i]), filas:filas.map(f => van.map(i => f[i]))}; };

// Lo que la IA le contesta al revisor, no a la persona
const INTERNO = /\b(reescrib|mi razonamiento|mensaje anterior|revision interna|no se envio|rewrit|my reasoning|previous message|was not sent|as requested, here)/;
// Un encabezado como total_recetas se lee «Total recetas»
const conTitulos = x => ({...x, cols:x.cols.map(c => /_/.test(c) || /^[a-zñ]/.test(c) ? (y => y[0].toUpperCase() + y.slice(1))(c.replace(/_+/g, ' ').trim() || c) : c)});
const AVISA = /confidencial|intern[oa]|restringid|permiso|confidential|internal|restricted|not visible|administra/;
// Lo que se pide y el puesto no puede ver: hay que decirlo aunque la IA nunca intente leer la columna
const RESERVADO = [[/padecimiento|enfermedad|diagnostic|historial clinico|condiciones cronicas|\bcie ?-?10|illness|disease|diagnos|medical (history|condition)/, 'c', ['health conditions','los padecimientos'], ['farmacia', 'clinica']],
  [/\bsueldo|\bsalario|\bnomina|cuanto ganan? |salar(y|ies)|payroll/, 'c', ['salaries','los sueldos'], ['retail', 'clinica']], [/\bmargen|\butilidad(es)?\b|\bmargins?\b|\bprofit/, 'c', ['costs and margins','los costos y márgenes'], ['retail', 'farmacia', 'clinica']], [/\bcorreos?\b|\btelefonos?\b|\bemails?\b|\bphones?\b/, 'i', ['contact details','los datos de contacto'], ['retail']]];
export const reservado = (empresa, puesto, pregunta) => { const q = norma(pregunta); return RESERVADO.filter(([r, nivel, , E]) => E.includes(empresa) && r.test(q) && !PUESTOS[puesto].ve.includes(nivel)).map(x => ({nivel:x[1], que:x[2]})); };

export const analista = b => {
  const E = EMPRESAS[b.empresa], P = PUESTOS[b.puesto], l = b.idioma, hechas = [], negadas = new Set(), ultima = norma(b.historia.filter(m => m.role === 'user').at(-1)?.content || ''), pregunta = b.historia.filter(m => m.role === 'user').map(m => m.content).join(' ');
  const sinSigue = t => (l ? t.replace(/(\d),(\d{1,2})(?=\s?(?:%|millones|mill[oó]n|mil\b))/g, '$1.$2') : t).replace(/^\s*@@.*$/gm, '').trim(), sigue = t => (t.match(/^\s*@@\s*(.+)$/m)?.[1] || '').split('|').map(x => x.trim()).filter(x => x.length > 6 && x.length < 90).slice(0, 2);
  const malas = t => cifrasMal(sinSigue(t), hechas, pregunta + ' ' + hechas.map(c => c.sql).join(' '));
  // La tabla que se ve es la última consulta, salvo que la respuesta no use nada de ella (una comprobación de un renglón)
  const laTabla = t => { const N = new Set([...sinSigue(t).matchAll(/\d+(?:[.,]\d+)*/g)].map(m => +m[0].replace(/,/g, '')).filter(n => n > 3)), usa = c => new Set(c.filas.flat().filter(v => typeof v === 'number' && N.has(v))).size, u = hechas.at(-1); if (!u || usa(u) || u.filas.length > 1) return u; const o = hechas.filter(c => c.filas.length > 1).sort((a, b) => usa(b) - usa(a))[0]; return o && usa(o) ? o : u; };
  const datos = {idioma:l ? 'Mexican Spanish, informal "tú", plain words' : 'plain, natural English', empresa:E.t[l], que:E.que[l], moneda:E.moneda, hoy:HOY, persona:P.quien?.[l] || 'a colleague', puesto:P.t[l], ve:VE[b.puesto], tablas:tablas(b.empresa, l), lengua:l ? 'Spanish' : 'English', alias:l ? '"Producto", "Ventas (USD)", "Pacientes"' : '"Product", "Sales (USD)", "Patients"'};
  // Si aun así no lo dijo, el aviso lo pone el código y su hallazgo pasa a ser el primer renglón
  const aviso = t => { const [x] = reservado(b.empresa, b.puesto, ultima); const n = norma(t); if (!x || (/confiden[ct]ial|intern[oa]|internal/.test(n) && /\belena\b/.test(n))) return t; const c = x.nivel === 'c', q = x.que[l][0].toUpperCase() + x.que[l].slice(1);
    const dice = `@ ${l ? `No te puedo mostrar ${x.que[1]}: son ${c ? 'confidenciales y solo los ve Elena' : 'internos y los ven Diego y Elena'}` : `${q} are ${c ? 'confidential: only Elena can see them' : 'internal: Diego and Elena can see them'}`}`, R = t.split('\n'), h = R.findIndex(y => /^\s*@(?!@)/.test(y));
    // Si su primer renglón ya era una negativa, se cambia por esta y se quitan los renglones que la explican a medias
    if (h >= 0 && AVISA.test(norma(R[h]))) return [dice, ...R.slice(h + 1).filter(y => !/^\s*[-•]/.test(y) || !AVISA.test(norma(y)))].join('\n');
    return `${dice}\n${t.replace(/^\s*@(?!@) */m, l ? '- Lo que sí puedes ver: ' : '- What you can see: ')}`; };
  return {vivo:false, system:TEXTO.replace(/\{\{(\w+)\}\}/g, (_, k) => datos[k]),
    tools:[{name:'ver_tabla', description:'Shows the columns of one table: name, type and meaning, plus the columns this role cannot see.', input_schema:obj({tabla:T('string', 'table name', {enum:Object.keys(E.tablas)})})},
      {name:'consultar', description:'Runs one read-only SQLite SELECT and returns up to 200 rows. The database itself denies columns the role cannot see.', input_schema:obj({sql:T('string', 'a single SELECT (WITH is allowed)')})}],
    corre:async (n, x) => {
      if (n === 'ver_tabla') { const r = describe(b.empresa, b.puesto, x.tabla, l); return {r:JSON.stringify(r), mal:!!r.error, paso:r.error ? null : {k:'tabla', tabla:x.tabla, n:r.columnas.length, ocultas:r.sin_permiso.length}}; }
      const f = sinFiltrar(x.sql); if (f) return {mal:true, r:`This would inflate the figures: the condition on ${f.filtro} is in the ON of a LEFT JOIN, so ${f.suma} rows outside it are still added up. Join ${f.suma} with ${f.filtro} and filter them in a subquery first, group there, and then LEFT JOIN that result.`, paso:null};
      const r = await consulta(b.empresa, b.puesto, x.sql);
      if (r.negada) negadas.add(`${r.negada.tabla}.${r.negada.columna}`); if (r.negada) return {mal:true, r:`Permission denied by the database: ${r.negada.tabla}.${r.negada.columna} is not visible for the role ${P.t[0]}.`, paso:{k:'negada', sql:r.sql, col:`${r.negada.tabla}.${r.negada.columna}`}};
      if (r.error) return {mal:true, r:r.error, paso:{k:'error', sql:r.sql || ''}};
      r.filas = r.filas.map(f => f.map(v => typeof v === 'string' ? etiqueta(v, l) : v)); hechas.push(r);
      return {r:JSON.stringify({columnas:r.cols, filas:r.filas.slice(0, 60), total_de_filas:r.filas.length, ...(r.mas ? {aviso:'there are more than 200 rows'} : {}), ...(r.filas.length ? {} : {aviso:'No rows. Loosen the filter or check which values exist before you answer.'})}), paso:{k:'sql', sql:r.sql, n:r.filas.length}};
    },
    revisa(t) {
      if (!sinSigue(t)) return 'It is empty.'; if (INTERNO.test(norma(t))) return 'It talks about your own writing. The person only wants the answer.';
      const n = norma(sinSigue(t));
      if (!hechas.length && !negadas.size && !/^\W*(hola|buen[oa]s|hi|hello|hey|gracias|thanks|quien eres|que (puedes|sabes) hacer|ayuda|help|what can you)/.test(ultima) && !ESCRIBE.test(ultima)) return 'You have not queried the data yet. Run a query and answer with its rows.';
      if (negadas.size && !AVISA.test(n)) return `The database denied ${[...negadas].join(', ')} for this role. Say in the first line what is restricted and which role sees it.`;
      const pide = reservado(b.empresa, b.puesto, ultima); if (pide.length && !AVISA.test(n)) return `They asked for ${pide.map(x => x.que[0]).join(' and ')}, which this role cannot see. Say in the first line that it is confidential or internal and which role sees it, then give the closest thing this role can see.`;
      const m = malas(t); if (m.length) return `These figures do not come from the rows: ${m.slice(0, 5).join(', ')}. Use only figures from the rows, or simple differences and shares of them.`;
      if (hechas.length && !/^\s*@ /.test(t)) return 'The first line must be "@ " and the finding.';
      if (l && INGLES.test(t.match(/^\s*@.*$/m)?.[0] || '')) return 'The first line is not in Spanish. Write everything in Mexican Spanish.'; return null;
    },
    // Si después de rehacerla todavía trae una cifra sin fuente, se quita esa frase y se conserva lo demás
    rescata(t) { const mal = f => malas(f).length || INTERNO.test(norma(f)), L = t.split('\n').map(r => /^\s*@@/.test(r) || !mal(r) ? r : /^\s*@/.test(r) ? '' : frases(r).filter(f => !mal(f)).join(' ').replace(/^(lo que s[ií] tienes|what you do have):\s*(.)/i, (_, a, x) => x.toUpperCase())).filter(r => r.replace(/^\s*[-•]\s*/, '').trim());
      // Sin titular, sube la primera frase
      if (hechas.length && L.length && !L.some(r => /^\s*@(?!@)/.test(r))) { const [f, ...mas] = frases(L[0].replace(/^\s*[-•]\s*/, '')); L.splice(0, 1, '@ ' + f.replace(/\*\*/g, ''), ...(mas.length ? ['- ' + mas.join(' ')] : [])); }
      return L.some(r => !/^\s*@/.test(r)) || (hechas.length && L.length) ? L.join('\n') : null; },
    limpia:t => aviso(sinSigue(t)).replace(/^\s*[-•]\s+(?=\d+[.)] )/gm, ''),
    alFin(t) { const u = laTabla(t), n = [...sinSigue(t).matchAll(/\d+(?:[.,]\d+)*/g)].length; return {...(u?.filas.length ? {tabla:{...conTitulos(sinClaves(u.cols, u.filas.slice(0, 100))), sql:u.sql}} : {}), sigue:sigue(t), revision:{cifras:n, consultas:hechas.length}, ...(negadas.size || reservado(b.empresa, b.puesto, ultima).length || /confidencial|confidential|dato interno|son internos|is internal/i.test(t) ? {candado:true} : {})}; }};
};
