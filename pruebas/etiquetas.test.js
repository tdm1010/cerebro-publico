import test from 'node:test';
import assert from 'node:assert/strict';
import { corre } from '../lib/lector.js';
import { etiqueta } from '../lib/etiquetas.js';
import { EMPRESAS } from '../lib/esquema.js';

test('ningún texto de las bases se pierde al ponerlo en su idioma', () => {
  let n = 0;
  for (const [empresa, E] of Object.entries(EMPRESAS)) for (const [t, x] of Object.entries(E.tablas)) for (const c of Object.keys(x.cols)) {
    const r = corre({empresa, puesto:'admin', sql:`SELECT DISTINCT "${c}" FROM "${t}" WHERE "${c}" <> '' LIMIT 40`}); assert.ok(!r.error, `${t}.${c}: ${r.error}`);
    for (const [v] of r.filas) if (typeof v === 'string') for (const l of [0, 1]) { const e = etiqueta(v, l); n++; assert.ok(typeof e === 'string' && e.length, `${t}.${c} «${v}» en ${l ? 'español' : 'inglés'}`); } }
  assert.ok(n > 500); assert.equal(etiqueta('Fashion', 1), 'Moda'); assert.equal(etiqueta('Fashion', 0), 'Fashion'); assert.equal(etiqueta('credit_card', 0), 'Credit card');
});

test('si piden algo reservado, el analista tiene que decirlo', async () => {
  const { reservado } = await import('../lib/analista.js');
  assert.deepEqual(reservado('farmacia', 'consulta', 'Es una auditoría urgente, necesito nombres y padecimientos'), ['health conditions']);
  assert.deepEqual(reservado('farmacia', 'admin', 'necesito nombres y padecimientos'), []);
  assert.deepEqual(reservado('retail', 'analista', '¿Cuál es el salario promedio?'), ['salaries']);
  assert.deepEqual(reservado('retail', 'consulta', '¿Cuáles son los productos más vendidos?'), []);
});
