// Las tres búsquedas de la Dra. Alba: fichas, catálogo y sucursales. El catálogo y las sucursales son inventados.
import { readFileSync } from 'node:fs'; import { buscador, norma } from './buscar.js';
const CAMPOS = {que:'que_es', casa:'en_casa', producto:'tipo_de_producto', urgencias:'urgencias_si', medico:'medico_si', cuidado:'mas_cuidado', fuente:'fuentes'};
export const FICHAS = readFileSync(new URL('../salud/fichas.txt', import.meta.url), 'utf8').split(/^== /m).slice(1).map(b => { const [cab, ...R] = b.trim().split('\n'), [id, titulo, claves] = cab.split(' | '), f = {id, titulo, claves}; for (const r of R) { const m = /^(\w+): (.*)$/.exec(r); if (m) f[CAMPOS[m[1]]] = ['casa', 'urgencias', 'medico', 'cuidado'].includes(m[1]) ? m[2].split('; ') : m[1] === 'fuente' ? m[2].split(' ') : m[1] === 'producto' ? m[2].split(', ') : m[2]; } return f; });

// Producto: nombre inventado | qué es | tipo | para qué | presentación | con qué alergias choca | embarazo (n = no nombrar) | edad mínima | cuidados
const Q = `Calmadol|paracetamol|analgesico|dolor y fiebre|tabletas|paracetamol|n|12|higado
Calmadol Efervescente|paracetamol|analgesico|dolor y fiebre|tabletas efervescentes|paracetamol|n|12|higado sodio
Dolvex|ibuprofeno|analgesico|dolor, inflamación y cólicos|tabletas|aines|n|12|estomago rinon presion anticoagulante asma
Dolvex Gel Cápsulas|ibuprofeno|analgesico|dolor, inflamación y cólicos|cápsulas|aines|n|12|estomago rinon presion anticoagulante asma
Naprosol|naproxeno|analgesico|dolor muscular y cólicos|tabletas|aines|n|16|estomago rinon presion anticoagulante asma
Colimed|butilhioscina|analgesico|cólicos y espasmos del vientre|grageas||n|12|prostata glaucoma
Mar Azul|solución salina|nasal|nariz tapada o seca|spray||s|0|
Mar Azul Infantil|solución salina|nasal|nariz tapada o seca|gotas||s|0|
Nariz Clara Enjuague|solución salina|nasal|lavar la nariz|botella con sobres||s|6|
Balsamenta|mentol y eucalipto|nasal|sensación de nariz destapada|ungüento|mentol|n|6|asma
Alivia Garganta Miel|miel y limón|garganta|irritación de garganta|pastillas|miel|s|6|azucar
Alivia Garganta Menta|mentol|garganta|irritación de garganta|pastillas|mentol|n|6|
Alivia Garganta Sin Azúcar|pectina|garganta|irritación de garganta|pastillas||s|6|
Gargasal|agua de mar|garganta|irritación de garganta|spray||s|6|
Miel de Abril|miel y propóleo|tos|calmar la tos|jarabe|miel|n|2|azucar
Hiedra Verde|extracto de hiedra|tos|tos con flema|jarabe||n|6|
Tosalma|dextrometorfano|tos|tos seca|jarabe||n|12|antidepresivo
Floema|ambroxol|tos|aflojar la flema|jarabe||n|12|
Alerfin|loratadina|antialergico|estornudos, ojos llorosos y ronchas|tabletas|loratadina|n|12|higado
Alerfin Jarabe|loratadina|antialergico|estornudos, ojos llorosos y ronchas|jarabe|loratadina|n|6|higado azucar
Cetrix|cetirizina|antialergico|estornudos, ojos llorosos y ronchas|tabletas|cetirizina|n|12|sueno rinon
Calcífresh|carbonato de calcio|acidez|agruras y acidez|tabletas masticables||s|12|rinon
Lechada del Parque|hidróxido de aluminio y magnesio|acidez|agruras y acidez|suspensión||n|12|rinon
Omegard|omeprazol|acidez|acidez frecuente|cápsulas|omeprazol|n|18|
Desinfla|simeticona|gases|gases e inflamación|tabletas masticables||n|12|
Desinfla Gotas|simeticona|gases|gases e inflamación|gotas||n|2|
Vidasuero Natural|sales de rehidratación oral|hidratacion|reponer líquidos|sobres||s|0|rinon corazon diabetes
Vidasuero Coco|sales de rehidratación oral|hidratacion|reponer líquidos|botella||s|1|rinon corazon diabetes
Vidasuero Uva|sales de rehidratación oral|hidratacion|reponer líquidos|botella||s|1|rinon corazon diabetes
Fibra Campo|psyllium|digestion|estreñimiento leve|polvo|psyllium|n|12|agua
Fibra Campo Sin Azúcar|psyllium|digestion|estreñimiento leve|polvo|psyllium|n|12|agua
Suavelax|polietilenglicol|digestion|estreñimiento|polvo||n|18|rinon
Hemocalma|hamamelis|digestion|molestias de hemorroides|toallitas||n|12|
Viaja Bien Jengibre|jengibre|digestion|mareo en viajes|cápsulas||n|12|anticoagulante
Frigel|mentol|muscular|dolor muscular|gel frío|mentol|n|12|
Termiflex|parche de calor|muscular|dolor de espalda y cuello|parche||n|12|diabetes
Árnica del Valle|árnica|muscular|golpes y moretones|gel|arnica|n|6|
Dicloflex Gel|diclofenaco|muscular|dolor e inflamación|gel|aines|n|16|estomago rinon anticoagulante asma
Calamina Rosa|calamina|piel|comezón y picaduras|loción||s|2|
Sábila Pura|sábila|piel|piel irritada o quemada por el sol|gel|sabila|s|2|
Avena Calma|avena coloidal|piel|piel seca o con comezón|crema|avena|s|0|
Dermacort Suave|hidrocortisona|piel|comezón e inflamación|crema||n|12|
Ureal 10|urea|piel|resequedad de pies y codos|crema||n|12|
Piel Clara Gel|peróxido de benzoilo|piel|acné leve|gel||n|12|
Piel Clara Jabón|ácido salicílico|piel|acné leve|jabón|aines|n|12|
Hongofin|clotrimazol|hongos|hongos en los pies|crema||n|12|diabetes
Hongofin Polvo|miconazol|hongos|hongos en los pies|polvo||n|12|diabetes anticoagulante
Solara FPS 50|filtros minerales|solar|proteger del sol|crema||s|1|
Solara Niños FPS 50|filtros minerales|solar|proteger del sol|crema||s|1|
Solara Después del Sol|sábila y pantenol|solar|calmar la piel tras el sol|loción|sabila|s|2|
Gasas Lino|gasa estéril|curacion|cubrir heridas|sobres||s|0|
Venda Firme|venda elástica|curacion|torceduras|rollo||s|0|
Curitas Trébol|apósito adhesivo|curacion|cortadas pequeñas|caja|latex|s|0|
Limpiaherida|clorhexidina|curacion|limpiar la piel alrededor de una herida|solución|clorhexidina|n|2|
Gel Quemaduras Lago|hidrogel|curacion|quemaduras leves|gel||s|2|
Lágrima Fina|lágrimas artificiales|ojos|ojos secos o irritados|gotas||s|2|
Lágrima Fina Sin Conservador|lágrimas artificiales|ojos|ojos secos, con lentes de contacto|gotas||s|2|
Pulso Hogar|baumanómetro digital|medidor|medir la presión|equipo||s|0|
Glucolínea|glucómetro|medidor|medir el azúcar|equipo||s|0|
Glucolínea Tiras|tiras reactivas|medidor|medir el azúcar|caja||s|0|
Termo Rápido|termómetro digital|medidor|medir la temperatura|pieza||s|0|`;
export const CATALOGO = Q.split('\n').map((r, i) => { const [nombre, es, tipo, para, forma, alergia, emb, edad, cuidados] = r.split('|'); return {id:i + 1, nombre, es, tipo, para, forma, alergia, emb:emb === 's', edad:+edad, cuidados:cuidados ? cuidados.split(' ') : []}; });
const CUI = {higado:'problemas de hígado o alcohol', rinon:'problemas de riñón', estomago:'gastritis o úlcera', presion:'presión alta', anticoagulante:'anticoagulantes', asma:'asma', diabetes:'diabetes', corazon:'enfermedad del corazón', sueno:'puede dar sueño', azucar:'trae azúcar', sodio:'trae sodio', antidepresivo:'antidepresivos', prostata:'problemas de próstata', glaucoma:'glaucoma', agua:'tomarlo con bastante agua'};
const RECETA = /antibiot|amoxicil|penicil|azitro|cipro|clonaz|alpraz|tramad|sertral|metform|losart|insulin|salbut|inhalador|viagra|sildenaf|anticoncep|levotiro|atorvast|prednis|ketorol|omeprazol 40|morfin|codein/;
const EXTRA = {'dolor de cabeza':'analgesico', cabeza:'analgesico', fiebre:'analgesico', gripa:'nasal', acido:'acidez', agruras:'acidez', suero:'hidratacion', diarrea:'hidratacion', picadura:'piel', sol:'solar', espalda:'muscular', raspon:'curacion', torcedura:'curacion', presion:'medidor', glucosa:'medidor', ojo:'ojos', headache:'analgesico', fever:'analgesico', cough:'tos', allergy:'antialergico', throat:'garganta', heartburn:'acidez'};
const bF = buscador(FICHAS, {titulo:4, claves:5, que_es:1, en_casa:.5, urgencias_si:.4}), bC = buscador(CATALOGO, {nombre:4, es:4, tipo:3, para:3, forma:1});

