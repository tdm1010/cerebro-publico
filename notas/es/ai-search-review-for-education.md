---
id: ai-search-review-for-education
tipo: proyecto
titulo: Revisión de búsqueda con IA para educación
resumen: Parecido no es lo mismo que relevante
claves: education, educacion, educativa, students, alumnos, slow, lento, busqueda, search, relevance, relevante, opensearch, pgvector, seals, focas, edtech
origen: pagina
---

# Revisión de búsqueda con IA para educación

## Qué es
Un tutor con IA traía textos parecidos pero equivocados: preguntabas por focas y contestaba con tortugas. Además se sentía lento. Lideré la revisión que encontró por qué y qué cambiar. Fechas: 2025.

## El reto
Los alumnos recibían respuestas de otra cosa, y la empresa dudaba de si su base de datos aguantaría más usuarios.

## Qué hice
- Lideré la revisión.
- Medimos por separado cada paso de la respuesta.
- Comparamos tres tipos de base de datos para la búsqueda: relacional con vectores, un buscador y una de grafos.
- Propusimos juntar dos búsquedas, por significado y por palabra exacta, y filtrar por curso antes de buscar.

## Arquitectura, paso a paso
1. **La pregunta**
   - Un alumno pregunta: Sobre el curso que está tomando. Sigue: Solo su curso.
2. **Primero, filtrar**
   - Solo su curso (AWS Lambda): Buscar en menos documentos es más rápido y evita mezclar temas. Sigue: Por significado, Por palabra exacta.
3. **Dos búsquedas**
   - Por significado (pgvector): Encuentra lo parecido. Pero parecido no es lo mismo que relevante. Sigue: Junta las dos listas.
   - Por palabra exacta (Índice de texto): Se propuso sumarla: si preguntas por focas, el documento tiene que decir focas. Sigue: Junta las dos listas.
4. **Ordenar**
   - Junta las dos listas (RRF): Lo que sale arriba en las dos va primero. Sigue: Escribe con lo que encontró.
5. **Respuesta**
   - Escribe con lo que encontró (Amazon Bedrock): Aquí se iba buena parte del tiempo, no en la base de datos.

## Por qué está hecha así
Se creía que lo lento era la base de datos. Al medir cada paso se vio que era el arranque, el modelo y abrir una conexión por pregunta.

## Qué se decidió y por qué
- **Dos búsquedas en lugar de una**: Por significado y por palabra exacta, y después una sola lista.
- **Filtrar antes de buscar**: Por curso, para que no pueda salir un texto parecido de otro tema.

## Qué salió mal y cómo se resolvió
- **Lo lento no estaba donde creían**: Abrir una conexión nueva por pregunta tardaba más que la búsqueda.

## Resultado
La base de datos no era lo lento: contestaba en menos de 80 milisegundos. La demora estaba en el arranque, el modelo y abrir una conexión por pregunta. Fue una revisión: el cambio no lo hicimos nosotros.

## Lo que aprendí
Mide cada paso antes de echarle la culpa a la base de datos.

## Herramientas
Amazon Bedrock · Aurora PostgreSQL · pgvector · AWS Lambda

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
