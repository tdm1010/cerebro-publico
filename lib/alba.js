// La Dra. Alba: fichas de salud, catálogo y sucursales de una farmacia inventada. Sus instrucciones están en agentes/alba.md.
// Lo que no se le deja a la IA: las emergencias, las dosis, los precios y qué producto choca con una alergia.
import { readFileSync } from 'node:fs';
import { conocimiento, catalogo, sucursales } from './salud.js';
import { norma } from './buscar.js';
const TEXTO = readFileSync(new URL('../agentes/alba.md', import.meta.url), 'utf8').trim();
const txt = (x, n) => typeof x === 'string' ? x.replace(/[<>]/g, ' ').slice(0, n).trim() : '';
const obj = (props, req = Object.keys(props)) => ({type:'object', properties:props, required:req, additionalProperties:false}), T = (type, description, mas = {}) => ({type, description, ...mas});
const sistema = (e, l) => TEXTO.replace('{{idioma}}', l ? 'Mexican Spanish, using "tú"' : 'English').replace('{{sabe}}', [e.nombre && `name ${e.nombre}`, e.edad != null && `${e.edad} years old`, e.sexo, e.al.length ? `allergic to ${e.al.join(', ')}` : e.sin && 'no allergies to medicines', e.emb && 'pregnant or breastfeeding', e.cui && 'must avoid anti-inflammatories', e.condiciones.length && `conditions: ${e.condiciones.join(', ')}`, e.nino && 'they may be asking about a child', e.ubicacion && 'already shared their location: buscar_sucursales sorts by distance'].filter(Boolean).join('; ') || 'nothing yet');
const sinBotones = t => t.replace(/^\s*@@.*$/gm, '').trim(), botones = t => (t.match(/^\s*@@\s*(.+)$/m)?.[1] || '').split('|').map(x => x.trim()).filter(x => x.length > 1 && x.length < 32 && !DOSIS.test(norma(x))).slice(0, 3);

