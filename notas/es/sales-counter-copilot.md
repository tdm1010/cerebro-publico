---
id: sales-counter-copilot
tipo: proyecto
titulo: Copiloto del mostrador
resumen: Un diseño: ayuda a vender y muestra cómo se atiende
claves: counter, mostrador, copilot, copiloto, cashier, cajero, sales, ventas, supervisor, supervision, service, servicio, branches, sucursales, protocol, protocolo, recommendation, recomendacion, strands, agentcore, quicksight, firehose
origen: pagina
---

# Copiloto del mostrador

## Qué es
Una empresa con sucursales pidió un supervisor que vigilara si se cumplían los protocolos. Diseñé otra cosa: un copiloto que ayuda al cajero a vender y que, con esos mismos datos, muestra cómo se atiende. Es un diseño: no se construyó. Fechas: 2026.

## El reto
Vigilar no vende. Y nadie sabía qué pedía el cliente ni si la venta se cerraba.

## Qué hice
- Diseñé la solución y tomé las decisiones.
- Cambié el enfoque: en lugar de vigilar al cajero, ayudarle.
- Dejé las recomendaciones calculadas desde antes, para que nadie espere en el mostrador.
- Ligué cada atención con su ticket, para saber si hubo venta.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **El mostrador**
   - Un panel en la caja (Punto de venta): El cajero abre una atención sin cambiar de pantalla. Sigue: La entrada.
   - La entrada (API Gateway): Lleva la consulta al copiloto. Sigue: Sugiere qué ofrecer.
2. **El copiloto**
   - Sugiere qué ofrecer (AgentCore + Strands): Identifica al cliente si dio permiso, revisa existencias y sugiere. Sigue: Sugerencias ya preparadas, Cada atención se anota.
   - Sugerencias ya preparadas (DynamoDB + dbt): Se calculan desde antes, para que la respuesta sea inmediata.
3. **El registro**
   - Cada atención se anota (EventBridge + Firehose): Sin que el cajero llene algo más. Sigue: Se cruza con el ticket.
   - Se cruza con el ticket (Apache Iceberg): El ticket lleva el número de la atención. Así se sabe si hubo venta. Sigue: Cómo se atiende.
4. **La supervisión**
   - Cómo se atiende (QuickSight): Calificaciones y avisos por sucursal. Sigue: Alguien actúa.
   - Alguien actúa: Ve qué piden los clientes y dónde se pierde una venta.

## En todo el sistema
- Al cliente se le identifica solo con su permiso
- Sin internet, la venta sigue

## Por qué está hecha así
Un sistema que vigila incomoda y no vende. Uno que ayuda se usa, y al usarse deja los datos para supervisar.

## Qué se decidió y por qué
- **Un copiloto, y no cámaras**: El cumplimiento sale de los mismos datos que deja el copiloto al ayudar a vender.
- **Recomendaciones preparadas desde antes, y no en vivo**: La meta en el mostrador era contestar en 1 a 2 segundos. Consultar todo el historial en ese momento tarda más.
- **Sin IA instalada en cada tienda**: Se consideró y se descartó. El copiloto trabaja solo con conexión.

## Qué podía fallar y cómo lo resuelve el diseño
- **Que se caiga internet**: Se apaga el copiloto, pero nunca la venta.
- **Depende de otra pieza**: Necesita un punto de venta propio de la empresa. Por eso quedó entre las últimas partes del programa.

## Resultado
Se quedó en un diseño terminado. No hay resultados, porque no se construyó.

## Lo que aprendí
Antes de construir lo que te piden, averigua para qué lo necesitan.

## Herramientas
Strands Agents · Amazon Bedrock AgentCore · Amazon API Gateway · DynamoDB · dbt · Amazon Athena · Amazon EventBridge · Amazon Data Firehose · Apache Iceberg · Amazon QuickSight

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
