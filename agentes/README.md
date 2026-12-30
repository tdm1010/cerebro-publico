# Los cuatro agentes

Cada agente tiene su papel escrito en esta carpeta, sus datos aparte y sus límites en un solo tablero. Para cambiar cómo se comporta uno no hace falta tocar el código.

| Agente | Qué hace | Sus instrucciones | De dónde salen sus respuestas |
| --- | --- | --- | --- |
| Portafolio | Cuenta mis proyectos | `portafolio/` | `notas/`, buscadas con `lib/buscar.js` |
| Analista | Contesta preguntas de negocio | `analista.md` | Una base SQLite con datos inventados. Escribe la consulta y el código la corre |
| Dra. Alba | Orienta sobre malestares y productos | `alba.md` | Fichas de salud y un catálogo inventado |
| Moré AI | Estudio bíblico | `../lib/more.txt` | La Biblia Reina-Valera 1909 |

## El tablero: `control.json`

| Dato | Qué controla |
| --- | --- |
| `modelo` | El modelo que contesta |
| `esfuerzo` | Cuánto piensa antes de contestar: `low`, `medium` o `high` |
| `respuesta` | El máximo de tokens por respuesta |
| `vueltas` | Cuántas veces puede consultar sus fuentes en una pregunta |
| `persona` | Preguntas por minuto, preguntas por día y tokens por día de cada visitante |
| `todos` | Los topes de todos los visitantes juntos |

El tope de dinero del mes se pone en la consola de Anthropic. Es el último freno y no depende de este código.

## Lo que no decide la IA

- **Analista**: los permisos de cada cuenta se aplican antes de la consulta (`lib/analista.js`). La base solo se puede leer.
- **Dra. Alba**: una emergencia se detecta en código y contesta sin llamar a la IA (`lib/urgencias.js`). Después, un revisor lee cada frase: no salen diagnósticos, dosis ni productos a los que la persona es alérgica (`lib/alba.js`).
- **Portafolio**: cada cifra y cada proyecto se comparan con las notas antes de salir (`lib/verifica.js`).
- **Moré AI**: una crisis recibe siempre la misma respuesta, con los teléfonos de ayuda (`lib/modos.js`).

## Lo que se guarda

Con `REGISTRO=1`, `lib/registro.js` guarda cada consulta en un almacén privado, sin decir de quién es, y la borra a los 90 días. Del portafolio guarda la pregunta y un resumen de la respuesta; del analista, solo la pregunta; de la Dra. Alba y de Moré AI, solo que hubo una. La evaluación manda `prueba:true` y no se guarda.

Para leerlas: `vercel env run -e development -- node herramientas/consultas.js 30`. Con `--todo` salen también las respuestas.

## Cómo se cambia

1. Edita el archivo.
2. Corre `node --test pruebas/`. No cuesta.
3. Sube el cambio con `herramientas/subir.sh "qué cambió"`.
4. Corre `node evaluacion/corre.js` con el agente que cambiaste. Cuesta centavos.
