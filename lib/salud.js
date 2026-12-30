// Las tres búsquedas de la Dra. Alba: fichas, catálogo y sucursales. El catálogo tiene productos reales con su nombre genérico; la farmacia y las sucursales son inventadas.
import { readFileSync } from 'node:fs'; import { buscador, norma } from './buscar.js';
const CAMPOS = {que:'que_es', casa:'en_casa', producto:'tipo_de_producto', urgencias:'urgencias_si', medico:'medico_si', cuidado:'mas_cuidado', fuente:'fuentes'};
export const FICHAS = readFileSync(new URL('../salud/fichas.txt', import.meta.url), 'utf8').split(/^== /m).slice(1).map(b => { const [cab, ...R] = b.trim().split('\n'), [id, titulo, claves] = cab.split(' | '), f = {id, titulo, claves}; for (const r of R) { const m = /^(\w+): (.*)$/.exec(r); if (m) f[CAMPOS[m[1]]] = ['casa', 'urgencias', 'medico', 'cuidado'].includes(m[1]) ? m[2].split('; ') : m[1] === 'fuente' ? m[2].split(' ') : m[1] === 'producto' ? m[2].split(', ') : m[2]; } return f; });

// Medicinas reales de venta libre, con su nombre genérico. Los cuidados y la edad salen de su etiqueta oficial (salud/medicinas.json, lo arma herramientas/medicinas.js).
// Producto: nombre | qué es | tipo | para qué | presentación | con qué alergias choca | embarazo (n = no nombrar) | edad mínima | cuidados | marcas conocidas con lo mismo
const Q = `Paracetamol en tabletas|paracetamol|analgesico|dolor y fiebre|tabletas|paracetamol|n|12|higado anticoagulante|Tylenol, Tempra
Paracetamol efervescente|paracetamol|analgesico|dolor y fiebre|tabletas efervescentes|paracetamol|n|12|higado anticoagulante sodio|Efferalgan
Ibuprofeno en tabletas|ibuprofeno|analgesico|dolor, inflamación, fiebre y cólicos|tabletas|aines|n|12|estomago rinon higado presion corazon anticoagulante asma|Advil, Motrin
Ibuprofeno en cápsulas de gel|ibuprofeno|analgesico|dolor, inflamación, fiebre y cólicos|cápsulas|aines|n|12|estomago rinon higado presion corazon anticoagulante asma|Advil
Naproxeno en tabletas|naproxeno|analgesico|dolor muscular, inflamación y cólicos|tabletas|aines|n|16|estomago rinon higado presion corazon anticoagulante asma|Aleve, Flanax
Ácido acetilsalicílico en tabletas|ácido acetilsalicílico|analgesico|dolor y fiebre en adultos|tabletas|aines|n|18|estomago rinon higado presion corazon anticoagulante asma diabetes|Aspirina
Butilhioscina en grageas|butilhioscina|digestion|cólicos y espasmos del vientre|grageas||n|12|prostata glaucoma corazon higado rinon asma antidepresivo|Buscapina
Solución salina nasal en spray|solución salina|nasal|nariz tapada o seca|spray||s|0||Sterimar
Solución salina nasal en gotas|solución salina|nasal|nariz tapada o seca|gotas||s|0||
Enjuague nasal con sales|solución salina|nasal|lavar la nariz|botella con sobres||s|6||NeilMed
Oximetazolina en spray nasal|oximetazolina|nasal|nariz muy tapada, por pocos días|spray||n|12|presion corazon diabetes prostata tiroides pocosdias|Afrin
Ungüento de mentol, alcanfor y eucalipto|mentol, alcanfor y eucalipto|nasal|sensación de nariz destapada|ungüento|mentol|n|12|asma|Vick VapoRub
Fluticasona en spray nasal|fluticasona|nasal|nariz tapada y estornudos por alergia|spray||n|18|glaucoma asma|Flonase
Pastillas de miel y limón|miel y limón|garganta|irritación de garganta|pastillas|miel|s|6|azucar|
Pastillas de mentol|mentol|garganta|irritación de garganta y tos|pastillas|mentol|n|6|asma tosflema|Halls
Pastillas de pectina sin azúcar|pectina|garganta|irritación de garganta|pastillas||s|6||
Bencidamina en spray|bencidamina|garganta|dolor e inflamación de garganta|spray|aines|n|12|asma|Tantum Verde
Benzocaína en pastillas|benzocaína|garganta|dolor de garganta|pastillas|benzocaina|n|12||Cepacol
Jarabe de miel|miel|tos|calmar la tos|jarabe|miel|n|2|azucar|
Jarabe de extracto de hiedra|extracto de hiedra|tos|tos con flema|jarabe||n|12|estomago|
Dextrometorfano en jarabe|dextrometorfano|tos|tos seca|jarabe||n|12|antidepresivo asma tosflema|
Guaifenesina en tabletas|guaifenesina|tos|aflojar la flema|tabletas||n|12|asma tosflema|Mucinex
Ambroxol en jarabe|ambroxol|tos|aflojar la flema|jarabe||n|12|estomago higado rinon|
Acetilcisteína efervescente|acetilcisteína|tos|aflojar la flema|tabletas efervescentes||n|18|asma estomago sodio|
Loratadina en tabletas|loratadina|antialergico|alergia: estornudos, ojos llorosos y ronchas|tabletas|loratadina|n|12|higado rinon|Claritin, Clarityne
Loratadina en jarabe|loratadina|antialergico|alergia: estornudos, ojos llorosos y ronchas|jarabe|loratadina|n|12|higado rinon azucar|Claritin, Clarityne
Cetirizina en tabletas|cetirizina|antialergico|alergia: estornudos, ojos llorosos y ronchas|tabletas|cetirizina|n|12|sueno rinon higado|Zyrtec
Fexofenadina en tabletas|fexofenadina|antialergico|alergia: estornudos y ojos llorosos|tabletas|fexofenadina|n|12|rinon|Allegra
Clorfenamina en tabletas|clorfenamina|antialergico|alergia: estornudos y ojos llorosos|tabletas|clorfenamina|n|12|sueno glaucoma prostata asma|
Difenhidramina en cápsulas|difenhidramina|antialergico|alergia: estornudos, comezón y ronchas|cápsulas|difenhidramina|n|12|sueno glaucoma prostata asma|Benadryl
Carbonato de calcio masticable|carbonato de calcio|acidez|agruras y acidez|tabletas masticables||s|12|rinon otrasmedicinas|Tums
Hidróxido de aluminio y magnesio en suspensión|hidróxido de aluminio y magnesio|acidez|agruras y acidez|suspensión||n|12|rinon otrasmedicinas|
Alginato de sodio en suspensión|alginato y bicarbonato de sodio|acidez|agruras y reflujo|suspensión||n|12|sodio rinon corazon tiroides otrasmedicinas|Gaviscon
Famotidina en tabletas|famotidina|acidez|agruras y acidez|tabletas|famotidina|n|12|rinon otrasmedicinas|Pepcid
Omeprazol en cápsulas|omeprazol|acidez|acidez frecuente|cápsulas|omeprazol|n|18|higado anticoagulante otrasmedicinas|Prilosec
Simeticona masticable|simeticona|gases|gases e inflamación|tabletas masticables||n|12||Gas-X
Subsalicilato de bismuto en suspensión|subsalicilato de bismuto|digestion|malestar de estómago y diarrea leve|suspensión|aines|n|18|estomago anticoagulante diabetes rinon fiebresangre|Pepto-Bismol
Loperamida en tabletas|loperamida|digestion|diarrea en adultos|tabletas||n|18|higado corazon fiebresangre sueno|Imodium
Vida Suero Oral en sobres|sales de rehidratación oral|hidratacion|reponer líquidos por diarrea o vómito|sobres||s|0|rinon corazon diabetes higado|
Suero oral listo para tomar, sabor coco|sales de rehidratación oral|hidratacion|reponer líquidos por diarrea o vómito|botella||s|1|rinon corazon diabetes higado|Pedialyte
Suero oral listo para tomar, sabor uva|sales de rehidratación oral|hidratacion|reponer líquidos por diarrea o vómito|botella||s|1|rinon corazon diabetes higado|Pedialyte
Psyllium en polvo|psyllium|digestion|estreñimiento leve|polvo|psyllium|n|12|agua azucar|Metamucil
Psyllium en polvo sin azúcar|psyllium|digestion|estreñimiento leve|polvo|psyllium|n|12|agua|Metamucil
Polietilenglicol en polvo|polietilenglicol|digestion|estreñimiento|polvo|polietilenglicol|n|18|rinon colon|MiraLAX
Senósidos en tabletas|senósidos|digestion|estreñimiento ocasional|tabletas||n|12|colon|
Bisacodilo en tabletas|bisacodilo|digestion|estreñimiento ocasional|tabletas||n|12|colon|Dulcolax
Supositorios de glicerina|glicerina|digestion|estreñimiento ocasional|supositorios||n|12|colon|
Toallitas de hamamelis|hamamelis|digestion|molestias de hemorroides|toallitas||n|12|sangrado|Tucks
Dimenhidrinato en tabletas|dimenhidrinato|digestion|mareo y náusea en viajes|tabletas|difenhidramina|n|12|sueno glaucoma prostata asma|Dramamine
Gel frío de mentol|mentol en gel|muscular|dolor muscular|gel frío|mentol|n|12||Biofreeze
Parche de calor|parche de calor|muscular|dolor de espalda y cuello|parche||n|12|diabetes|
Diclofenaco en gel|diclofenaco|muscular|dolor e inflamación de músculos y articulaciones|gel|aines|n|18|estomago rinon higado presion corazon anticoagulante asma|Voltaren
Salicilato de metilo y mentol en crema|salicilato de metilo y mentol|muscular|dolor muscular|crema|aines|n|12|anticoagulante|Bengay
Lidocaína en parche|lidocaína|muscular|dolor de espalda y cuello|parche|lidocaina|n|12||Salonpas
Capsaicina en crema|capsaicina|muscular|dolor de músculos y articulaciones|crema|capsaicina|n|18||
Árnica en gel|árnica|muscular|golpes y moretones|gel|arnica|n|12||
Calamina en loción|calamina|piel|comezón y picaduras|loción||s|2||
Gel de sábila|sábila|piel|piel irritada o quemada por el sol|gel|sabila|s|2||
Avena coloidal en crema|avena coloidal|piel|piel seca o con comezón|crema|avena|s|2||Aveeno
Hidrocortisona en crema|hidrocortisona|piel|comezón, picaduras e inflamación|crema|hidrocortisona|n|12||Cortizone-10
Urea en crema|urea|piel|resequedad de pies y codos|crema||n|12||
Vaselina|petrolato|piel|piel seca o agrietada|ungüento||s|0||
Dexpantenol en crema|dexpantenol|piel|piel irritada o reseca|crema||s|2||Bepanthen
Óxido de zinc en pasta|óxido de zinc|piel|rozaduras|pasta||s|0||Desitin
Peróxido de benzoilo en gel|peróxido de benzoilo|piel|acné leve|gel|benzoilo|n|12||
Jabón de ácido salicílico|ácido salicílico|piel|acné leve|jabón|aines|n|12||
Adapaleno en gel|adapaleno|piel|acné|gel||n|12||Differin
Permetrina en loción|permetrina|piel|piojos|loción|permetrina|n|12|asma|Nix
Clotrimazol en crema|clotrimazol|hongos|hongos en los pies y la piel|crema|clotrimazol|n|12|diabetes|Lotrimin, Canesten
Terbinafina en crema|terbinafina|hongos|hongos en los pies y la piel|crema|terbinafina|n|12|diabetes|Lamisil
Miconazol en polvo|miconazol|hongos|hongos en los pies|polvo|miconazol|n|12|diabetes anticoagulante|
Protector solar mineral FPS 50|óxido de zinc y dióxido de titanio|solar|proteger del sol|crema||s|1||
Protector solar mineral FPS 50 para niños|óxido de zinc y dióxido de titanio|solar|proteger del sol|crema||s|1||
Loción para después del sol|sábila y pantenol|solar|calmar la piel tras el sol|loción|sabila|s|2||
Gasas estériles|gasa estéril|curacion|cubrir heridas|sobres||s|0||
Venda elástica|venda elástica|curacion|torceduras|rollo||s|0||
Curitas|apósito adhesivo|curacion|cortadas pequeñas y raspones|caja|latex|s|0||Band-Aid
Cinta adhesiva de papel|cinta adhesiva|curacion|sujetar gasas|rollo||s|0||
Solución salina para heridas|agua salina estéril|curacion|lavar heridas y raspones|botella||s|0||
Clorhexidina en solución|clorhexidina|curacion|limpiar la piel alrededor de una herida|solución|clorhexidina|n|12||Hibiclens
Yodopovidona en solución|yodopovidona|curacion|limpiar la piel alrededor de una herida|solución|yodo|n|12|tiroides|Betadine
Gel de hidrogel para quemaduras|hidrogel|curacion|quemaduras leves|gel||s|2||
Compresa fría y caliente|compresa de gel|curacion|torceduras, golpes e hinchazón|pieza||s|2||
Tobillera elástica|tobillera|curacion|torceduras de tobillo|pieza||s|12||
Lágrimas artificiales en gotas|carboximetilcelulosa|ojos|ojos secos o irritados|gotas||s|2||Refresh
Lágrimas artificiales sin conservador|carboximetilcelulosa|ojos|ojos secos o irritados|ampolletas||s|2||Refresh
Ketotifeno en gotas para los ojos|ketotifeno|ojos|comezón de ojos por alergia|gotas|ketotifeno|n|12||Zaditor
Baumanómetro digital de brazo|baumanómetro digital|medidor|medir la presión|equipo||s|0||
Glucómetro|glucómetro|medidor|medir el azúcar|equipo||s|0||
Tiras para glucómetro|tiras reactivas|medidor|medir el azúcar|caja||s|0||
Termómetro digital|termómetro digital|medidor|medir la temperatura|pieza||s|0||
Oxímetro de pulso|oxímetro de pulso|medidor|medir el oxígeno|pieza||s|0||
Cubrebocas|cubrebocas|curacion|taparse nariz y boca en lugares con gente|caja||s|6||
Alcohol en gel|alcohol en gel|curacion|limpiar las manos|botella||s|6||Purell
Parche de nicotina|nicotina|fumar|dejar de fumar|parche|nicotina|n|18|corazon presion estomago antidepresivo asma diabetes|NicoDerm
Chicle de nicotina|nicotina|fumar|dejar de fumar|chicles|nicotina|n|18|corazon presion estomago antidepresivo asma diabetes|Nicorette`;
export const CATALOGO = Q.split('\n').map((r, i) => { const [nombre, es, tipo, para, forma, alergia, emb, edad, cuidados, marcas] = r.split('|'); return {id:i + 1, nombre, es, tipo, para, forma, alergia, emb:emb === 's', edad:+edad, cuidados:cuidados ? cuidados.split(' ') : [], marcas:marcas || ''}; });
const CUI = {higado:'problemas de hígado o alcohol', rinon:'problemas de riñón', estomago:'gastritis o úlcera', presion:'presión alta', anticoagulante:'anticoagulantes', asma:'asma', diabetes:'diabetes', corazon:'enfermedad del corazón', sueno:'puede dar sueño', azucar:'trae azúcar', sodio:'trae sodio', antidepresivo:'antidepresivos', prostata:'problemas de próstata', glaucoma:'glaucoma', agua:'tomarlo con bastante agua', tiroides:'problemas de tiroides', pocosdias:'usarlo solo pocos días seguidos', tosflema:'tos que ya lleva tiempo, o por fumar', otrasmedicinas:'toma otras medicinas', fiebresangre:'diarrea con fiebre o con sangre', colon:'dolor de vientre, náusea o vómito', sangrado:'sangrado'};
const RECETA = /antibiot|amoxicil|penicil|azitro|cipro|clonaz|alpraz|tramad|sertral|metform|losart|insulin|salbut|inhalador|viagra|sildenaf|anticoncep|levotiro|atorvast|prednis|ketorol|omeprazol 40|morfin|codein/;
const EXTRA = {cabeza:'analgesico fiebre', fiebre:'analgesico', gripa:'nasal salina', acido:'acidez', agruras:'acidez', suero:'hidratacion', diarrea:'hidratacion', picadura:'piel', sol:'solar', espalda:'muscular', raspon:'curacion', torcedura:'curacion', presion:'baumanómetro', glucosa:'glucómetro', azucar:'glucómetro', muela:'analgesico fiebre', diente:'analgesico fiebre', tooth:'analgesico fiebre', tos:'tos dextrometorfano', resfri:'nasal salina', grano:'acné', ojo:'ojos', headache:'analgesico fiebre', fever:'analgesico fiebre', cough:'tos', allergy:'antialergico', throat:'garganta', heartburn:'acidez', mareo:'dimenhidrinato', piojo:'permetrina', rozadura:'zinc', fumar:'fumar', smok:'fumar', acne:'acné', oxigeno:'oxímetro'};
const bF = buscador(FICHAS, {titulo:4, claves:5, que_es:1, en_casa:.5, urgencias_si:.4}), bC = buscador(CATALOGO, {nombre:4, es:4, marcas:4, tipo:3, para:3, forma:1});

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
export const catalogo = (q, e = {}) => { const n = norma(q); if (RECETA.test(n)) return {productos:[], nota:'Eso necesita receta médica. No lo recomiendes ni digas cómo tomarlo.'}; if (e.emb) return {productos:[], nota:'Está embarazada o en lactancia: no nombres ninguna medicina; que lo vea con su médico o el farmacéutico.'}; if (e.edad != null && e.edad < 12) return {productos:[], nota:'Es para un niño: el producto y la cantidad los define su pediatra o el farmacéutico.'}; if (!e.sin && !(e.al || []).length) return {productos:[], nota:`Todavía no sabemos si tiene alergias a medicinas. Pregúntalo antes de nombrar productos${e.sexo === 'hombre' || e.sinEmb ? '' : ', y en el mismo mensaje si hay embarazo o lactancia'}.`};
  if (e.sexo === 'mujer' && !e.sinEmb && (e.edad == null || e.edad < 56)) return {productos:[], nota:'Falta saber si está embarazada o lactando. Pregúntalo antes de nombrar productos.'};
  if (e.rara) return {productos:[], nota:'Tiene una alergia que no conocemos bien: que lo revise el farmacéutico.'};
  const ex = Object.entries(EXTRA).filter(([k]) => new RegExp(`\\b${k}${k.length < 4 ? '(e?s)?\\b' : ''}`).test(n)).map(x => x[1]).join(' '), al = (e.al || []).map(norma), choca = p => { const suyo = norma(`${p.es} ${CATALOGO.filter(x => x.es === p.es).map(x => x.marcas)}`); return al.some(a => p.alergia && a.includes(p.alergia) || p.alergia === 'aines' && /aines|aspirin|salicil|ibuprof|naprox|diclof|ketorol|advil|motrin|aleve|flanax|antiinflam/.test(a) || a.split(/[^a-z0-9]+/).some(w => w.length > 4 && suyo.includes(w))); }, visto = {}; let quit = 0;
  const L = bC(`${q} ${ex}`, 24).filter((x, i, a) => x.p > a[0].p * .4).map(x => ({...x, p:x.p * (/efervescente/.test(x.doc.forma) && !/eferv/.test(n) ? .8 : 1)})).sort((a, b) => b.p - a.p).map(x => x.doc).filter(p => { const no = choca(p) || (e.edad != null && e.edad < p.edad) || (e.cui && p.alergia === 'aines') || (e.condiciones || []).some(c => p.cuidados.includes(c)); if (no) quit++; return !no; }).filter(p => (visto[p.es] = (visto[p.es] || 0) + 1) < 3).slice(0, 6);
  return L.length ? {productos:L.map(p => ({nombre:p.nombre, es:p.es, para:p.para, forma:p.forma, ...(p.marcas ? {lo_mismo_que:p.marcas} : {}), ...(p.cuidados.length || p.edad > 17 || !(e.sexo || e.sinEmb) ? {preguntar_antes_si:[...(p.edad > 17 && e.edad == null ? ['menor de 18 años'] : []), ...(e.sexo || e.sinEmb ? [] : ['embarazo o lactancia']), ...p.cuidados.map(c => CUI[c])].join(', ')} : {})})), ...(quit ? {quitados:`${quit} no van con lo que nos contó (alergia, edad o condición)`} : {})} : {productos:[], nota:quit ? 'Lo que hay no va con lo que nos contó. Que elija el farmacéutico.' : 'No está en el catálogo. No inventes un producto.'}; };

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
