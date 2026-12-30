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

## Ficha
- **Mercado**: Comercio con sucursales
- **Empresa**: Una empresa con sucursales que atiende en mostrador
- **Hasta dónde llegó**: Diseño, no construido
- **Mi papel**: Lo diseñé y tomé las decisiones
- **Tamaño**: 8 hitos, con un piloto final en 1 a 3 sucursales; hoy un supervisor cubre unas 5
- **A quién le sirve**: Cualquier negocio que quiere saber cómo atiende sin vigilar con cámaras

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

## Números
- **1–2 s** para contestar en el mostrador, como meta
- **2–3** sugerencias por atención, por diseño

## Lo que aprendí
Antes de construir lo que te piden, averigua para qué lo necesitan.

## Una visita, momento por momento
| Momento | Qué ve el cajero | Qué queda anotado |
|---|---|---|
| Llega el cliente | Un botón de «nueva atención» | Sucursal y hora |
| Da su teléfono o correo | Lo que suele comprar, si dio permiso | Quién es y su permiso |
| Dice qué busca | 2 o 3 sugerencias que sí hay | Qué pidió y qué se sugirió |
| Tiene una duda | Una respuesta sobre el producto o la oferta | La pregunta |
| Paga, o se va | La venta de siempre | Si compró y qué |

## Lo que pidieron y lo que diseñé
| Pregunta | El supervisor que pidieron | El copiloto que diseñé |
|---|---|---|
| ¿A quién le sirve primero? | Al equipo central | Al cajero |
| ¿Cuándo actúa? | Después de la falla | Mientras el cliente está ahí |
| ¿Y si nadie ofrece la promoción? | Manda una alerta | La muestra a tiempo |
| ¿Qué deja? | Una lista de fallas | Qué piden y qué se vende |

## Más a fondo
- **Un número que lo une todo**: Cada atención recibe un número, y la caja lo pone en el ticket. Después se juntan los dos registros. Así se sabe si la sugerencia terminó en venta, sin pedirle al cajero que llene un reporte y sin adivinar por la hora.
- **De dónde salen las sugerencias**: De tres listas preparadas antes: lo que más se vende en esa sucursal, lo que suele comprarse junto y lo que prefieren clientes parecidos. La IA las combina con lo que la persona pide. Cada cuánto actualizarlas, diario o casi en vivo, quedó por probar.
- **Cuando una sucursal repite una falla**: Una falla sola no dispara nada. Si una sucursal falla en lo mismo varias veces, el equipo central recibe un aviso. Cuántas veces, y qué pasos cuentan, lo tenía que decidir la gente de operación y no el sistema.
- **Qué quedó fuera a propósito**: El video. Se pidió como visión a futuro, y el diseño le deja lugar como una fuente más sobre el mismo registro. Pero es caro y no ayuda a vender, así que no entró en la primera versión. Tampoco entró un personaje que habla.
- **Poco nuevo, mucho reutilizado**: La ficha del cliente, la consulta de existencias, la base de IA y los tableros venían de otras partes del programa. Solo cuatro cosas eran nuevas: el panel en la caja, las sugerencias, el registro de cada atención y la capa que lo revisa.
- **Qué había que medir primero**: La primera tarea del plan era tomarle el tiempo a una respuesta real en el mostrador. La meta era de 1 a 2 segundos, con un modelo pequeño y rápido e instrucciones cortas. Nunca se midió, así que esa cifra sigue siendo meta y no resultado.

## Herramientas
Strands Agents · Amazon Bedrock AgentCore · Amazon API Gateway · DynamoDB · dbt · Amazon Athena · Amazon EventBridge · Amazon Data Firehose · Apache Iceberg · Amazon QuickSight

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
