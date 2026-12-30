import test from 'node:test'; import assert from 'node:assert/strict';
import { limpia, ficha, anota, encendido, borraViejas } from '../lib/registro.js'; import { resume, junta } from '../herramientas/consultas.js';
test('quita lo que identifica a alguien y deja la pregunta', () => {
  for (const [a, b] of [['mi correo es ana@x.com, ¿trabajas con SAP?', 'mi correo es [correo] ¿trabajas con SAP?'], ['llámame al +52 55 1234 5678', 'llámame al [número]'], ['Me llamo Ana López y quiero saber de agentes', 'Me llamo [nombre] y quiero saber de agentes'], ['¿Qué hiciste con 21,000 productos en 2026?', '¿Qué hiciste con 21,000 productos en 2026?'], ['soy gerente de datos', 'soy gerente de datos'], ['ve https://a.co/x', 've [enlace]']]) assert.equal(limpia(a), b);
  assert.ok(limpia('a '.repeat(900)).length <= 300);
});
test('en salud y Biblia nunca se guarda el texto', () => { for (const modo of ['health', 'more']) assert.ok(!JSON.stringify(ficha({modo, idioma:1, historia:[{de:'yo', t:'me duele el pecho'}]})).includes('pecho')); });
test('apagado no guarda nada; encendido guarda en privado, con tope diario y sin tirar la respuesta', async () => {
  const P = []; delete process.env.REGISTRO; delete process.env.BLOB_READ_WRITE_TOKEN; assert.equal(encendido(), false); assert.equal(await anota({}), false);
  globalThis.ALMACEN = {put:async (...a) => { P.push(a); }}; assert.equal(await anota({}), false); process.env.REGISTRO = '1';
  for (let i = 0; i < 70; i++) await anota({pregunta:'hola'}, new Date('2027-01-02')); assert.equal(P.length, 60); assert.equal(P[0][2].access, 'private');
  globalThis.ALMACEN = {put:async () => { throw new Error('lleno'); }}; assert.equal(await anota({}, new Date('2027-01-03')), false); delete globalThis.ALMACEN; delete process.env.REGISTRO;
});
test('el resumen dice qué interesa y borra lo viejo', async () => {
  const D = {'consultas/2027-01-05/a.json':{dia:'2027-01-05', agente:'agente', pregunta:'¿Usas SAP?', proyecto:null}, 'consultas/2027-01-06/b.json':{dia:'2027-01-06', agente:'agente', pregunta:'¿Y Moré?', proyecto:'more', quitado:1}, 'consultas/2026-08-01/c.json':{}}, borrados = [];
  const L = await junta({list:async () => ({blobs:Object.keys(D).map(pathname => ({pathname})), hasMore:false}), get:async p => ({statusCode:200, stream:new Blob([JSON.stringify(D[p])]).stream()}), del:async p => borrados.push(p)}, 30, Date.parse('2027-01-07'));
  const r = resume(L); assert.equal(r.total, 2); assert.deepEqual(r.proyectos, [['more', 1]]); assert.deepEqual(r.sin_proyecto, ['¿Usas SAP?']); assert.deepEqual(borrados, ['consultas/2026-08-01/c.json']);
});
test('del agente se guarda la pregunta, la respuesta y de qué proyectos habló; nunca lo demás de la plática', () => {
  const f = ficha({modo:'agente', idioma:1, pregunta:'¿Qué agentes ha hecho?', platica:[{q:'soy Ana López', a:{t:'x'}}]}, [{k:'de', id:null}, {k:'parte', h:'', t:['Tres.'], p:[['Moré', 'Biblia.', 'more-ai-bible-assistant']]}], {}, 7);
  assert.equal(f.pregunta, '¿Qué agentes ha hecho?'); assert.equal(f.turno, 2); assert.deepEqual(f.nombrados, ['more-ai-bible-assistant']); assert.match(f.respuesta, /Tres/); assert.ok(!JSON.stringify(f).includes('Ana'));
});
test('a los 90 días se borra, y nada antes', async () => {
  const D = ['2026-10-01', '2026-10-09', '2026-12-30'].map(d => ({pathname:`consultas/${d}/a.json`})), B = []; process.env.REGISTRO = '1'; globalThis.ALMACEN = {list:async () => ({blobs:D}), del:async L => B.push(...L)};
  assert.equal(await borraViejas(Date.parse('2027-01-05T10:00:00Z')), 1); assert.deepEqual(B, ['consultas/2026-10-01/a.json']); delete globalThis.ALMACEN; delete process.env.REGISTRO;
});
