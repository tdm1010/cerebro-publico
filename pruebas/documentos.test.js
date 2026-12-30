// La documentación no se puede quedar vieja: si el código cambió y su diagrama no se revisó, esto falla y el servidor no se sube.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DOCS, GUIA, ARCHIVOS, revisa, sinParte, diagramas } from '../herramientas/documenta.js';
const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('cada diagrama sigue al día con sus archivos', () => { for (const d of DOCS) assert.deepEqual(revisa(d), []); });
test('cada archivo del servidor tiene su lugar en el mapa', () => assert.deepEqual(sinParte(), []));
test('cada archivo del servidor sale en algún diagrama hecho a mano', () => {
  const D = new Set(DOCS.flatMap(d => diagramas(lee(d)).flatMap(x => x.archivos))); assert.deepEqual(ARCHIVOS.filter(f => !D.has(f)), []);
});
test('cada herramienta de los agentes está explicada', () => {
  const T = lee(GUIA), H = ['lib/agente.js', 'lib/analista.js', 'lib/alba.js'].flatMap(f => [...lee(f).matchAll(/\{name:'(\w+)', description:/g)].map(m => m[1])); assert.ok(H.length >= 9);
  assert.deepEqual(H.filter(h => !T.includes(`\`${h}\``)), []);
});
