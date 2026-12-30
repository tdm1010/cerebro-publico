// El ciclo con Claude, el mismo para los cuatro agentes: piensa, usa una herramienta, lee el resultado y contesta. La llave se queda en el servidor.
// Con qué modelo, con cuánto esfuerzo y con cuántas vueltas lo dice agentes/control.json.
import Anthropic from '@anthropic-ai/sdk';
import { valida, FRASE } from './modos.js';
import { CONTROL } from './control.js';

// Lo más que puede gastar una sola pregunta antes de tener que contestar con lo que ya encontró
const SALIDA = 7000, ENTRADA = 60000;
// Dos llaves, cada una con su tope mensual. Si la primera ya no puede, sigue la segunda
const LLAVES = ['ANTHROPIC_API_KEY', 'ANTHROPIC_API_KEY_RESPALDO'], clientes = {}; let descansa = 0;
const api = n => clientes[n] ??= new Anthropic({apiKey:process.env[LLAVES[n]], maxRetries:2, timeout:45000});
const seAcabo = e => e instanceof Anthropic.APIError && ([401, 402, 403].includes(e.status) || (e.status === 400 && /usage limit|spend limit|credit balance/i.test(e.message)) || (e.status === 429 && /enforced_spend_limit|usage limits/i.test(e.message + JSON.stringify(e.error || ''))));

/** El agente del portafolio contesta por piezas ya revisadas (lib/contrato.js). Aquí se unen el modelo y su revisor. */
export async function platica(p, emite, senal, habla = conversa) {
  const r = p.respuesta(emite);
  const x = await habla({...p, revisa:() => r.falta()}, e => e.t ? r.recibe(e.t) : e.borra ? r.borra() : emite(e), senal);
  if (x.rechazo) { r.borra(); r.recibe(`@de nada\n${FRASE.rechazo[p.idioma]}\n`); }
  const P = r.termina(); if (!P.some(y => y.k !== 'de' && y.k !== 'sigue')) throw new Error('sin piezas');
  emite({apunte:r.apunte(), revision:r.cuenta()}); return {...x, quitado:r.quitado, piezas:P};
}

/** emite recibe: {paso}, {t}, {borra}. Regresa {texto, uso} y, si aplica, alarma, rechazo o revisado. */
export async function conversa(p, emite, senal) {
  const hay = !!process.env[LLAVES[1]], copia = () => ({...p, mensajes:p.mensajes.map(x => ({...x}))});
  if (hay && (Date.now() < descansa || !process.env[LLAVES[0]])) return ciclo(copia(), emite, senal, 1);
  try { return await ciclo(copia(), emite, senal, 0); }
  catch (e) { if (!hay || !seAcabo(e)) throw e; descansa = Date.now() + 6e5; console.log(JSON.stringify({respaldo:1, motivo:e.status})); emite({borra:1}); return ciclo(copia(), emite, senal, 1); }
}

async function ciclo(p, emite, senal, n) {
  const modelo = n ? CONTROL.todos.modelo_de_respaldo : p.modelo || 'claude-haiku-5-5', m = p.mensajes, uso = Object.assign(p.uso || {}, {entrada:0, cache:0, escribe:0, salida:0, vueltas:0, ...(n ? {respaldo:1} : {})});
  const base = {model:modelo, max_tokens:p.tope, output_config:{effort:p.esfuerzo || p.effort || 'low'}, system:[{type:'text', text:p.system, cache_control:{type:'ephemeral'}}], ...(p.tools.length ? {tools:p.tools} : {}), ...(modelo.includes('haiku') ? {} : {betas:['server-side-fallback-2026-07-01'], fallbacks:'default'})};
  let texto = '', arreglos = 0, tropiezo = 0; const borra = () => { if (texto && p.vivo) emite({borra:1}); };
  for (let v = 0; v < p.pasos + arreglos; v++) {
    texto = ''; const ultima = v === p.pasos + arreglos - 1 || uso.salida > SALIDA || uso.entrada + uso.escribe > ENTRADA;
    const s = api(n).beta.messages.stream({...base, messages:m, ...(ultima && p.tools.length ? {tool_choice:{type:'none'}} : {})}, {signal:senal}); s.on('text', t => { texto += t; if (p.vivo) emite({t}); });
    let r; try { r = await s.finalMessage(); tropiezo = 0; } catch (e) { if (e instanceof Anthropic.APIError || senal?.aborted || tropiezo++) throw e; borra(); v--; continue; }
    const u = r.usage; uso.entrada += u.input_tokens; uso.cache += u.cache_read_input_tokens || 0; uso.escribe += u.cache_creation_input_tokens || 0; uso.salida += u.output_tokens; uso.vueltas++;
    if (r.stop_reason === 'refusal') { borra(); return {texto:FRASE.rechazo[p.idioma], uso, rechazo:true}; }
    if (r.stop_reason === 'tool_use') {
      borra(); m.push({role:'assistant', content:r.content});
      const H = await Promise.all(r.content.filter(c => c.type === 'tool_use').map(async c => [c, valida(p.tools.find(t => t.name === c.name), c.input) ? await p.corre(c.name, c.input) : {r:'Los datos de la herramienta no son válidos.', mal:true}]));
      for (const [, h] of H) if (h.paso) emite({paso:h.paso});
      if (H.some(x => x[1].para)) return {texto:'', alarma:true, uso};
      m.push({role:'user', content:H.map(([c, h]) => ({type:'tool_result', tool_use_id:c.id, content:h.r, ...(h.mal ? {is_error:true} : {})}))}); continue;
    }
    if (r.stop_reason !== 'end_turn' && !texto.trim()) throw new Error('sin respuesta: ' + r.stop_reason);
    // El revisor de cada agente puede pedir una vez que se rehaga. Si vuelve a fallar, el agente dice qué hacer con lo que quedó
    const mal = p.revisa?.(texto); if (!mal) return {texto, uso};
    if (arreglos) return {texto:p.rescata?.(texto) ?? FRASE.fallo[p.idioma], uso, revisado:mal};
    arreglos = 1; borra(); m.push({role:'assistant', content:r.content}, {role:'user', content:`<revision>Your message was not sent. ${mal} Write the message again, only the message.</revision>`});
  }
  throw new Error('demasiadas vueltas');
}
