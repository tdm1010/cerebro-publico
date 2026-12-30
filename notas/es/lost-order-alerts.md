---
id: lost-order-alerts
tipo: proyecto
titulo: Avisos de pedidos perdidos
resumen: Un diseño: avisa antes de que llame el cliente
claves: orders, pedidos, lost, perdidos, food, alimentos, erp, teams, alerts, avisos, sales, ventas, vendedores, cdc
origen: pagina
---

# Avisos de pedidos perdidos

## Qué es
En una empresa de alimentos, algunos pedidos se perdían entre la app de ventas y el sistema de gestión, y nadie se enteraba a tiempo. Diseñé la solución que los detecta y avisa en Teams. Es un diseño: no se construyó. Fechas: 2026.

## El reto
Unos pedidos no llegaban y otros se quedaban bloqueados. Se descubrían en revisiones a mano, cuando el cliente ya estaba esperando.

## Qué hice
- Diseñé la arquitectura, el plan y los costos, como líder técnico.
- Puse primero la detección y dejé el chat como apoyo.
- Elegí reglas simples en lugar de machine learning: el problema es claro y se debe poder explicar.
- Dejé por escrito qué contesta el agente y qué no.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **Dos sistemas**
   - La app de ventas (Su base de datos): Donde nace el pedido. Sigue: Copia lo que cambió.
   - El ERP (Sistema de gestión): A donde debe llegar. A veces no llega, o se queda bloqueado. Sigue: Copia lo que cambió.
2. **Solo los cambios**
   - Copia lo que cambió (AWS DMS): Lee el registro de cambios, sin cargar a los sistemas de producción. Sigue: El pedido completo.
   - El pedido completo (Iceberg + Athena): Une lo que dice la app con lo que dice el ERP. Sigue: Revisa cada 15 minutos, Ayuda a investigar.
3. **Avisa solo**
   - Revisa cada 15 minutos (EventBridge + Lambda): Reglas fijas: no llegó en 20 minutos, o está bloqueado. No repite avisos. Sigue: Aviso en el chat del equipo.
   - Ayuda a investigar (Bedrock + MCP): Usa consultas fijas. El modelo no escribe SQL. Sigue: Aviso en el chat del equipo.
4. **Donde ya están**
   - Aviso en el chat del equipo (Microsoft Teams): Si no hay nada que avisar, silencio. Cada vendedor ve solo lo suyo.

## En todo el sistema
- Alarma si la copia se detiene: el silencio parecería «todo bien»
- AWS y Azure como código (Terraform)

## Por qué está hecha así
Primero los avisos y después el chat. Si hay que preguntar, el pedido ya se perdió.

## Qué se decidió y por qué
- **Reglas y no machine learning**: Si se puede explicar con una regla, es más seguro.
- **Leer los cambios, sin tocar los sistemas**: Para no frenar a los que venden.
- **Vigilar al vigilante**: La alarma más importante es la que dice que la copia se detuvo.

## Qué podía fallar y cómo lo resuelve el diseño
- **El primer diseño giraba alrededor del chat**: En la tercera versión lo volteé: primero el aviso.

## Resultado
Llegó hasta propuesta, con un taller de dos días planeado para probarla. No hay resultados, porque no se construyó.

## Lo que aprendí
El valor suele estar en el aviso, no en el chat.

## Herramientas
AWS DMS · Apache Iceberg · Amazon Athena · AWS Lambda · Amazon Bedrock · MCP · Microsoft Teams · Terraform

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
