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
En una empresa de alimentos, algunos pedidos se perdían entre la app de ventas y el sistema de gestión, y nadie se enteraba a tiempo. Diseñé la arquitectura de una solución para detectarlos y avisar en Teams. Fechas: 2026.

## Ficha
- **Mercado**: Alimentos
- **Empresa**: Una empresa de alimentos que vende con vendedores en campo
- **Tipo de trabajo**: Diseño de arquitectura y propuesta
- **Mi papel**: Líder técnico: diseñé la arquitectura, el plan y los costos
- **Tamaño**: Miles de pedidos al día y cientos de vendedores, con una revisión cada 15 minutos
- **A quién le sirve**: Cualquier negocio donde el pedido nace en un sistema y se surte desde otro

## El reto
Unos pedidos no llegaban y otros se quedaban bloqueados. Se descubrían en revisiones a mano, cuando el cliente ya estaba esperando.

## Qué hice
- Diseñé la arquitectura, el plan y los costos, como líder técnico.
- Puse primero la detección y dejé el chat como apoyo.
- Elegí reglas simples en lugar de machine learning: el problema es claro y se debe poder explicar.
- Dejé por escrito qué contesta el agente y qué no.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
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
Una arquitectura completa, con su plan y sus costos. Está pensada para revisar cada 15 minutos lo que se revisaba a mano dos veces al día.

## Números
- **15 min** entre revisiones, según el diseño
- **5** tipos de aviso
- **100 %** de lo que encuentra la revisión manual, como meta
- **≤ 8 s** para contestar 90 % de las preguntas, como meta

## Lo que aprendí
El valor suele estar en el aviso, no en el chat.

## Los cinco avisos y a quién le tocan
| Aviso | Qué pasó | Quién actúa |
|---|---|---|
| No llegó | Más de 20 minutos y no aparece en el ERP | El equipo interno de soporte |
| Bloqueo de cartera | El crédito del cliente detiene el pedido | Cartera |
| Bloqueo de inventario | No hay producto suficiente para surtirlo | Planeación de demanda |
| Bloqueo por regla comercial | No cumple una condición comercial | El área comercial |
| Bloqueo de logística | No se puede programar la entrega | Logística |

## Qué contesta el asistente y qué no
| Pregunta | ¿La contesta? | Por qué |
|---|---|---|
| ¿Qué pasó con este pedido? | Sí | Ve el pedido en los dos sistemas |
| ¿Qué significa este código de bloqueo? | Sí | Tiene el catálogo y el área a la que hay que llamar |
| ¿Cuáles de mis pedidos de hoy faltan? | Sí | La consulta filtra por vendedor |
| ¿Cuál fue el error técnico exacto? | No | Eso está en registros que no lee |
| ¿Cuándo llega el camión? | No | No está conectado a transporte ni a almacén |
| ¿Cómo van las ventas? | No | Eso es análisis, y es otro proyecto |

## Más a fondo
- **Un pedido perdido, paso a paso**: Un vendedor toma un pedido y nunca llega al ERP. Cuando pasa de 20 minutos, la siguiente revisión lo encuentra y lo marca como nuevo. El equipo recibe el aviso, le pregunta al asistente por ese pedido y mueve la alerta: en investigación, escalada y, al final, resuelta.
- **Antes: dos revisiones al día**: Una persona comparaba los dos sistemas a mano dos veces al día, unos 8 minutos cada vez. El trabajo era corto; el problema era la espera. Un pedido que fallaba justo después de una revisión quedaba escondido hasta la siguiente. El diseño revisaba cada 15 minutos, unas 96 veces al día.
- **Qué dice el aviso**: Cada aviso trae el total, cuántos hay de cada tipo, los primeros diez pedidos afectados y una liga para preguntar por ellos. La lista llega solo a diez para que se lea de un vistazo. Lo demás queda en una tabla que se puede auditar después.
- **Cómo se prueba, según el plan**: Primero, cuatro escenarios inventados: tres deben avisar y el pedido sano debe quedarse callado. Después, 100 pedidos al azar comparados entre el origen y la copia. Luego, tres días en paralelo con la revisión manual y dos semanas con 10 a 15 personas. Es el plan de pruebas del diseño.
- **Lo más riesgoso iba primero**: Leer solo los cambios depende de permisos, de la edición de la base de datos y de una ventana de mantenimiento. Si falta algo de eso, todo lo demás espera. Por eso el plan empezaba con una sola tabla piloto, antes de construir los avisos o el asistente.
- **Una herramienta que prometía de más**: Una de las cuatro herramientas iba a explicar por qué no llegó un pedido. Pero solo ve el estado del pedido, no los registros internos de la integración. Le cambié el nombre a inspeccionar el pedido, para que nadie esperara una causa que no puede dar.
- **Qué le toca a una persona**: El asistente avisa y explica. Reenviar un pedido, cambiar un dato o escalar un caso lo decide una persona. Para crecer a toda la empresa, el diseño ya anota lo que sigue: inicio de sesión de la empresa, más de una zona de disponibilidad y acceso a los registros de la integración.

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
