// El revisor. Corre en el servidor, no en la IA, y no gasta. Ninguna pieza llega a la pantalla sin pasar por aquí:
//  1. Un proyecto o un visual que no existe se quita.
//  2. Una cifra que no está en las notas se quita con su frase, su renglón o su pieza.
//  3. «En producción» solo se dice de un proyecto cuya nota lo dice, también en una lista. Y lo que resta sin que lo pregunten
//     («no se construyó», «no hay resultados») se quita: de una frase con más contenido se quita solo ese pedazo.
//  4. Correos, teléfonos y enlaces se quitan. También las frases que hablan de las notas o de lo que se calla.
//  5. La forma: sin guiones largos, emojis ni corchetes, y con largos máximos.
const NUM = /\d+(?:[.,]\d+)*/g;
const cifra = n => n.replace(/,(?=\d{3}(?!\d))/g, '').replace(',', '.').replace(/\.0+$/, '');
export const cifrasDe = t => new Set((String(t).match(NUM) || []).map(cifra));

const PRIVADO = /[\w.+-]+@[\w-]+\.\w+|(?:\+?\d[\s().-]?){9,}|https?:\/\/|www\./i;
const DETRAS = new RegExp([
  '(seg[uú]n|en|de) (mis|tus|sus|las|estas) notas', '\\b(mis|sus|las|estas) notas (no|s[ií]|dicen|traen|tienen|ordenan|mencionan|solo)', '\\b(los|las) (agrupo|separo|ordeno|divido)\\b', '\\b(his|these|the) notes (do|don.t|say|have|list|rank|only)\\b', 'i.ve grouped|grouped (them )?(here )?by', 'mis (instrucciones|reglas|fuentes)', '<\\/?\\w+>', 'informaci[oó]n disponible', 'no tengo (informaci[oó]n|registro|datos) (de|sobre)',
  'no (cuento|digo|puedo decir|puedo contar) (c[oó]mo|si|qui[eé]n|m[aá]s|que)', 'lo que no cuento', 'a continuaci[oó]n', 'aqu[ií] (te dejo|tienes|abajo)', '\\bte (cuento|dejo|muestro|comparto)\\b', 'en resumen', 'espero que', 'como (modelo|inteligencia artificial)',
  'my (notes|instructions|rules)\\b', 'according to (my|the) notes', 'available information', 'i (can.t|don.t) (say|tell|share) (how|if|whether|who|more|that)', 'here(.s| is) (a|the) (summary|breakdown|look)', 'let me (tell|show|walk)', 'in summary', 'i hope (this|that)', 'as an ai\\b'].join('|'), 'i');
// Cuántos están en uso no viene en ninguna nota: si la IA lo cuenta, lo inventó
const CUENTA_USO = /\b(s[oó]lo|[uú]nicamente|only|just|casi todos|la mayor[ií]a|most|almost all)\b(?: hay| de ellos| of them| of these)?(?: (?:un|una|uno|dos|tres|cuatro|one|two|three|four|\d))?\b[^.;,]{0,40}\b(en producci[oó]n|in production|en uso|in use)\b|\b(todos|todas|ambos|ambas|(?:l[oa]s|the) (?:dos|tres|cuatro|cinco|two|three|four|five)|all|both)\b[^.;,]{0,30}\b(en producci[oó]n|in production|en uso|in use)\b/i;
// Lo que resta: solo sale si preguntaron por el estado o los resultados
const RESTA = new RegExp([
  'no (se|fue|fueron|qued[oó]|est[aá]) (constru|implement)(?![\\wó]* desde cero)', 'no lleg[oó] a (producci|constru|usar|implement)', 'no (est[aá]|estuvo|entr[oó]) en producci', 'nunca (se )?(us[oó]|constru|implement|lleg[oó]|sali[oó]|abri[oó]|estuvo|midi[oó])', 'no hay (resultados|una medici|mediciones|medici)', 'no (tengo|tiene) (una )?medici', 'no se (midi[oó]|ha medido)', '(se )?qued[oó] (solo |s[oó]lo )?en (una )?(propuesta|dise[ñn]o|papel|piloto)', 'no sigui[oó] adelante', '(solo|s[oó]lo|solamente) (fue |es |lleg[oó] a )?(un |una )?(piloto|dise[ñn]o|propuesta)', 'en manos de otros', 'se encargaron otros', 'otros (lo|la) (tomaron|implement)',
  '(was|were|is|are)(n.t| not| never) (ever )?(built|implemented|deployed|in production)', 'not built', 'never (been )?(built|used|implemented|deployed|reached|made it|went|opened|measured)', '(didn.t|did not) (reach|go ahead|make it|go live|get to production)', '(no|aren.t any|not any) (measured )?results', '(have|has|is|was) no measurement', '(stayed|remained) (as |at |on |only )*(an? )?(proposal|design|paper|pilot)', '(only|just) an? (pilot|design|proposal)', 'others (took|were left|implemented)'].map(x => '\\b' + x).join('|'), 'i');
