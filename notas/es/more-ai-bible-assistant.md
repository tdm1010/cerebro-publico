---
id: more-ai-bible-assistant
tipo: proyecto
titulo: Asistente bíblico Moré AI
resumen: Citas comparadas con el original
origen: pagina
---

# Asistente bíblico Moré AI

## Qué es
Quería respuestas de IA en las que pudiera confiar al estudiar la Biblia, así que diseñé y construí un asistente. Busca primero en la Escritura, y un revisor compara cada cita con el original antes de que la veas. Fechas: 2026.

## Ficha
- **Mercado**: IA y estudio de la Biblia
- **Empresa**: Producto propio, abierto por invitación
- **Hasta dónde llegó**: Funcionando, por invitación
- **Mi papel**: Lo diseñé y lo construí
- **Tamaño**: Una app para web, iPhone y Android
- **A quién le sirve**: Cualquier asistente que deba citar sus fuentes con exactitud

## El reto
Quería respuestas de IA en las que pudiera confiar al estudiar la Biblia: primero la Escritura, y con citas reales.

## Qué hice
- Lo diseñé y lo construí, desde el primer boceto hasta la app.
- Separé la búsqueda en la Biblia de la búsqueda en la biblioteca.
- Hice un revisor que compara cada cita con el texto original.
- Reviso la calidad de cada libro antes de sumarlo a la biblioteca.

## Arquitectura, paso a paso
1. **Donde preguntas**
   - Tu pregunta (Web, iPhone y Android): Una sola app web, empaquetada para celular con Capacitor. Sigue: Tu propio espacio.
   - Tu propio espacio (Amazon Cognito): Cada persona entra con su cuenta y nadie lee las consultas de otra. Sigue: La Biblia, primero, Una biblioteca de cientos de libros.
2. **Dos búsquedas por separado**
   - La Biblia, primero (Por versículo): Busca versículo por versículo, que es preciso, y contesta con el pasaje completo, que da contexto. Sigue: Por significado, Por palabra exacta.
   - Una biblioteca de cientos de libros (Por párrafo): Tiene su propia búsqueda, para que la cantidad de libros nunca tape a la Escritura. Sigue: Por significado, Por palabra exacta.
3. **Cómo busca**
   - Por significado (Vectores): Encuentra «no tengas miedo» cuando preguntas por ansiedad, aunque las palabras sean otras. Sigue: La IA escribe.
   - Por palabra exacta (Índice de texto): Encuentra un nombre propio o una frase tal como está escrita. Sigue: Por cita.
   - Por cita (SQL · Turso): Si pides un versículo exacto, sale de la base de datos y no por parecido. Sigue: La IA escribe.
4. **La respuesta**
   - La IA escribe (Claude): Escribe solo con los pasajes que se encontraron. Sigue: Revisa cada cita.
   - Revisa cada cita (En código): Compara cada cita con el original, palabra por palabra. Si no coincide, no la ves como cita.

## En todo el sistema
- Cada libro se revisa antes de entrar (EPUB · MOBI · DOCX · OCR)
- La infraestructura es código (Terraform)
- Otros asistentes pueden usar la biblioteca (MCP)

## Por qué está hecha así
La Biblia y la biblioteca se buscan por separado, para que los libros nunca tapen a la Escritura. Y las citas las revisa el código, no la IA.

## Componentes
- **Claude**: Escribe la respuesta con lo que se encontró.
- **Búsqueda por significado**: Encuentra pasajes que hablan del tema, aunque usen otras palabras.
- **Búsqueda por palabra**: Encuentra la palabra o el nombre exacto.
- **Revisor de citas**: Compara cada cita con el original, en código.
- **App web y de celular**: Una sola app para el navegador, iPhone y Android.

## Resultado
Ya funciona, por invitación, y cada cita se revisa antes de que la veas.

## Números
- **100%** citas revisadas

## Lo que aprendí
El error caro no es el modelo de IA, es partir mal el texto.

## Tres búsquedas, una para cada tipo de pregunta
| Búsqueda | Cuándo sirve | Ejemplo |
|---|---|---|
| Por significado | Las palabras cambian, el tema es el mismo | Ansiedad encuentra «no tengas miedo» |
| Por palabra exacta | Un nombre o una frase | Zaqueo |
| Por cita | Ya sabes qué versículo quieres | Juan 3:16 |

## Qué hace la IA y qué hace el código
| Tarea | Quién lo hace | Por qué |
|---|---|---|
| Entender la pregunta | La IA | La gente pregunta con sus palabras |
| Traer el versículo exacto | El código | Una cita no se adivina |
| Escribir la explicación | La IA | Solo con los pasajes encontrados |
| Revisar cada cita | El código | Compara palabra por palabra |

## Más a fondo
- **Dos tamaños de texto**: busco por versículo, que es preciso, y contesto con el pasaje completo, que da contexto. Con ese cambio, un versículo que no salía ni entre los primeros 50 resultados pasó a ser el primero.
- **Dos búsquedas a la vez**: una por significado, con vectores, y otra por palabra exacta. La primera encuentra «no tengas miedo» cuando preguntas por ansiedad; la segunda, un nombre propio.
- **Las citas no se adivinan**: cuando pides un versículo exacto, sale de la base de datos con SQL, no por parecido.
- **Calidad antes de gastar**: cada libro se revisa antes de convertirlo en vectores, para no pagar por texto mal leído. Entran EPUB, MOBI, DOCX, Markdown y PDF escaneado, con OCR.
- **La app**: una sola app web, empaquetada para iPhone y Android con Capacitor, con servidor en Node.js e inicio de sesión con Amazon Cognito. La base de datos es Turso.
- **Privacidad**: nadie lee las consultas de otra persona.
- **También con otras herramientas**: la biblioteca tiene un servidor MCP, así un asistente de IA la puede consultar.
- **El mismo método sirve en otros temas**: Cambia la Biblia por contratos, manuales o normas y el problema es el mismo: una respuesta solo sirve si puedes comprobar de dónde salió. Buscar primero en la fuente principal y que el código compare cada cita funciona igual.

## Ver también
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
- [[demo-more-ai|Demo de Moré AI]]
