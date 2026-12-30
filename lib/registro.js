// Qué pregunta la gente y qué se le contestó, para revisar y mejorar las respuestas. La página lo dice. Va a un almacén privado, por 90 días.
// Solo guarda con REGISTRO=1. Nunca guarda nombre, IP ni nada que una dos preguntas de la misma persona. En salud y Biblia solo se cuenta que hubo una pregunta: ahí se escriben cosas muy personales.
import { randomUUID } from 'node:crypto';
import { apunta } from './pase.js';
const CON_TEXTO = new Set(['agente', 'analyst']), TOPE_DIA = 60, LARGO = 300, VIDA = 90; // el plan gratis alcanza para 2,000 escrituras al mes
let dia = '', van = 0;

/** Quita lo que identifica a alguien: correos, enlaces, teléfonos, números largos y usuarios. */
export const limpia = t => String(t).replace(/\S+@\S+/g, '[correo]').replace(/(https?:\/\/|www\.)\S+/gi, '[enlace]').replace(/(^|\s)@\w+/g, '$1[usuario]')
  .replace(/\+?\d[\d\s().-]{6,}\d/g, '[número]').replace(/\b(me llamo|mi nombre es|soy|my name is|i am|i['’]m)\s+(\p{Lu}[\p{L}'-]+(\s+\p{Lu}[\p{L}'-]+)*)/giu, (x, a, b) => /^\p{Lu}/u.test(b) ? `${a} [nombre]` : x)
  .replace(/\s+/g, ' ').trim().slice(0, LARGO);

export function ficha(b, piezas = [], x = {}, seg = 0) {
  const agente = b.modo === 'agente', texto = agente ? b.pregunta : b.historia?.at(-1)?.t, turno = agente ? (Array.isArray(b.platica) ? b.platica.length : 0) + 1 : Math.ceil((b.historia?.length || 1) / 2);
  const de = piezas.find(p => p.k === 'de')?.id || null, visuales = piezas.filter(p => p.k === 'visual').map(p => `${p.id}:${p.v}`);
  return {agente:b.modo, idioma:b.idioma ? 'es' : 'en', ...(CON_TEXTO.has(b.modo) ? {pregunta:limpia(texto || '')} : {}), turno, ...(agente ? {proyecto:de, nombrados:[...new Set(piezas.flatMap(p => p.k === 'parte' ? p.p.map(y => y[2]) : p.k === 'proyectos' ? p.p.map(y => y[0]) : []).filter(Boolean))], visuales, respuesta:apunta(piezas).t} : {}), quitado:x.quitado?.length || 0, seg, ...(x.falla ? {falla:x.falla} : {})};
}
const almacen = async () => globalThis.ALMACEN || (await import('@vercel/blob'));
export const encendido = () => process.env.REGISTRO === '1' && !!(process.env.BLOB_READ_WRITE_TOKEN || globalThis.ALMACEN);

/** Guarda una consulta. Si no se puede, el visitante no se entera. */
export async function anota(f, ahora = new Date()) {
  if (!encendido()) return false;
  const hoy = ahora.toISOString().slice(0, 10); if (hoy !== dia) { dia = hoy; van = 0; } if (van >= TOPE_DIA) return false; van++;
  try { await (await almacen()).put(`consultas/${hoy}/${randomUUID()}.json`, JSON.stringify({dia:hoy, ...f}), {access:'private', contentType:'application/json', addRandomSuffix:false}); return true; } catch (e) { console.error('registro', e.name); return false; }
}

/** Borra lo que ya cumplió 90 días. Lo llama cada día api/limpia.js. */
export async function borraViejas(ahora = Date.now()) {
  if (!encendido()) return 0;
  const B = await almacen(), {blobs} = await B.list({prefix:'consultas/', limit:1000}); // vienen por fecha: las viejas primero
  const L = blobs.filter(b => (ahora - Date.parse(b.pathname.split('/')[1])) / 864e5 >= VIDA).map(b => b.pathname); if (L.length) await B.del(L); return L.length;
}
