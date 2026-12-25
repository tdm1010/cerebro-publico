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

## El reto
Quería respuestas de IA en las que pudiera confiar al estudiar la Biblia: primero la Escritura, y con citas reales.

## Qué hice
- Lo diseñé y lo construí, desde el primer boceto hasta la app.
- Separé la búsqueda en la Biblia de la búsqueda en la biblioteca.
- Hice un revisor que compara cada cita con el texto original.
- Reviso la calidad de cada libro antes de sumarlo a la biblioteca.

## Arquitectura, paso a paso
1. Tu pregunta
2. Dos búsquedas por separado: La Biblia, primero; Una biblioteca de cientos de libros
3. La IA escribe la respuesta (Claude)
4. Un revisor compara cada cita con el original
5. La respuesta, con citas reales (Web y celular)

## Por qué está hecha así
La Biblia y la biblioteca se buscan por separado, para que los libros nunca tapen a la Escritura.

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

## Ver también
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[demo-more-ai|Demo de Moré AI]]
