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

## Ficha
- **Mercado**: Educación en línea
- **Empresa**: Una empresa educativa con un tutor de IA
- **Hasta dónde llegó**: Revisión entregada; el cambio no lo hicimos nosotros
- **Mi papel**: Lideré la revisión
- **Tamaño**: Unos 5,000 fragmentos de texto revisados y 3 tipos de base de datos comparados
- **A quién le sirve**: Cualquier búsqueda con IA que trae algo parecido pero equivocado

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

## Números
- **< 80 ms** tardaba la búsqueda en la base
- **300–500 ms** sumaba abrir una conexión
- **~5,000** fragmentos de texto en la búsqueda

## Lo que aprendí
Mide cada paso antes de echarle la culpa a la base de datos.

## Dónde se iba el tiempo, según la revisión
| Paso | Tiempo que agrega | Qué necesita |
|---|---|---|
| Despertar la función | 1 a 2 segundos, en la primera llamada | Menos arranques en frío |
| Abrir una conexión nueva | 300 a 500 ms por pregunta | Reutilizar conexiones abiertas |
| Buscar por significado | Menos de 80 ms | Nada por ahora |
| Leer y filtrar archivos | 200 a 500 ms | Filtrar antes de buscar |
| Escribir la respuesta | Varios segundos | Darle al modelo solo lo que sirve |

## Tres bases de datos, tres fortalezas
| Tipo | Qué hace mejor | Qué cuidar |
|---|---|---|
| Relacional con vectores | Junta texto, significado y filtros en una consulta | Las conexiones y crecer en un solo servidor |
| Buscador | Reparte la carga entre varias máquinas | Otro servicio que pagar y cuidar |
| De grafos | Sigue relaciones explícitas entre temas | Alguien debe armar antes las relaciones |

## Más a fondo
- **Cuando lo correcto es «no está»**: La búsqueda por significado siempre trae algo, aunque el tema no exista. La de palabra exacta puede regresar vacía, y ese vacío vale mucho. Si ningún texto menciona focas, el tutor puede decir que no lo tiene en lugar de hablar de tortugas.
- **El parche que ya existía**: El tutor ya le pedía a otro modelo que reordenara los resultados y quitara los malos. Ayudaba, pero sumaba espera y costo a cada pregunta. La propuesta fue traer mejores textos desde el principio, para tener menos que limpiar después.
- **Cómo estaba cortado el material**: Cada documento estaba cortado en pedazos de unos 500 tokens, con 100 repetidos entre uno y otro para no partir las ideas. Cada pedazo se volvía una lista de 1,024 números que representan su significado. Esas listas son las que se comparan con la pregunta.
- **¿Aguantaría más alumnos?**: Calculamos mil personas preguntando a la vez y un millón de fragmentos. En papel, la misma base aguanta si se le da más capacidad. Es un cálculo, no una prueba de carga, y así hay que leer el informe antes de prometer algo.
- **Por qué no irse directo a un grafo**: Un grafo sigue relaciones reales: este tema pertenece a este curso. Ataca la confusión de raíz. Pero antes alguien tiene que sacar esas relaciones de todo el material y mantenerlas. El paso más sencillo era probar dos búsquedas en la base que ya tenían.
- **Una base que se duerme**: Una base sin servidor puede bajar su capacidad o pausarse cuando nadie la usa. Ahorra dinero, pero el primer alumno del día lo paga con espera. La revisión explicó qué ajuste lo controla, para que la empresa eligiera entre ahorrar y contestar rápido.

## Herramientas
Amazon Bedrock · Aurora PostgreSQL · pgvector · AWS Lambda

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
