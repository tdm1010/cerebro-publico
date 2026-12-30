---
id: complaints-agent-for-a-regulated-fintech
tipo: proyecto
titulo: Agente de quejas para una fintech regulada
resumen: Un diseño: la seguridad fue primero
claves: complaints, quejas, requests, solicitudes, tickets, support, soporte, customer, service, fintech, regulated, regulada, personal, data, datos, personales, guardrails, human, escalate, escalar
origen: pagina
---

# Agente de quejas para una fintech regulada

## Qué es
Una fintech regulada contestaba quejas y solicitudes a mano. Diseñé un agente que quita los datos personales antes de que los vea la IA y le pasa a una persona lo que no tiene seguro. Es un diseño: no se construyó. Fechas: 2026.

## El reto
Llegaban mezcladas las quejas de personas y de empresas, con reglas distintas. Un chatbot sin controles no era opción.

## Qué hice
- Diseñé la arquitectura, la seguridad, el plan y la propuesta.
- Quité los datos personales antes del modelo: lo que no entra no se filtra.
- Calculé la confianza en código, para que el modelo no decida si se cree a sí mismo.
- Agregué un interruptor que manda todo a personas si algo sale mal, y un tope de gasto.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **Entrada segura**
   - Un ticket nuevo (Mesa de ayuda): Quejas y solicitudes de personas y de empresas, todas mezcladas. Sigue: Revisa quién llama.
   - Revisa quién llama (WAF + API Gateway): Comprueba la firma y rechaza los mensajes viejos. Sigue: Tapa los datos personales.
2. **Antes de la IA**
   - Tapa los datos personales (Amazon Comprehend): Tarjeta, identificación y teléfono se cambian por una marca. Lo que no entra no se filtra. Sigue: Fila.
   - Fila (Amazon SQS): Si algo falla, el ticket no se pierde. Sigue: Clasifica y responde.
3. **Agente**
   - Clasifica y responde (Strands + AgentCore): Cuatro herramientas: clasificar, buscar, responder y escalar. Sigue: Busca en lo oficial, Lo decide el código.
   - Busca en lo oficial (Bedrock Knowledge Base): Con un filtro, para que a una persona no le toque una regla de empresas.
4. **¿Qué tan seguro está?**
   - Lo decide el código (Confianza en código): El modelo no decide si se cree a sí mismo. Con empresas, la vara es más alta. Sigue: Responde, Lo pasa a una persona.
5. **Dos salidas**
   - Responde (Guardrails): La respuesta se revisa una vez más antes de salir.
   - Lo pasa a una persona: Con un resumen, para que no empiece de cero.

## En todo el sistema
- Un interruptor que apaga al agente en 30 segundos
- Se detiene si el gasto se dispara
- Registro que no se puede borrar (CloudTrail)
- Todo como código (Terraform)

## Por qué está hecha así
En una empresa regulada, la seguridad se diseña primero y con el equipo de seguridad en la mesa.

## Qué se decidió y por qué
- **Un agente con cuatro herramientas**: El flujo es corto. Varios agentes habrían sido más difíciles de auditar.
- **Más exigencia con empresas**: Ahí un error cuesta más, así que pasa antes a una persona.
- **Partes que se pueden quitar**: El cliente ajusta el alcance sin romper la base.

## Resultado
Llegó hasta propuesta, con análisis de amenazas y manual de incidentes. No hay resultados, porque no se construyó.

## Lo que aprendí
En un sector regulado, la seguridad se diseña primero y con el equipo de seguridad del cliente en la mesa.

## Herramientas
Amazon Bedrock AgentCore · Bedrock Guardrails · Amazon Comprehend · MCP · Terraform

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
- [[agents-for-a-cybersecurity-company|Agentes para una empresa de ciberseguridad]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
