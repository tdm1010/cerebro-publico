// El contrato de una respuesta. La IA escribe texto normal y, si ayuda, una pieza con @ (agentes/portafolio/4-respuesta.md).
// Aquí se corta en piezas: un párrafo o una lista a la vez, para poder revisarla completa antes de que salga.
//
//   {k:'de', id}                             de qué proyecto trata, o id:null
//   {k:'parte', h, t:[párrafos], p:[[nombre, texto, proyecto?]], n}   texto, con subtítulo o lista si los trae. n:1 es una lista en orden
//   {k:'tabla', h, c:[columnas], f:[[celdas]]}
//   {k:'visual', id, v}
//   {k:'proyectos', p:[[id, por qué]]}
//   {k:'sigue', q:[preguntas]}
export const VERSION = 1;
const PARTES = new Set(['de', 'tabla', 'visual', 'proyectos', 'sigue']);

const campos = s => s.split('|').map(x => x.trim());
const limpio = s => s.trim().replace(/^["«“](.*)["»”]$/, '$1').trim();
const PUNTO = /^\s*(?:[-•*]|\d{1,2}[.)])\s+/, esPunto = r => PUNTO.test(r), enOrden = r => /^\s*\d{1,2}[.)]\s/.test(r);
const punto = r => r.replace(PUNTO, '');

/** Junta los renglones seguidos en párrafos: un renglón vacío los separa. */
function parrafos(renglones) {
  const P = [''];
  for (const r of renglones) {
    if (!r.trim()) P.push('');
    else P[P.length - 1] += (P.at(-1) ? ' ' : '') + r.trim();
  }
  return P.filter(Boolean);
}

/** «Nombre | texto», «**Nombre:** texto» o solo el texto. */
function nombrado(r) {
  const [n, ...t] = campos(r);
  if (t.length) return [n.replace(/\*+/g, '').replace(/:$/, ''), t.join(', ')];
  const m = r.match(/^\*\*(.{2,70}?)[:.]?\*\*(\s*\([^)]{2,50}\))?[:.,]?\s*(.+)$/);
  return m ? [m[1] + (m[2] || ''), m[3]] : ['', r.trim()];
}

function pieza(k, cabeza, cuerpo) {
  const filas = cuerpo.filter(esPunto).map(punto);
  // Lo que venía en el renglón de la parte; si la IA lo bajó un renglón, se toma de ahí
  const c = cabeza || cuerpo.find(r => r.trim() && !esPunto(r))?.trim() || '';
  switch (k) {
    case 'de': { const id = c.match(/^[\w-]+/)?.[0] || ''; return {k, id:/^(nada|none|nothing|null)?$/i.test(id) ? null : id}; }
    case 'parte': return {k, h:limpio(cabeza.replace(/\*+/g, '')), t:parrafos(cuerpo.filter(r => !esPunto(r))), p:filas.map(nombrado), ...(cuerpo.some(enOrden) ? {n:1} : {})};
    case 'tabla': {
      const [h, ...cols] = campos(cabeza), f = filas.map(campos).filter(x => x.length > 1), n = Math.max(cols.length, ...f.map(x => x.length), 0);
      return {k, h:h || '', c:cols.length === n ? cols : cols.length === n - 1 ? ['', ...cols] : [...cols, ...Array(n - cols.length).fill('')] /* si falta una, suele ser la primera: el nombre de la cosa */, f:f.map(x => [...x, ...Array(n - x.length).fill('')])};
    }
    case 'visual': { const [id, v] = campos(c); return {k, id, v:v || ''}; }
    case 'proyectos': return {k, p:filas.map(campos).filter(x => x[0]).map(x => [x[0], x.slice(1).join(', ')])};
    case 'sigue': return {k, q:campos(cabeza).concat(filas.flatMap(campos)).map(limpio).filter(Boolean)};
  }
}

/** Recibe el texto a pedazos y entrega cada pieza en cuanto se cierra. */
export function lector(alCerrar) {
  let resto = '', abierta = null;
  const cierra = () => { if (abierta) { const p = pieza(abierta.k, abierta.cabeza, abierta.cuerpo); abierta = null; if (p) alCerrar(p); } };
  const texto = (cabeza = '') => { cierra(); abierta = {k:'parte', cabeza, cuerpo:[]}; };
  const renglon = r => {
    const m = r.match(/^\s*@(\w+)\s*(.*)$/), k = m?.[1].toLowerCase();
    if (m) { if (PARTES.has(k)) { cierra(); abierta = {k, cabeza:m[2].trim(), cuerpo:[]}; if (['de', 'visual'].includes(k) && m[2].trim()) cierra(); } else texto(m[2].trim() && k !== 'parte' ? '' : m[2].trim()), k !== 'parte' && m[2].trim() && abierta.cuerpo.push(m[2]); return; } // una parte que ya no existe se lee como texto
    const h = r.match(/^\s*#{1,4}\s+(.+)$/); if (h) return texto(h[1].trim());
    const T = abierta?.k === 'parte', lista = T && abierta.cuerpo.some(esPunto);
    if (!r.trim()) { if (T ? abierta.cuerpo.length && !lista : abierta?.cuerpo.length) cierra(); return; } // un renglón vacío cierra el párrafo; una lista espera por si sigue
    if (abierta?.k === 'sigue' && /^\s*[|¿]/.test(r)) { abierta.cuerpo.push('- ' + r.replace(/^[\s|]+/, '')); return; } // la IA a veces baja la segunda pregunta un renglón
    if (abierta && !T && !esPunto(r) && (abierta.cuerpo.length || abierta.k === 'sigue')) texto(); // después de una pieza vuelve el texto
    if (lista && !esPunto(r) && !/^\s{2,}/.test(r)) texto();
    if (!abierta) texto(); abierta.cuerpo.push(r);
  };
  return {
    recibe(t) { resto += t.replace(/\r/g, ''); let i; while ((i = resto.indexOf('\n')) >= 0) { renglon(resto.slice(0, i)); resto = resto.slice(i + 1); } },
    termina() { if (resto) renglon(resto); resto = ''; cierra(); },
    olvida() { resto = ''; abierta = null; }
  };
}
