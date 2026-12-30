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

## Lo que aprendí
Antes de sumar otro buscador, hay que compararlo con la base que ya tienes.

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