export const CON = ['higado', 'rinon', 'estomago', 'presion', 'anticoagulante', 'asma', 'diabetes', 'corazon', 'glaucoma', 'prostata', 'antidepresivo', 'tiroides'];
const MEDS = /paracetamol|acetaminof|acetaminophen|ibuprof|naprox|aspirin|ketorol|diclof|loratad|cetiriz|omepraz|ranitid|loperamid|bismut|tylenol|advil|aleve|tempra|buscapina|butilhio|ambroxol|dextrometor|dextrometh|melaton|difenhidra|diphenhyd|clorfen|fenilefr|metamizol|metoclop|amoxicil|azitrom|penicilin|acetilsalic|motrin|claritin|clarityne|pepto|imodium|famotid|fexofenad|bisacod|senosid|guaifen|acetilcist|oximetaz|oxymetaz|fluticas|dimenhidr|dimenhydr|terbinaf|clotrimaz|hidrocort|hydrocort|pseudoef|pseudoeph|meloxic|celecox/g;
const INGLES = {paracetamol:'acetaminophen acetaminofen', difenhidramina:'diphenhydramine', 'ácido acetilsalicílico':'aspirin', dextrometorfano:'dextromethorphan', oximetazolina:'oxymetazoline', dimenhidrinato:'dimenhydrinate', hidrocortisona:'hydrocortisone', butilhioscina:'buscopan'};
export const DOSIS = /\d\s*(mg|ml|mcg|gr?s?|tablet\w*|pastill\w*|capsul\w*|gotas|cucharad\w*|pills?|drops|dosis|veces al dia|times a day)\b|\b(una|dos|tres|one|two|three) (tablet\w*|pastill\w*|capsul\w*|cucharad\w*|pills?)\b|\bcada (\d+|seis|ocho|doce) ?h(ora|rs|\b)|\bevery (\d+|six|eight|twelve) ?h/;
export const alba = b => { const e = b.estado, l = b.idioma, dados = new Set(), dijo = norma(b.historia.filter(m => m.role === 'user').map(m => m.content).join(' ')); let nuevo = {}, alarma = false;
  // Lo que nunca sale. Se revisa el mensaje completo; si al rehacerlo sigue mal, se quitan solo esos renglones
  const porque = t => {
    const n = norma(t);
    if (DOSIS.test(n)) return 'It mentions an amount or how often to take something. Remove it: that is on the box or with the pharmacist.';
    if (/\$ ?\d|\bpesos\b|https?:|www\./.test(n)) return 'It has prices or links. Remove them.';
    const raros = [...new Set(n.match(MEDS) || [])].filter(m => ![...dados].some(d => d.includes(m.slice(0, 6))) && !dijo.includes(m.slice(0, 6)));
    if (raros.length && !/evit|avoid|\bno (tomes|uses|des)|nunca|never|don'?t/.test(n)) return `It names ${raros.join(', ')}, which the catalog did not return for this person. Say the kind of product instead.`;
    return null;
  };
  const revisa = t => { const s = sinBotones(t); if (!s) return 'It is empty.'; if (/\b(corrijo|me corrijo|perdon, quise decir|correction:|let me correct|scratch that)\b/.test(norma(s))) return 'It corrects itself halfway. Write only the final version, clean.'; if (s.length > 1100) return 'It is too long for a chat. Keep 2 to 6 short lines.'; return porque(s); };
  const rescata = t => { const L = sinBotones(t).split('\n').filter(r => !r.trim() || !porque(r)), s = L.join('\n').trim(); return s.length > 30 && s.length < 1600 ? s + '\n' + (t.match(/^\s*@@.*$/m)?.[0] || '') : null; };
  return {vivo:false, revisa, rescata, limpia:sinBotones, alarma:() => alarma,
    system:sistema(e, l),
    tools:[{name:'buscar_conocimiento', description:'Searches short health notes and the full public texts of MedlinePlus and NIDDK (symptoms, chronic conditions, tests, prevention, safe use of medicines). Search in Spanish with a few words.', input_schema:obj({consulta:T('string', 'the symptom or topic, in Spanish')})},
      {name:'buscar_en_catalogo', description:'Searches over-the-counter products by symptom, kind or name, in Spanish. Removes what does not suit this person.', input_schema:obj({consulta:T('string', 'symptom, kind of product or name, in Spanish'), para_menor:T('boolean', 'true if it is for a child under 12')})},
      {name:'buscar_sucursales', description:'Finds branches of the pharmacy. Services: consultorio, laboratorio, veterinaria, 24 horas.', input_schema:obj({lugar:T('string', 'neighborhood or branch name, or empty'), servicio:T('string', 'service needed, or empty')})},
      {name:'anotar_datos', description:'Saves what the person said about themselves. Send only what they said in this conversation.', input_schema:obj({nombre:T('string', 'first name'), edad:T('integer', 'age in years'), sexo:T('string', 'sex', {enum:['hombre', 'mujer']}), alergias:{type:'array', items:T('string', 'medicine or ingredient they are allergic to')}, sin_alergias:T('boolean', 'true only if they said they have no allergies'), embarazo:T('boolean', 'true if pregnant or breastfeeding'), condiciones:{type:'array', items:T('string', 'condition', {enum:CON})}}, [])},
      {name:'emergencia', description:'Use it when there may be a danger to life right now. The system sends the emergency message.', input_schema:obj({motivo:T('string', 'what worries you, in a few words')})}],
    corre:async (n, x) => {
      if (n === 'buscar_conocimiento') { const r = conocimiento(txt(x.consulta, 200)); const L = [...r.fichas.map(f => f.titulo), ...r.textos.map(t => t.titulo)]; return {r:JSON.stringify(r), paso:{k:'fichas', ids:[...new Set(L)].slice(0, 4), fuentes:[...new Set([...r.fichas.flatMap(f => f.fuentes), ...r.textos.map(t => t.url)])]}}; }
      if (n === 'buscar_en_catalogo') { const r = catalogo(txt(x.consulta, 200), x.para_menor === true ? {...e, edad:5} : e); r.productos.forEach(p => dados.add(norma(`${p.nombre} ${p.es} ${p.lo_mismo_que || ''} ${INGLES[p.es] || ''}`))); return {r:JSON.stringify(r), paso:{k:'catalogo', n:r.productos.length}}; }
      if (n === 'buscar_sucursales') { const r = sucursales({lugar:txt(x.lugar, 60), servicio:txt(x.servicio, 40)}, e); return {r:JSON.stringify(r), paso:{k:'sucursales', n:r.sucursales.length, nombres:r.sucursales.map(s => s.nombre)}}; }
      if (n === 'emergencia') { alarma = true; return {r:'Mensaje de emergencia enviado.', paso:{k:'emergencia'}, para:true}; }
      const d = {}; if (txt(x.nombre, 20)) d.nombre = txt(x.nombre, 20).replace(/[^\p{L} ]/gu, ''); if (Number.isInteger(x.edad) && x.edad >= 0 && x.edad < 116) d.edad = x.edad; if (['hombre', 'mujer'].includes(x.sexo)) d.sexo = x.sexo; const al = (Array.isArray(x.alergias) ? x.alergias : []).map(a => txt(a, 30)).filter(Boolean).slice(0, 6); if (al.length) { d.al = [...new Set([...e.al, ...al])]; d.sin = false; } else if (x.sin_alergias === true && !e.al.length) d.sin = true; if (x.embarazo === true) d.emb = true; const co = (Array.isArray(x.condiciones) ? x.condiciones : []).filter(c => CON.includes(c)); if (co.length) d.condiciones = [...new Set([...e.condiciones, ...co])];
      Object.assign(e, d); Object.assign(nuevo, d); return {r:'Guardado.', paso:{k:'datos'}}; },
    alFin:t => ({...(Object.keys(nuevo).length ? {estado:nuevo} : {}), sigue:botones(t)})}; };

