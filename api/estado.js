// Dice si los datos corren y si hay llave. No llama a la IA, así que no gasta.
import { consulta } from '../lib/datos.js';
const PRUEBAS = {retail:'SELECT COUNT(*) FROM products', farmacia:'SELECT COUNT(*) FROM sucursales', clinica:'SELECT COUNT(*) FROM citas'}; let visto = null;
const ORIGENES = (process.env.ORIGENES || 'https://tdm1010.github.io').split(',');
export async function GET(r) { const o = r?.headers.get('origin'); if (!visto || Date.now() - visto.t > 6e4) { const datos = {}; for (const [e, sql] of Object.entries(PRUEBAS)) { const r = await consulta(e, 'consulta', sql); datos[e] = r.filas?.[0]?.[0] ?? r.error ?? 'negada'; } visto = {t:Date.now(), datos}; } return Response.json({ia:!!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY_RESPALDO), respaldo:!!process.env.ANTHROPIC_API_KEY_RESPALDO, datos:visto.datos}, {headers:{'cache-control':'no-store', vary:'origin', ...(ORIGENES.includes(o) ? {'access-control-allow-origin':o} : {})}}); }
