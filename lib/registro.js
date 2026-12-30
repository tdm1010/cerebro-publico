// Qué pregunta la gente, para mejorar las respuestas. Está APAGADO mientras no haya un almacén privado y REGISTRO=1.
// Antes de encenderlo, la página debe decirlo: hoy promete que lo escrito no se guarda.
// Nunca guarda nombre, IP ni la plática completa. En salud y Biblia solo se cuenta que hubo una pregunta: ahí se escriben cosas muy personales.
import { randomUUID } from 'node:crypto';
const CON_TEXTO = new Set(['agente', 'analyst']), TOPE_DIA = 60, LARGO = 300; // el plan gratis alcanza para 2,000 escrituras al mes
let dia = '', van = 0;

/** Quita lo que identifica a alguien: correos, enlaces, teléfonos, números largos y usuarios. */
export const limpia = t => String(t).replace(/\S+@\S+/g, '[correo]').replace(/(https?:\/\/|www\.)\S+/gi, '[enlace]').replace(/(^|\s)@\w+/g, '$1[usuario]')
  .replace(/\+?\d[\d\s().-]{6,}\d/g, '[número]').replace(/\b(me llamo|mi nombre es|soy|my name is|i am|i['’]m)\s+(\p{Lu}[\p{L}'-]+(\s+\p{Lu}[\p{L}'-]+)*)/giu, (x, a, b) => /^\p{Lu}/u.test(b) ? `${a} [nombre]` : x)
  .replace(/\s+/g, ' ').trim().slice(0, LARGO);

export function ficha(b, piezas = [], x = {}, seg = 0) {
  const de = piezas.find(p => p.k === 'de')?.id || null, visuales = piezas.filter(p => p.k === 'visual').map(p => `${p.id}:${p.v}`);
  return {agente:b.modo, idioma:b.idioma ? 'es' : 'en', ...(CON_TEXTO.has(b.modo) ? {pregunta:limpia(b.historia?.at(-1)?.t || '')} : {}), turno:Math.ceil((b.historia?.length || 1) / 2), ...(b.modo === 'agente' ? {proyecto:de, visuales} : {}), quitado:x.quitado?.length || 0, seg, ...(x.falla ? {falla:x.falla} : {})};
}
const almacen = async () => globalThis.ALMACEN || (await import('@vercel/blob'));
export const encendido = () => process.env.REGISTRO === '1' && !!(process.env.BLOB_STORE_ID || globalThis.ALMACEN);

/** Guarda una consulta. Si no se puede, el visitante no se entera. */
export async function anota(f, ahora = new Date()) {
  if (!encendido()) return false;
  const hoy = ahora.toISOString().slice(0, 10); if (hoy !== dia) { dia = hoy; van = 0; } if (van >= TOPE_DIA) return false; van++;
  try { await (await almacen()).put(`consultas/${hoy}/${randomUUID()}.json`, JSON.stringify({dia:hoy, ...f}), {access:'private', contentType:'application/json', addRandomSuffix:false}); return true; } catch (e) { console.error('registro', e.name); return false; }
}