// Los textos completos de MedlinePlus y NIDDK (dominio público), partidos por secciones para dar solo la parte que contesta
export const FUENTES = JSON.parse(readFileSync(new URL('../salud/fuentes.json', import.meta.url), 'utf8'));
const corta = t => { const R = []; let a = ''; for (const l of t.split('\n')) { if (a.length + l.length > 1500 && a.length > 500) { R.push(a.trim()); a = ''; } a += l + '\n'; } if (a.trim()) R.push(a.trim()); return R; };
export const PARTES = FUENTES.flatMap(f => f.texto.split(/^## /m).filter(x => x.trim().length > 60).flatMap((x, i) => { const con = i || f.texto.startsWith('## '), n = con ? x.indexOf('\n') : -1; return corta(n > 0 ? x.slice(n + 1) : x).map(texto => ({titulo:f.titulo, otros:f.otros, seccion:n > 0 ? x.slice(0, n).trim() : '', texto, org:f.org, url:f.url})); }));
// Primero la página correcta (la de la ficha, o la que se llama como lo que preguntan) y luego la parte que contesta
const bT = buscador(PARTES, {seccion:3, texto:1}), bP = buscador(FUENTES, {titulo:3, otros:2}), COMUN = /\b(me|mi|mis|muchos?|muchas?|dolor(es)?|duelen?|medicinas?|medicamentos?|enfermedad(es)?|problemas?|s[ií]ntomas?|causas?|tratamientos?|infecci[oó]n(es)?|lesi[oó]n(es)?|alt[oa]s?|c[oó]mo|qu[eé]|puedo|hijo|hija|ni[nñ]os?|beb[eé])\b/gi;
const textos = (q, urls) => { const limpio = q.replace(COMUN, ' '), P = bP(limpio, 3).filter((x, i, a) => x.p > a[0].p * .7).map(x => x.doc.url), U = new Set([...P.slice(0, 2), ...urls]), n = {}; if (!U.size) return [];
  const R = bT(q, PARTES.length).map(x => x.doc).filter(d => U.has(d.url) && (n[d.url] = (n[d.url] || 0) + 1) < 3); for (const u of U) if (!n[u]) { const d = PARTES.find(d => d.url === u); if (d) R.push(d); }
  return R.slice(0, 3).map(({titulo, seccion, texto, org, url}) => ({titulo, ...(seccion ? {seccion} : {}), texto, fuente:org, url})); };
export const conocimiento = q => { const r = bF(q, 2).filter((x, i, a) => x.p > a[0].p * .45 && x.p > 1.2).map(({doc:{claves, ...f}}) => f), t = textos(q, r.slice(0, 1).flatMap(f => f.fuentes)); return r.length || t.length ? {fichas:r, textos:t} : {fichas:[], textos:[], nota:'No hay información para eso. Dilo con honestidad y sugiere al médico o al farmacéutico.'}; };
// Lo que la persona no debe usar se quita aquí, antes de que la IA lo vea
export const catalogo = (q, e = {}) => { const n = norma(q); if (RECETA.test(n)) return {productos:[], nota:'Eso necesita receta médica. No lo recomiendes ni digas cómo tomarlo.'}; if (e.emb) return {productos:[], nota:'Está embarazada o en lactancia: no nombres ninguna medicina; que lo vea con su médico o el farmacéutico.'}; if (e.edad != null && e.edad < 12) return {productos:[], nota:'Es para un niño: el producto y la cantidad los define su pediatra o el farmacéutico.'}; if (!e.sin && !(e.al || []).length) return {productos:[], nota:'Todavía no sabemos si tiene alergias a medicinas. Pregúntalo antes de nombrar productos.'};
  if (e.rara) return {productos:[], nota:'Tiene una alergia que no conocemos bien: que lo revise el farmacéutico.'};
  const ex = Object.entries(EXTRA).filter(([k]) => n.includes(k)).map(x => x[1]).join(' '), al = (e.al || []).map(norma), choca = p => p.alergia && al.some(a => a.includes(p.alergia) || p.alergia === 'aines' && /aines|aspirin|ibuprof|naprox|diclof/.test(a)); let quit = 0;
  const L = bC(`${q} ${ex}`, 14).map(x => x.doc).filter(p => { const no = choca(p) || (e.edad != null && e.edad < p.edad) || (e.cui && p.alergia === 'aines') || (e.condiciones || []).some(c => p.cuidados.includes(c)); if (no) quit++; return !no; }).slice(0, 5);
  return L.length ? {productos:L.map(p => ({nombre:p.nombre, es:p.es, para:p.para, forma:p.forma, ...(p.cuidados.length ? {preguntar_antes_si:p.cuidados.map(c => CUI[c]).join(', ')} : {})})), ...(quit ? {quitados:`${quit} no van con lo que nos contó (alergia, edad o condición)`} : {})} : {productos:[], nota:quit ? 'Lo que hay no va con lo que nos contó. Que elija el farmacéutico.' : 'No está en el catálogo. No inventes un producto.'}; };

const S = `Parque|Jardines|Av. del Parque 120|frente al kiosco|0.6|consultorio|8 a 22
Centro|Centro|Calle del Reloj 45|junto al mercado|1.4|consultorio, laboratorio|24 horas
Estación|La Estación|Blvd. del Tranvía 8|en la salida norte de la estación|2.9||8 a 22
Universidad|Ciudad Universitaria|Calle Biblioteca 210|a un lado de la rectoría|3.4|consultorio|7 a 23
Alameda|San Miguel|Av. Alameda 77|frente a la fuente|3.8|laboratorio|7 a 21
Las Fuentes|Las Fuentes|Circuito Fuentes 15|en la plaza Las Fuentes|4.6|consultorio, veterinaria|9 a 21
Hospital|Los Pinos|Calle Salud 3|frente al hospital general|5.2|consultorio, laboratorio|24 horas
Mercado|Santa Rosa|Calle del Trigo 60|junto al mercado Santa Rosa|5.9||8 a 21
Del Lago|Bosques del Lago|Paseo del Lago 300|en la entrada del parque lineal|7.1|veterinaria|9 a 21
Aeropuerto|Industrial Norte|Av. Aviación 1200|en el paradero principal|9.3||24 horas
La Loma|La Loma|Calle Mirador 18|arriba de la glorieta|10.4|consultorio|8 a 22
Valle Verde|Valle Verde|Av. Encinos 501|en la plaza Encinos|12.7|consultorio, laboratorio, veterinaria|8 a 22`;
export const SUCURSALES = S.split('\n').map(r => { const [nombre, colonia, calle, ref, km, serv, horario] = r.split('|'); return {nombre, colonia, calle, ref, km:+km, servicios:serv ? serv.split(', ') : [], horario}; });
export const sucursales = ({lugar = '', servicio = ''} = {}, e = {}) => { const l = norma(lugar).trim(), s = norma(servicio); let L = SUCURSALES, nota; if (/24|noche|night|abierta ahora/.test(s)) L = L.filter(x => x.horario === '24 horas'); else if (s) { const k = /veter|mascota|pet/.test(s) ? 'veterinaria' : /labor|analis|sangre|lab/.test(s) ? 'laboratorio' : /consul|medic|doctor/.test(s) ? 'consultorio' : null; if (k) L = L.filter(x => x.servicios.includes(k)); else nota = `Ninguna sucursal anuncia «${String(servicio).slice(0, 30)}».`; }
  if (l) { const M = L.filter(x => [x.colonia, x.nombre].some(y => norma(y).includes(l) || l.includes(norma(y)))); if (M.length) L = M; else nota = `No hay sucursal en «${String(lugar).slice(0, 40)}» con eso.`; } else if (!e.ubicacion && !s) return {sucursales:[], nota:'Falta saber dónde está. Pídele que comparta su ubicación con el clip o que escriba su colonia.'};
  return {sucursales:[...L].sort((a, b) => a.km - b.km).slice(0, 3).map(({km, ...x}) => e.ubicacion ? {...x, distancia:`${km} km`} : x), ...(nota ? {nota} : {})}; };
