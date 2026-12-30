// Una vez al día, Vercel llama aquí (vercel.json, crons) y se borran las consultas de más de 90 días. Solo borra lo vencido: llamarla de más no hace daño.
import { borraViejas } from '../lib/registro.js';
let ultima = 0;
export async function GET(r) {
  if (!/^vercel-cron\//.test(r.headers.get('user-agent') || '') || Date.now() - ultima < 36e5) return new Response('No', {status:403});
  ultima = Date.now(); try { return Response.json({borradas:await borraViejas()}); } catch (e) { console.error('limpia', e.name); return new Response('Falla', {status:500}); }
}
