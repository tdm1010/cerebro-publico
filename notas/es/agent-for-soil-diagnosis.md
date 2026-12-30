---
id: agent-for-soil-diagnosis
tipo: proyecto
titulo: Agente para diagnóstico de suelos
resumen: Documentos técnicos y datos del campo, en una respuesta
claves: agriculture, agricola, campo, soil, suelo, suelos, crops, cultivos, agtech, agro, mongodb, pgvector, farm
origen: pagina
---

# Agente para diagnóstico de suelos

## Qué es
Una empresa de tecnología agrícola quería respuestas de IA con sus propios documentos y datos. Lideré una prueba de concepto de un agente que elige dónde buscar: en los documentos o en los datos del campo. Fechas: 2025.

## Ficha
- **Mercado**: Tecnología agrícola
- **Empresa**: Una empresa de tecnología agrícola que analiza suelos
- **Hasta dónde llegó**: Prueba de concepto, entregada y aceptada
- **Mi papel**: Lideré el proyecto
- **Tamaño**: 2 buscadores comparados con las mismas 16 preguntas y 41 casos de prueba diseñados
- **A quién le sirve**: Cualquier empresa que combina manuales con mediciones propias

## El reto
El conocimiento estaba en documentos y las mediciones en una base de datos. Un chat genérico no conocía ninguno de los dos.

## Qué hice
- Lideré el proyecto.
- Separamos dos herramientas: una para documentos y otra para datos.
- Comparamos dos formas de buscar por significado, en costo y desempeño.
- Comparamos las respuestas con y sin los documentos de la empresa.

## Arquitectura, paso a paso
1. **La pregunta**
   - La app de la empresa: Manda la pregunta y recibe la respuesta. Sigue: Decide dónde buscar.
2. **Agente**
   - Decide dónde buscar (Strands + AgentCore): Elige entre dos herramientas: documentos o datos. Sigue: Razona y escribe, Documentos técnicos, Datos del campo, Historial.
   - Razona y escribe (Amazon Bedrock): Sin ajustar el modelo: para esta etapa bastó un buen contexto.
3. **Dos herramientas**
   - Documentos técnicos (Aurora + pgvector): Se comparó con un buscador aparte, en costo y desempeño.
   - Datos del campo (MongoDB): La base que la empresa ya tenía.
   - Historial (DynamoDB): Fuera del agente, para que no se pierda si se reinicia.

## En todo el sistema
- Secretos guardados aparte (Secrets Manager)
- Todo como código (CloudFormation)

## Por qué está hecha así
Los documentos y los datos son preguntas distintas. Con dos herramientas separadas se sabe de dónde salió cada respuesta.

## Qué se decidió y por qué
- **La base de datos de siempre, con vectores**: Se comparó con un buscador aparte, en costo y desempeño.
- **Sin entrenar un modelo propio**: Primero hay que saber si basta con un buen contexto.

## Resultado
La prueba de concepto se entregó y se aceptó, con un manual de cómo se debe comportar el agente. La pantalla para los usuarios quedó fuera del alcance.

## Números
- **16** preguntas hechas a los dos buscadores
- **41** casos de prueba diseñados
- **7** tipos de falla encontrados en el chat anterior
- **30** mensajes recientes que toma en cuenta

## Lo que aprendí
Antes de sumar otro buscador, hay que compararlo con la base que ya tienes.

## Qué fallaba en el chat anterior
| Qué pasaba | Qué tan seguido | Qué tan grave |
|---|---|---|
| Contestaba en otro idioma | Seguido | Alta |
| Cada respuesta venía con otra estructura | Muy seguido | Alta |
| Olvidaba la plática | Seguido | Alta |
| Contestaba temas ajenos al campo | A veces | Alta |
| La respuesta no era de lo que preguntaban | A veces | Alta |
| La respuesta salía cortada | Pocas veces | Media |

## Dos buscadores, las mismas preguntas
| Qué se comparó | Base de datos con vectores | Buscador aparte |
|---|---|---|
| Detalle | Más completa, a veces repetitiva | Más corta y general |
| Preguntas que rechazó | Ninguna en esta prueba | Una |
| Tiempo de respuesta | Parecido | Parecido |
| Renglones dentro de un archivo de datos | No los encontró | No los encontró |
| Mucho volumen y muchos usuarios | No se probó | No se probó |

## Más a fondo
- **La respuesta de los lácteos**: Preguntamos por productos biológicos hechos con bacterias, de los que se usan en el suelo. Los dos buscadores trajeron textos sobre lácteos. Las palabras se parecían y el tema era otro. Por eso un texto parecido es solo un candidato, y el agente debe revisar que sí conteste.
- **Primero el campo, luego el manual**: Cuando la pregunta es de un terreno en particular, el agente carga primero el resultado de ese suelo y después abre los documentos técnicos. Así busca con el dato real en la mano. Al revés, daría un consejo correcto en general que no sirve para ese terreno.
- **Ninguno lee tablas como documentos**: Ninguno de los dos buscadores encontró respuestas que vivían en renglones de un archivo de datos. La búsqueda por significado sirve con texto, no con filas de números. Eso respalda tener dos herramientas: una para documentos y otra que consulta directo las mediciones.
- **Qué dice cuando no sabe**: Tiene permitida una sola búsqueda en documentos por turno, para que no dé vueltas. Si no encuentra nada, dice qué intentó y pide un dato que ayude, solo uno. Nunca le enseña al usuario sus pasos internos.
- **Un manual de modales**: El manual describe seis momentos de la plática, del saludo a un cierre abierto. También dice qué está prohibido: ignorar la experiencia del agricultor, prometer resultados, recomendar sin datos, hablarle con superioridad o salirse del tema. Se entregó igual que el código.
- **Casos de prueba por riesgo**: Diseñamos 41 casos, 22 para el chat y 19 para las recomendaciones, en tres grupos: preguntas de todos los días, preguntas al límite de lo que sabe y preguntas críticas. Los dos últimos grupos importan más, porque una pregunta normal casi siempre sale bien.

## Herramientas
Strands Agents · Amazon Bedrock AgentCore · Aurora PostgreSQL · MongoDB · DynamoDB

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