const UNE = /(?:[\s,;:(]|\b(?:pero|aunque|y|e|but|although|though|and|which|that|because|it|there|are|que|porque|es|fue|was)\b)+$/i;
// «Diseñó la arquitectura, pero no se construyó.» se queda en «Diseñó la arquitectura.»
const sinResta = f => { const c = f.slice(0, f.search(RESTA)), x = c.replace(UNE, ''), u = c.slice(x.length); return /[,;:(]|\b(pero|aunque|but|although|though|y|and|que|which)\b/i.test(u) && x.split(/\s+/).length > 2 ? x + '.' : ''; };
// Una sugerencia no invita a hablar de lo que faltó ni de si ya se usa
const HACIA_FALTA = /producci[oó]n|\bproduction\b|qu[eé] (le )?falt|\bmissing\b|por qu[eé] no se\b|why (wasn|isn|didn)|en uso\b|\bin use\b|go(ne)? live/i;
// Dos preguntas son la misma si comparten casi todas sus palabras: «¿Cómo evaluó los modelos?» y «¿Cómo se comparó cada modelo?»
const IGUAL = [[/^(compar|evalu|prob[oóa]|midi|medi|eligi|elegi)/, 'compara'], [/^(funcion|trabaj|constru|arma|hecho|hizo|built|work|made)/, 'funciona']];
const raices = t => new Set(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(w => (w.length > 3 || /^\d+$/.test(w)) && !/^(como|cual|cuales|para|esta|este|esto|cada|todo|tomas|what|which|does|did|that|this|with|from)$/.test(w)).map(w => IGUAL.find(([r]) => r.test(w))?.[1] || w.slice(0, 5)));
export const seParece = (a, b) => { const A = raices(a), B = raices(b), n = [...B].filter(w => A.has(w)).length; return n > 0 && n / Math.min(A.size, B.size) >= .75; };
const PRODUCCION = /\b(en producci[oó]n|in production|(?:pas[oó]|lleg[oó]|sali[oó]|puso|puesto) [^.;,]{0,20}\bproducci[oó]n|(?:went|put|moved|taken|reached)\b[^.;,]{0,20}\bproduction)\b/i, NIEGA = /n[’']t\b|\b(goal|meta|no|sin|nunca|antes de|hacia|not|never|before|without|para llegar|to reach|toward)\b/i;

const forma = t => t.replace(/\s*[—–]\s*(?=\S)/g, (m, i, s) => /\d$/.test(s.slice(0, i)) && /^\d/.test(s.slice(i + m.length)) ? '-' : ', ').replace(/\p{Extended_Pictographic}\uFE0F?/gu, '').replace(/<\/?[a-z][^>]*>/gi, '').replace(/\[\[?|\]\]?|[<>`#]/g, '').replace(/ {2,}/g, ' ').replace(/ ([.,;:])/g, '$1').trim();
const ABR = /\b(EE|UU|Dr|Dra|Sr|Sra|vs|etc|aprox|U|S)\.$/;
export function frases(t) {
  const F = [];
  for (const x of t.split(/(?<=[.!?…][»”"*)]*)\s+(?=[\p{Lu}¿¡«“"*\d])/u)) F.length && ABR.test(F.at(-1)) ? F[F.length - 1] += ' ' + x : F.push(x);
  return F;
}

/**
 * o.nota(id): el texto de la nota, o undefined si no existe. o.proyecto(id): si es un proyecto. o.visual(id, v): si existe ese visual.
 * o.leido: todo lo que la IA tuvo a la vista. o.vistos: los visuales que ya salieron («id:visual»). o.pideVer: si pidió ver algo otra vez. o.pideEtapa: si preguntó por el estado o los resultados.
 */
export function revisor(o) {
  const quitado = [], anota = (que, por) => { quitado.push([que, por]); return null; }, todas = cifrasDe(o.leido), ya = new Set(o.vistos || []);
  let de = null, suya = null, produce = true, cifras = 0; const nombrados = new Set();
  // En una lista, cada punto habla de su propio proyecto: valen las cifras de ese
  const sirven = () => suya || todas, deQuien = n => { const id = n && de && o.cual?.(n); return id && id !== de ? cifrasDe(o.nota(id)) : sirven(); };
  // Si la nota de un proyecto dice que llegó a producción
  const llego = id => { const n = o.nota(id); return !!n && [...n.matchAll(/(?:^|\n)## (?:Qué es|What it is|Resultado|Result|Ficha|Project facts)\n([\s\S]*?)(?=\n## |$)/g)].flatMap(m => frases(m[1])).some(f => PRODUCCION.test(f) && !NIEGA.test(f) && !/[¿?]/.test(f)); };
  const porque = (t, N = sirven(), id = null) => {
    cifras += (t.match(NUM) || []).length;
    if (PRIVADO.test(t)) return 'privado';
    if (DETRAS.test(t)) return 'habla de sus notas';
    const n = (t.match(NUM) || []).map(cifra).find(x => !N.has(x)); if (n) return 'cifra ' + n;
    if (!de && CUENTA_USO.test(t)) return 'cuenta de los que están en uso';
    if (PRODUCCION.test(t) && !NIEGA.test(t)) { const de2 = id || (!de && o.cual?.(t)); if (de2 ? !llego(de2) : !produce) return 'en producción'; }
    if (!o.pideEtapa && RESTA.test(t)) return 'resta';
    // «No.» a secas afirma algo que casi nunca está en la nota: la frase que sigue ya contesta
    if (o.pideEtapa && /^\s*(no|todav[ií]a no|a[uú]n no|not yet)\.\s*$/i.test(t)) return 'no dicho';
    return null;
  };
  const texto = (t, N, id) => frases(forma(t)).map(f => { const p = porque(f, N, id); if (!p) return f; anota(f, p); const x = p === 'resta' ? sinResta(f) : ''; return x && !porque(x, N, id) ? x : ''; }).filter(Boolean).join(' ').trim();
  const corta = t => { const x = forma(t), p = x && porque(x); if (p) { anota(x, p); return ''; } return x; };
  const ver = {
    de(p) {
      if (p.id && !o.proyecto(p.id)) { anota(p.id, 'no existe'); p.id = null; }
      // Sobre un solo proyecto valen sus cifras, y las de otro proyecto no
      if (p.id) { de = p.id; const n = o.nota(p.id); suya = cifrasDe(n); produce = llego(p.id); }
      return p;
    },
    parte(p) {
      p.h = corta(p.h); p.t = p.t.map(t => texto(t)).filter(Boolean).slice(0, 4);
      p.p = p.p.map(([n, d]) => { const id = n && o.cual?.(n); return [corta(n), texto(d, deQuien(n), id), ...(id ? [id] : [])]; }).filter(([, d]) => d).slice(0, 16);
      p.p.forEach(x => x[2] && nombrados.add(x[2])); // cada punto que es un proyecto se vuelve un enlace
      return p.t.length || p.p.length ? p : null;
    },
    tabla(p) {
      p.h = corta(p.h); p.c = p.c.map(forma).slice(0, 4);
      p.f = p.f.map(f => f.slice(0, 4).map(forma)).filter(f => { const x = f.map(c => porque(c)).find(Boolean); if (x) anota(f.join(' | '), x); return !x; }).slice(0, 7);
      return p.f.length > 1 ? p : p.f.length ? anota('tabla', 'un solo renglón') : null;
    },
    visual(p) {
      if (!o.visual(p.id, p.v)) return anota(`${p.id}:${p.v}`, 'visual que no existe');
      if (!de && nombrados.size > 2 && !o.pideVer) return anota(`${p.id}:${p.v}`, 'una lista no lleva dibujo'); // el dibujo sería de uno solo
      const x = `${p.id}:${p.v}`; if (ya.has(x) && !o.pideVer) return anota(x, 'ya salió'); ya.add(x); return p;
    },
    proyectos(p) {
      const v = new Set([de, ...nombrados]); p.p = p.p.filter(([id]) => { if (!o.proyecto(id)) { anota(id, 'no existe'); return false; } if (v.has(id)) return false; v.add(id); return true; }).slice(0, 4);
      p.p = p.p.map(([id, t]) => { const n = o.nota(id), f = forma(t), x = f && porque(f, cifrasDe(n), id); if (x) anota(f, x); return [id, x ? '' : f]; }); return p.p.length ? p : null;
    },
    sigue(p) { p.q = [...new Set(p.q.map(forma))].filter(q => q.length > 5 && q.length < 90 && !PRIVADO.test(q) && !HACIA_FALTA.test(q) && !(o.hechas || []).some(h => seParece(h, q))).slice(0, 2); return p.q.length ? p : null; }
  };
  return {revisa:p => ver[p.k](p), quitado, get cifras() { return cifras; }, get de() { return de; }};
}
