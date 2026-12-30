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
El día de una asamblea de vecinos todos piden acceso a la vez y el soporte se satura. El equipo propuso un asistente en WhatsApp que contesta lo simple con reglas y le deja a la IA solo lo difícil. Fechas: 2025.

## Ficha
- **Mercado**: Administración de condominios
- **Empresa**: Una plataforma de asambleas virtuales de vecinos
- **Tipo de trabajo**: Propuesta de arquitectura
- **Mi papel**: El equipo la propuso
- **Tamaño**: Tres solicitudes resueltas, con varias asambleas a la vez
- **A quién le sirve**: Cualquier equipo de soporte con un día muy cargado

## El reto
Todo el trabajo llega en unas horas, y la mayoría de las preguntas son las mismas.

## Qué hice
- El equipo propuso una fila que recibe todos los mensajes y los reparte al ritmo que el sistema aguanta.
- Separamos las preguntas simples de las ambiguas antes de usar IA.
- Agregamos una revisión antes de enviar: que la respuesta esté completa y no muestre datos privados.
- Planeamos una versión para la mesa de ayuda, que cierra la solicitud o se la pasa a una persona.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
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
Una propuesta de arquitectura pensada para el pico: una fila recibe todos los mensajes, las reglas contestan lo que se repite y una persona toma lo que la IA no resuelve.

## Números
- **5** funciones en el diseño
- **10×** más peticiones a la vez en la prueba de carga planeada

## Lo que aprendí
Si la mayoría de las preguntas se repiten, empieza con reglas. La IA es para el resto.

## Qué podría preguntar un vecino
| Solicitud | Qué revisaría | Qué mandaría |
|---|---|---|
| ¿Cómo entro? | Quién pregunta y para qué asamblea | El enlace y el código de acceso |
| ¿A qué viviendas represento? | Los registros de representación | La lista de viviendas |
| ¿Qué voto quedó registrado? | El historial de votos | El voto registrado |

## Una idea, dos versiones
| Tema | Para la asamblea | Para la mesa de ayuda |
|---|---|---|
| Cómo llega una solicitud | WhatsApp | Mesa de ayuda o WhatsApp |
| De dónde sale la respuesta | Los registros de la asamblea | Documentos en PDF |
| Cómo termina | Sale la respuesta | Se cierra con evidencia o pasa a alguien |

## Más a fondo
- **Un mensaje, paso a paso**: Un vecino escribe «no puedo entrar». La primera función saca del mensaje la vivienda, el nombre y la asamblea, y lo pone en la fila. Otra decide qué tipo de solicitud es, una tercera busca el código y arma la respuesta, y la última la revisa antes de mandarla.
- **Por qué cinco funciones pequeñas**: Recibir, coordinar, clasificar, armar y revisar eran piezas separadas. El día de la asamblea no todas trabajan igual: recibir tiene que ser inmediato, y armar la respuesta puede tardar un poco. Al estar separadas, cada una crece por su cuenta y es más fácil encontrar una falla.
- **Saber en qué va cada mensaje**: Cada mensaje tendría uno de tres estados: en proceso, completado o error. Con eso, el equipo podría ver durante la asamblea cuánta gente seguía esperando, en lugar de enterarse por las quejas. Las actas y la evidencia se guardarían aparte, por si alguien preguntaba después.
- **Cómo se prueba, según el plan**: El plan incluye tres pruebas antes de abrirlo a los vecinos: el camino completo con datos de ejemplo, fallas provocadas a propósito, como respuestas lentas y conexiones perdidas, y una carga de diez veces más peticiones al mismo tiempo. La última es la más importante, porque el problema es el pico.
- **La versión para una mesa de ayuda**: La misma idea se planeó para solicitudes de soporte. El asistente buscaría la respuesta en documentos PDF y preguntaría si el problema quedó resuelto. Si sí, cerraría la solicitud con evidencia. Si no, se la asignaría a una persona con todo lo que ya se dijo.
- **Por qué empieza con poco**: La propuesta resuelve primero lo más repetido, y solo por WhatsApp. Otros canales, varios idiomas y documentos que no sean PDF se agregan después, cuando ya se vio qué pregunta de verdad la gente.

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
