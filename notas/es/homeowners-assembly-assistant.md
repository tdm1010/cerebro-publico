---
id: homeowners-assembly-assistant
tipo: proyecto
titulo: Asistente para asambleas de vecinos
resumen: Una propuesta: todos preguntan al mismo tiempo
claves: assembly, asamblea, asambleas, neighbors, vecinos, homeowners, condominio, edificio, building, real, estate, inmobiliario, whatsapp, twilio, peak, pico, queue, cola, support, soporte, minutes, actas
origen: pagina
---

# Asistente para asambleas de vecinos

## Qué es
El día de una asamblea de vecinos todos piden acceso a la vez y el soporte se satura. El equipo propuso un asistente en WhatsApp que contesta lo simple con reglas y le deja a la IA solo lo difícil. Fue una propuesta: no se construyó. Fechas: 2025.

## El reto
Todo el trabajo llega en unas horas, y la mayoría de las preguntas son las mismas.

## Qué hice
- El equipo propuso una fila que recibe todos los mensajes y los reparte al ritmo que el sistema aguanta.
- Separamos las preguntas simples de las ambiguas antes de usar IA.
- Agregamos una revisión antes de enviar: que la respuesta esté completa y no muestre datos privados.
- Planeamos una versión para la mesa de ayuda, que cierra la solicitud o se la pasa a una persona.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **El vecino**
   - Escribe por WhatsApp (WhatsApp + Twilio): Desde la misma aplicación que ya usa. No hay nada que instalar. Sigue: Entra el mensaje.
   - Entra el mensaje (API Gateway + Lambda): Recibe cada mensaje y lo deja en la fila. Sigue: Una fila para el pico.
2. **Orden**
   - Una fila para el pico (Amazon SQS): Guarda los mensajes cuando todos escriben a la vez. Sigue: ¿Simple o difícil?.
   - ¿Simple o difícil? (AWS Lambda): Un clasificador con reglas decide el camino, sin IA. Sigue: Lo simple, directo, Lo ambiguo, con IA.
3. **Respuesta**
   - Lo simple, directo (DocumentDB): Se busca en la base de datos y se contesta. Sigue: Una última revisión.
   - Lo ambiguo, con IA (Bedrock Agents): El agente entra solo cuando las reglas no alcanzan. Sigue: Una última revisión.
4. **Antes de salir**
   - Una última revisión (Un paso aparte): Revisa la privacidad y que la respuesta esté completa. Sigue: Llega la respuesta.
   - Llega la respuesta (WhatsApp): En la misma conversación donde preguntó el vecino.

## En todo el sistema
- El estado de cada conversación (DynamoDB)
- Actas y evidencia (Amazon S3)

## Por qué está hecha así
Lo difícil no es contestar, sino contestarles a todos en la misma hora. La fila se encarga del pico, y las reglas le dejan a la IA solo lo que la necesita.

## Qué se decidió y por qué
- **Una fila en la entrada**: El día de la asamblea todo llega junto. La fila guarda cada mensaje hasta que se puede contestar.
- **Reglas primero e IA después**: Una pregunta repetida no necesita un modelo. La IA entra solo cuando la pregunta es ambigua.
- **Revisar antes de enviar, y no después**: Cuando un mensaje sale por WhatsApp, ya lo leyeron.

## Qué podía fallar y cómo lo resuelve el diseño
- **Que todos escriban a la vez**: La fila absorbe el pico, así que no se pierde ningún mensaje aunque la respuesta tarde un poco más.
- **Una respuesta que muestre datos privados**: Un paso aparte revisa la privacidad y que no falte nada antes de que salga.

## Resultado
Se quedó en propuesta. No hay resultados medidos.

## Lo que aprendí
Si la mayoría de las preguntas se repiten, empieza con reglas. La IA es para el resto.

## Herramientas
Twilio · Amazon API Gateway · Amazon SQS · AWS Lambda · Amazon Bedrock · DocumentDB · DynamoDB · Amazon S3

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
