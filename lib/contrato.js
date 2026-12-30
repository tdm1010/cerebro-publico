// El contrato de una respuesta. La IA escribe por partes (agentes/portafolio/4-respuesta.md); aquí se convierten en piezas con forma fija.
// La página solo conoce estas piezas y nunca ve lo que escribió la IA. Cada pieza sale completa, para poder revisarla antes.
//
//   {k:'de', id}                             de qué proyecto trata, o id:null
//   {k:'titular', t}
//   {k:'parte', h, t:[párrafos], p:[[nombre, texto]]}
//   {k:'tabla', h, c:[columnas], f:[[celdas]]}
//   {k:'cambio', h, a, d}                    antes y después
//   {k:'cifras', c:[[cifra, qué cuenta]]}
//   {k:'visual', id, v}
//   {k:'proyectos', p:[[id, por qué]]}
//   {k:'idea', t}
//   {k:'sigue', q:[preguntas]}
export const VERSION = 1;
const PARTES = new Set(['de', 'titular', 'parte', 'tabla', 'cambio', 'cifras', 'visual', 'proyectos', 'idea', 'sigue']);

const campos = s => s.split('|').map(x => x.trim());
const limpio = s => s.trim().replace(/^["«“](.*)["»”]$/, '$1').trim();
const esPunto = r => /^\s*[-•*]\s+/.test(r);
const punto = r => r.replace(/^\s*[-•*]\s+/, '');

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
  const m = r.match(/^\*\*(.{2,60}?):?\*\*:?\s*(.+)$/);
  return m ? [m[1], m[2]] : ['', r.trim()];
}

function pieza(k, cabeza, cuerpo) {
  const filas = cuerpo.filter(esPunto).map(punto);
  // Lo que venía en el renglón de la parte; si la IA lo bajó un renglón, se toma de ahí
  const c = cabeza || cuerpo.find(r => r.trim() && !esPunto(r))?.trim() || '';
  switch (k) {
    case 'de': { const id = c.match(/^[\w-]+/)?.[0] || ''; return {k, id:/^(nada|none|nothing|null)?$/i.test(id) ? null : id}; }
    case 'titular': return {k, t:limpio(c.replace(/\*+/g, ''))};
    case 'parte': {
      // Un título muy largo o con punto final es en realidad el primer párrafo
      const esTitulo = cabeza && cabeza.length <= 90 && !/\.$/.test(cabeza.trim());
      return {k, h:esTitulo ? limpio(cabeza.replace(/\*+/g, '')) : '', t:parrafos([...(cabeza && !esTitulo ? [cabeza, ''] : []), ...cuerpo.filter(r => !esPunto(r))]), p:filas.map(nombrado)};
    }
    case 'tabla': {
      const [h, ...cols] = campos(cabeza), f = filas.map(campos).filter(x => x.length > 1), n = Math.max(cols.length, ...f.map(x => x.length), 0);
      return {k, h:h || '', c:cols.length === n ? cols : cols.length === n - 1 ? ['', ...cols] : [...cols, ...Array(n - cols.length).fill('')] /* si falta una, suele ser la primera: el nombre de la cosa */, f:f.map(x => [...x, ...Array(n - x.length).fill('')])};
    }
    case 'cambio': { const [h, a, d] = campos(c); return {k, h:h || '', a:a || '', d:d || ''}; }
    case 'cifras': return {k, c:filas.map(campos).filter(x => x[0] && x[1]).map(x => [x[0].replace(/\*+/g, ''), x.slice(1).join(', ')])};
    case 'visual': { const [id, v] = campos(c); return {k, id, v:v || ''}; }
    case 'proyectos': return {k, p:filas.map(campos).filter(x => x[0]).map(x => [x[0], x.slice(1).join(', ')])};
    case 'idea': return {k, t:limpio(c.replace(/\*+/g, ''))};
    case 'sigue': return {k, q:campos(c).concat(filas).map(limpio).filter(Boolean)};
  }
}

/** Recibe el texto a pedazos y entrega cada pieza en cuanto se cierra. */
export function lector(alCerrar) {
  let resto = '', abierta = null;
  const cierra = () => { if (abierta) { const p = pieza(abierta.k, abierta.cabeza, abierta.cuerpo); abierta = null; if (p) alCerrar(p); } };
  const renglon = r => {
    const m = r.match(/^\s*@(\w+)\s*(.*)$/), k = m?.[1].toLowerCase();
    if (m && PARTES.has(k)) { cierra(); abierta = {k, cabeza:m[2].trim(), cuerpo:[]}; if (k === 'de' && m[2].trim()) cierra(); return; }
    abierta?.cuerpo.push(r); // lo que esté fuera de una parte no existe
  };
  return {
    recibe(t) { resto += t.replace(/\r/g, ''); let i; while ((i = resto.indexOf('\n')) >= 0) { renglon(resto.slice(0, i)); resto = resto.slice(i + 1); } },
    termina() { if (resto) renglon(resto); resto = ''; cierra(); },
    olvida() { resto = ''; abierta = null; }
  };
}
