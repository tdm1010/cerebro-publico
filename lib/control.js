// Lo que cada agente puede gastar. Los números viven en agentes/control.json; aquí se cuentan.
// La cuenta está en la memoria del servidor: es el freno rápido. Los que nunca se saltan son el cortafuegos de Vercel y el tope mensual de la llave.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
export const CONTROL = JSON.parse(readFileSync(new URL('../agentes/control.json', import.meta.url), 'utf8'));
const NOMBRE = {agente:'portafolio', about:'portafolio', analyst:'analista', health:'alba', more:'more'};
export const ajustes = modo => CONTROL[NOMBRE[modo]];
export const pesa = u => Math.round((u.entrada || 0) + (u.escribe || 0) + (u.salida || 0) + (u.cache || 0) / 10);

const MIN = 6e4, HORA = 36e5, DIA = 864e5;
export function contador(ahora = Date.now) {
  let gente = new Map(), todos = {hora:[0, 0], dia:[0, 0]};
  const quien = (ip, agente) => { const k = createHash('sha256').update(ip + '|' + agente).digest('base64url').slice(0, 16), a = ahora(); let v = gente.get(k); if (!v || a - v.desde > DIA) { v = {desde:a, ultimas:[], n:0, tokens:0}; if (gente.size > 5000) gente = new Map(); gente.set(k, v); } return v; };
  return {
    /** null si puede preguntar; si no, por qué y en cuántos segundos podrá. */
    pide(ip, modo) {
      const nombre = NOMBRE[modo], tope = CONTROL[nombre].persona, v = quien(ip, nombre), a = ahora();
      if (a - todos.hora[0] > HORA) todos.hora = [a, 0]; if (a - todos.dia[0] > DIA) todos.dia = [a, 0];
      v.ultimas = v.ultimas.filter(t => a - t < MIN);
      if (v.n >= tope.por_dia || v.tokens >= tope.tokens_por_dia) return {error:'tope', en:Math.ceil((v.desde + DIA - a) / 1000)};
      if (todos.dia[1] >= CONTROL.todos.por_dia) return {error:'tope', en:Math.ceil((todos.dia[0] + DIA - a) / 1000)};
      if (todos.hora[1] >= CONTROL.todos.por_hora) return {error:'espera', en:Math.ceil((todos.hora[0] + HORA - a) / 1000)};
      if (v.ultimas.length >= tope.por_minuto) return {error:'espera', en:Math.ceil((v.ultimas[0] + MIN - a) / 1000)};
      v.ultimas.push(a); v.n++; todos.hora[1]++; todos.dia[1]++; return null;
    },
    /** Se anota lo que costó y se dice cuánto le queda hoy con ese agente. */
    gasta(ip, modo, uso) { const nombre = NOMBRE[modo], tope = CONTROL[nombre].persona, v = quien(ip, nombre); v.tokens += pesa(uso); return {preguntas:Math.max(0, tope.por_dia - v.n), tokens:Math.max(0, tope.tokens_por_dia - v.tokens)}; }
  };
}
