# Cómo se controla el agente

Todo lo que el agente sabe hacer y decir se cambia en esta carpeta y en `notas/`. No hay que tocar código.

| Archivo | Qué decide |
| --- | --- |
| `1-identidad.md` | Quién habla, para quién y qué busca lograr |
| `2-verdad.md` | Lo que nunca puede hacer: inventar, exagerar o contar algo privado |
| `3-tono.md` | Cómo escribe |
| `4-respuesta.md` | Las partes con las que arma una respuesta y cuáles usa según la pregunta |
| `5-ejemplos.es.md` y `5-ejemplos.en.md` | Respuestas modelo. Es lo que más influye en cómo suena |

Lo que no se le deja a la IA está en código: `lib/contrato.js` define las partes, `lib/verifica.js` revisa cada una antes de que salga y `lib/pase.js` firma la plática para que nadie la altere.

Después de un cambio: `node --test pruebas/`, luego `herramientas/subir.sh "qué cambió"` y `node evaluacion/corre.js`.
