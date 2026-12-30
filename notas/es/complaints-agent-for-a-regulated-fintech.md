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
Una fintech regulada contestaba quejas y solicitudes a mano. Diseñé la arquitectura de un agente que quita los datos personales antes de que los vea la IA y le pasa a una persona lo que no tiene seguro. Fechas: 2026.

## Ficha
- **Mercado**: Servicios financieros
- **Empresa**: Una fintech regulada que atiende a personas y a empresas
- **Tipo de trabajo**: Diseño de arquitectura y propuesta
- **Mi papel**: Diseñé la arquitectura, la seguridad, el plan y la propuesta
- **Tamaño**: Unos cientos de tickets al mes, y un plan de 21 hitos y 182 tareas
- **A quién le sirve**: Cualquier negocio regulado que quiera contestar con IA sin exponer los datos de sus clientes

## El reto
Llegaban mezcladas las quejas de personas y de empresas, con reglas distintas. Un chatbot sin controles no era opción.

## Qué hice
- Diseñé la arquitectura, la seguridad, el plan y la propuesta.
- Quité los datos personales antes del modelo: lo que no entra no se filtra.
- Calculé la confianza en código, para que el modelo no decida si se cree a sí mismo.
- Agregué un interruptor que manda todo a personas si algo sale mal, y un tope de gasto.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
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
Una arquitectura completa, con más de 30 amenazas revisadas, una guía para 12 tipos de incidente y el plan de trabajo.

## Números
- **75** tickets de referencia planeados para cada cambio
- **30+** amenazas revisadas en el diseño
- **12** tipos de incidente en la guía
- **182** tareas en el plan de trabajo

## Lo que aprendí
En un sector regulado, la seguridad se diseña primero y con el equipo de seguridad del cliente en la mesa.

## Qué tenía que pasar antes de salir
| Prueba | Con qué | Qué debía cumplir |
|---|---|---|
| Casos de referencia | 75 tickets con su respuesta correcta | 85 % de categorías correctas y cero datos filtrados |
| Todas las categorías | 100 tickets inventados | Cubrir a personas y a empresas |
| De punta a punta | 18 tickets | Unos resueltos y otros pasados a una persona |
| Ataques | 20 intentos de engañarlo | Bloquearlos todos |
| Carga | 500 tickets por hora durante media hora | Aguantar sin rechazar ninguno |

## Salir poco a poco
| Etapa | Tickets para el agente | Para avanzar |
|---|---|---|
| Primeras 24 horas | 10 % | Pocos errores, a tiempo y sin incidentes graves |
| Siguientes 24 horas | 50 % | Las mismas condiciones, con más volumen |
| Salida completa | 100 % | Aviso formal de salida y guardia compartida |
| Siguientes 72 horas | 100 % | Los dos equipos de guardia, revisando cada dos horas |

## Más a fondo
- **Dos tickets, dos finales**: Una persona pregunta algo que está en los documentos oficiales. El agente lo encuentra, el código le da confianza alta y la respuesta sale. Una empresa manda un reclamo poco común. La búsqueda encuentra poco, la confianza baja y le llega a una persona, con la categoría y el motivo ya escritos.
- **De dónde sale la confianza**: Mezcla tres señales: qué tan bueno es el documento que encontró, qué tan claro cae el ticket en una categoría y si la respuesta tiene sentido con las dos cosas. La tercera pesa menos que las otras. Los pesos eran un punto de partida y se ajustarían con tickets reales.
- **La prueba que detiene un cambio**: Los 75 tickets de referencia, 40 de personas y 35 de empresas, correrían en cada cambio. Ocho traían datos personales a propósito. Si bajaba la calificación de categorías o se colaba un solo dato, el cambio no salía. Cada resultado se guardaba con la versión de sus instrucciones.
- **Cuánto se guarda cada cosa**: La memoria del agente dura 24 horas. El ticket, ya sin datos personales, se borra a los 30 días. El registro de auditoría se queda siete años y no se puede borrar. Son distintos a propósito: uno sirve para contestar, otro para operar y el último para explicar qué pasó.
- **Qué hacer cuando algo falla**: El diseño traía más de 30 amenazas revisadas y una guía para 12 tipos de incidente, la mitad de infraestructura y la mitad de datos. Cada una de las nueve alarmas llevaba a una página de esa guía. Una alarma que no dice qué hacer solo despierta a la gente.
- **Qué cambiaría con más tickets**: Con unos cientos de tickets, el buscador de documentos es cerca de 70 % del costo estimado de nube, y cuesta lo mismo aunque nadie escriba. Con diez veces más tickets, el total crecería menos de la mitad. Con poco volumen, el buscador es lo primero que hay que revisar.
- **Por dónde empieza**: La primera versión se enfoca en la mesa de ayuda. WhatsApp, la aplicación, la memoria de largo plazo y la recuperación en otra región van en etapas siguientes. El agente también tiene temas cerrados: no da consejos de inversión ni legales, aunque el cliente insista.

## Herramientas
Amazon Bedrock AgentCore · Bedrock Guardrails · Amazon Comprehend · MCP · Terraform

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
- [[agents-for-a-cybersecurity-company|Agentes para una empresa de ciberseguridad]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
