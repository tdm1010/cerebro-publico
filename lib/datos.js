// Lo que el analista puede hacer con los datos: ver una tabla y consultar. Cada consulta tiene tiempo máximo.
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { EMPRESAS, PUESTOS, puedeVer } from './esquema.js';

const TIEMPO = 6000; let hijo = null, n = 0; const espera = new Map();
const suelta = () => { for (const f of espera.values()) f({error:'La consulta tardó demasiado. Usa menos filas o junta las tablas por su número.'}); espera.clear(); hijo?.kill('SIGKILL'); hijo = null; };
const lector = () => { if (hijo?.connected) return hijo; const h = fork(fileURLToPath(new URL('./lector.js', import.meta.url)), [], {env:{LECTOR:'1', PATH:process.env.PATH}, execArgv:['--no-warnings', '--max-old-space-size=384'], stdio:['ignore', 'ignore', 'ignore', 'ipc']}); h.on('message', m => { espera.get(m.id)?.(m.r); espera.delete(m.id); }); h.on('exit', () => { if (hijo === h) suelta(); }); h.on('error', () => {}); h.unref(); h.channel?.unref(); return hijo = h; };
export const cierra = () => { hijo?.kill('SIGKILL'); hijo = null; };

const quita = s => s.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/--[^\n]*/g, ' ').trim().replace(/;\s*$/, '');
export async function consulta(empresa, puesto, sql) {
  if (!Object.hasOwn(EMPRESAS, empresa) || !Object.hasOwn(PUESTOS, puesto)) return {error:'Empresa o puesto desconocido.'};
  const q = quita(String(sql || '')); if (!q || q.length > 4000) return {error:'La consulta está vacía o es demasiado larga.'};
  if (!/^(select|with)\b/i.test(q)) return {error:'Solo se puede leer: usa SELECT.'};
  if (q.replace(/'(?:[^']|'')*'/g, '').includes(';')) return {error:'Una sola consulta a la vez.'};
  const id = ++n; return new Promise(ok => { const t = setTimeout(suelta, TIEMPO); espera.set(id, r => { clearTimeout(t); ok({...r, sql:q}); }); try { lector().send({id, empresa, puesto, sql:q}); } catch { suelta(); } }); }

const NIVEL = {p:['public','pública'], i:['internal','interna'], c:['confidential','confidencial']};
// Las columnas que el puesto no ve se nombran como confidenciales, sin valores: así la IA lo explica sin intentarlo
export function describe(empresa, puesto, tabla, l = 1) { const t = EMPRESAS[empresa]?.tablas[tabla]; if (!t) return {error:`No existe la tabla ${String(tabla).slice(0, 40)}. Hay: ${Object.keys(EMPRESAS[empresa]?.tablas || {}).join(', ')}.`};
  const si = [], no = []; for (const [c, d] of Object.entries(t.cols)) (puedeVer(puesto, empresa, tabla, c) ? si : no).push(`${c} ${d.tipo} — ${d.que[l]}${puedeVer(puesto, empresa, tabla, c) ? '' : ` [${NIVEL[d.nivel][l]}]`}`);
  return {tabla, que:t.que[l], columnas:si, sin_permiso:no}; }
export const tablas = (empresa, l = 1) => Object.entries(EMPRESAS[empresa].tablas).map(([t, d]) => `${t}: ${d.que[l]}`).join('\n');
