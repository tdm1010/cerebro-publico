---
id: lakehouse-analyst-agent
tipo: proyecto
titulo: Agente Lakehouse Analyst
resumen: Pregúntale lo que sea a los datos de tu empresa
origen: pagina
---

# Agente Lakehouse Analyst

## Qué es
Le preguntas a los datos de tu empresa en Teams o WhatsApp. El agente confirma quién eres, escribe el SQL y explica el resultado, solo con lo que tu puesto te deja ver. Ya funciona con datos de ejemplo. Fechas: 2026.

## El reto
Los equipos de negocio esperan días por un reporte para contestar una sola pregunta. Y cuando se conecta un chat a los datos de la empresa, aparece otro problema: quién puede ver qué.

## Qué hice
- Lo diseñé y lo programé todo: el agente, los canales, los permisos y la infraestructura.
- Separé el agente de los canales. Cada canal tiene un adaptador que traduce sus mensajes, así WhatsApp entró sin tocar al agente.
- Puse los permisos en los datos, por empresa, por tabla y por columna. Si una pregunta necesita algo que no puedes ver, el agente lo dice antes de escribir la consulta.
- Resolví cómo saber quién pregunta: en Teams, con la cuenta del trabajo; en WhatsApp, solo con números registrados.
- Le di a cada canal su formato. En Teams ordenas una tabla y cambias de página sin volver a llamar a la IA.
- Hice que recuerde la conversación y que trabaje en segundo plano, para que una consulta larga no se corte.

## Arquitectura, paso a paso
1. Donde preguntas: Teams (Azure); WhatsApp
2. Cada canal tiene su traductor (AWS Lambda)
3. Confirma quién eres (Entra ID + Cognito)
4. El agente convierte la pregunta en SQL (Bedrock AgentCore)
5. Lo que tu puesto te deja ver (Lake Formation)
6. La consulta corre sobre los datos (Athena + Iceberg)
7. El resultado, con el formato de cada canal

## Por qué está hecha así
El agente no sabe desde qué canal le preguntas, y no puede mostrar lo que tu puesto no permite, porque los permisos viven en los datos.

## Componentes
- **Adaptadores de canal**: Uno para Teams y otro para WhatsApp. Reciben, traducen y contestan.
- **Amazon Bedrock AgentCore**: Corre al agente, que convierte la pregunta en SQL y explica el resultado.
- **Microsoft Entra ID + Amazon Cognito**: Confirman quién pregunta y qué puesto tiene.
- **AWS Lake Formation**: Decide qué tablas y columnas puede ver cada puesto.
- **Amazon S3 + Apache Iceberg + Athena**: S3 guarda los datos en tablas Iceberg y Athena corre la consulta, sin un servidor que cuidar.
- **Amazon DynamoDB**: Recuerda la conversación y la última tabla.
- **Terraform**: Vuelve a instalar todo en la cuenta de otra empresa, en AWS y Azure.

## Resultado
Ya contesta en Teams y en WhatsApp, con datos de ejemplo de tres tipos de empresa: comercio, farmacia y clínica. Está hecho para instalarse en la cuenta de cada empresa.

## Lo que aprendí
Los permisos van en los datos, no en las instrucciones que le das a la IA.

## Más a fondo
- **Respuestas largas**: la puerta de entrada de la nube corta a los 29 segundos y una consulta puede tardar más. Por eso el canal avisa que ya está trabajando, el agente sigue en segundo plano y la respuesta llega cuando está lista.
- **Un solo agente, muchos canales**: el agente nunca sabe si le hablan por Teams o por WhatsApp. WhatsApp entró después y al agente no se le cambió nada.
- **Credenciales dañadas**: una credencial puede estar vigente y dañada a la vez. El sistema distingue los dos casos y se recupera solo.
- **Cómo mejoró**: con una lista fija de preguntas. En la primera ronda contestó bien poco más de la mitad; cada falla de la lista dijo qué arreglar.
- **Cómo está armado el agente**: con Strands Agents, sobre Bedrock AgentCore, con Claude como modelo.
- **Qué haría distinto**: registrar el uso y el costo desde el primer día.

## Herramientas
Amazon Bedrock · Bedrock AgentCore · Amazon Athena · Apache Iceberg · AWS Lake Formation · Azure · Terraform

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[demo-lakehouse-analyst|Demo del Lakehouse Analyst]]
