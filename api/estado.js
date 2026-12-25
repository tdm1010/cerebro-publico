// Dice si los datos corren y si hay llave. No llama a la IA, así que no gasta.
import { consulta } from '../lib/datos.js';
const PRUEBAS = {retail:'SELECT COUNT(*) FROM products', farmacia:'SELECT COUNT(*) FROM sucursales', clinica:'SELECT COUNT(*) FROM citas'}; let visto = null;
export async function GET() { if (!visto || Date.now() - visto.t > 6e4) { const datos = {}; for (const [e, sql] of Object.entries(PRUEBAS)) { const r = await consulta(e, 'consulta', sql); datos[e] = r.filas?.[0]?.[0] ?? r.error ?? 'negada'; } visto = {t:Date.now(), datos}; } return Response.json({ia:!!process.env.ANTHROPIC_API_KEY, datos:visto.datos}, {headers:{'cache-control':'public, s-maxage=60'}}); }
