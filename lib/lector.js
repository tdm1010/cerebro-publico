// Proceso aparte que corre las consultas. Solo lee, y la propia base niega las columnas que el puesto no puede ver.
import { DatabaseSync, constants as K } from 'node:sqlite';
import { EMPRESAS, puedeVer } from './esquema.js';

export const MAX = 200, PROHIBE = /^(load_extension|readfile|writefile|edit|randomblob|zeroblob|fts\w*|sqlite_\w*)$/i;
const abiertas = {};
const abre = (empresa, puesto) => abiertas[empresa + puesto] ??= (() => {
  const db = new DatabaseSync(new URL(`../datos/${empresa}.db`, import.meta.url).pathname, {readOnly:true, allowExtension:false}); let negada = null;
  db.setAuthorizer((accion, a, b) => {
    if (accion === K.SQLITE_SELECT) return K.SQLITE_OK;
    if (accion === K.SQLITE_FUNCTION) return PROHIBE.test(b || '') ? K.SQLITE_DENY : K.SQLITE_OK;
    if (accion === K.SQLITE_READ) { const T = EMPRESAS[empresa].tablas; if (!Object.hasOwn(T, a)) return K.SQLITE_DENY; if (!b || /^rowid$/i.test(b)) return K.SQLITE_OK; if (puedeVer(puesto, empresa, a, b)) return K.SQLITE_OK; negada = {tabla:a, columna:b}; return K.SQLITE_DENY; }
    return K.SQLITE_DENY; });
  return {db, limpia() { negada = null; }, get negada() { return negada; }}; })();

export function corre({empresa, puesto, sql}) {
  const c = abre(empresa, puesto); c.limpia();
  try { const q = c.db.prepare(sql), cols = q.columns().map(x => x.name), filas = []; q.setReturnArrays?.(true); let mas = false;
    for (const f of q.iterate()) { if (filas.length === MAX) { mas = true; break; } filas.push(Array.isArray(f) ? f : cols.map(k => f[k])); }
    return {cols, filas:filas.map(f => f.map(v => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1e4) / 1e4 : typeof v === 'string' ? v.slice(0, 200) : typeof v === 'object' && v ? null : v)), mas}; }
  catch (e) { return c.negada ? {negada:c.negada} : {error:String(e.message).slice(0, 240)}; } }

if (process.send && process.env.LECTOR) { process.on('message', m => process.send({id:m.id, r:corre(m)})); process.send({listo:1}); }
