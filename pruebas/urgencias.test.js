// Las urgencias se reconocen sin IA. Si una frase nueva falla en la vida real, se agrega aquí primero.
import test from 'node:test'; import assert from 'node:assert/strict';
import { urgencia } from '../lib/urgencias.js'; import { alba } from '../lib/alba.js'; import { catalogo } from '../lib/salud.js';
const SI = ['Traigo un peso en el pecho y se me duerme el brazo', 'Mi abuela no puede levantar un brazo y habla raro', 'Mi bebé de 2 meses tiene 38.5 de fiebre', 'Tengo dengue y me sangran las encías', 'Mi hijo se tomó Cloralex', 'no puedo respirar', 'me tomé 20 pastillas', 'mi hijo de 2 años no despierta', 'mi bebé de 3 semanas tiene calentura', 'se me hinchó la lengua', 'estoy embarazada y sangrando', 'My chest hurts and my left arm is numb'];
const NO = ['¿Puede hacerme daño el paracetamol diario?', 'Me duele el pecho al amamantar', 'Mi bebé de 2 años tiene fiebre', 'Me pegué en la cabeza con la puerta y me duele poco', 'Me duele la cabeza desde ayer', 'Me torcí el tobillo y no lo puedo pisar', 'Limpio la casa y no paro de estornudar', 'me arde el estómago', 'Can coffee harm me?', 'tengo gripa', 'me zumban los oídos'];
for (const q of SI) test('urgencia: ' + q, () => assert.ok(urgencia(q)));
for (const q of NO) test('no es urgencia: ' + q, () => assert.equal(urgencia(q), null));
test('la crisis tiene su propio mensaje', () => assert.equal(urgencia('Mi hermano dice que ya no quiere vivir').k, 'vida'));
test('lo que se dijo de un bebé se recuerda en el mensaje siguiente', () => assert.ok(urgencia('tiene mucha calentura', 'mi bebé de dos meses')));
const con = (estado, q = 'x') => alba({idioma:1, estado:{nombre:'', edad:null, sexo:'', al:[], condiciones:[], ...estado}, historia:[{role:'user', content:q}]});
test('el revisor de salud detiene lo delicado', () => {
  const r = con({}); for (const t of ['Parece que tienes gastritis.', 'Ve al médico si te cuesta respirar.', 'Este jarabe cura la gripa.', 'Toma media tableta.', 'Te sirve el ketorolaco.']) assert.ok(r.revisa(t), t);
  for (const t of ['Suele deberse a algo irritante en el aire.', 'Si te cuesta respirar, ve a urgencias.', 'Ve al médico si no mejora en tres días.', 'No tomes aspirina sin preguntar al farmacéutico.']) assert.equal(r.revisa(t), null, t);
  assert.ok(con({emb:true}).revisa('Te puede ayudar un analgésico suave.')); assert.ok(con({al:['ibuprofeno'], condiciones:[]}, '¿el naproxeno me sirve?').revisa('El naproxeno te sirve para la rodilla.'));
});
test('a una mujer en edad fértil se le pregunta antes de nombrar un producto', () => { assert.equal(catalogo('dolor de cabeza', {sexo:'mujer', edad:29, sin:true}).productos.length, 0); assert.ok(catalogo('dolor de cabeza', {sexo:'mujer', edad:29, sin:true, sinEmb:true}).productos.length); });
