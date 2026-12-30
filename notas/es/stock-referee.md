---
id: stock-referee
tipo: proyecto
titulo: Árbitro del inventario
resumen: Un diseño: no vender dos veces la misma última caja
claves: stock, inventory, inventario, existencias, referee, arbitro, reserve, reserva, apartar, last, box, ultima, caja, channels, canales, whatsapp, online, web, counter, mostrador, pharmacy, farmacia, consistency, consistencia, idempotency, dynamodb, streams
origen: pagina
---

# Árbitro del inventario

## Qué es
Una cadena de farmacias quería vender por WhatsApp, en su página y en el mostrador al mismo tiempo. Si cada canal cree que tiene la última caja, se vende dos veces y se le queda mal a un cliente. Diseñé quién decide y en qué momento. Fechas: 2026.

## Ficha
- **Mercado**: Farmacias
- **Empresa**: Una cadena de farmacias con tiendas propias que también quería vender en línea
- **Tipo de trabajo**: Diseño de arquitectura
- **Mi papel**: Lo diseñé y tomé las decisiones
- **Tamaño**: 3 canales de venta y un solo inventario
- **A quién le sirve**: Cualquier negocio que promete la misma pieza en varios lados

## El reto
La tienda sabe qué hay en el anaquel, pero la página y WhatsApp se enteran después. En esos segundos, dos personas pueden comprar lo mismo.

## Qué hice
- Diseñé la solución y tomé las decisiones.
- Separé dos responsabilidades: la tienda decide qué hay físicamente y el árbitro decide qué se puede prometer en línea.
- Hice que WhatsApp y la página le pregunten al árbitro, sin tocar la base de datos.
- Puse a revisión el primer diseño para buscarle fallas, y lo corregí.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
1. **La tienda**
   - El anaquel manda (SQLite): Cada tienda tiene su propia base. Aquí se decide lo que hay físicamente. Sigue: Avisa cada movimiento.
   - Avisa cada movimiento (Captura de cambios): Cada venta y cada entrada se manda a la nube. Sigue: Actualiza la copia.
2. **La copia**
   - Actualiza la copia (AWS Lambda): La meta era ir menos de 10 segundos atrás. Sigue: Contesta «¿hay?».
   - Contesta «¿hay?» (DynamoDB): Una vista hecha para contestar rápido, sin preguntarle cada vez a la tienda. Sigue: Aparta la caja.
3. **El árbitro**
   - WhatsApp y la web piden (AgentCore Gateway): Solo pueden hacer dos cosas: ver si hay y apartar. Sigue: Aparta la caja.
   - Aparta la caja (DynamoDB): Toma lo que hay en la tienda, resta lo ya apartado y deja un colchón. Sigue: Avisa que se apartó.
4. **El pedido**
   - Avisa que se apartó (EventBridge): El pedido empieza solo cuando se confirma la reserva. Sigue: Busca qué tienda entrega.
   - Busca qué tienda entrega (Servicio de pedidos): Sigue cada estado. Si una tienda dice que no, busca otra.

## En todo el sistema
- Un mensaje repetido no cuenta doble
- Cada reserva tiene hora de vencimiento

## Por qué está hecha así
Dos sistemas no pueden tener la última palabra sobre lo mismo. La tienda la tiene sobre el anaquel, y el árbitro sobre lo que se promete en línea.

## Qué se decidió y por qué
- **Dos autoridades, cada una de algo distinto**: La tienda tiene la última palabra sobre el anaquel, y el árbitro sobre lo que se promete en línea. Se descartó una copia aparte del inventario para WhatsApp, porque rompía esa garantía.
- **Apartar todo el carrito o nada**: Un carrito a medias deja cajas atoradas. Y como WhatsApp puede repetir un mensaje, cada petición lleva una clave para no contarla dos veces.
- **La reserva lleva su hora de vencimiento**: La base también puede borrar sola lo vencido, pero puede tardar mucho. Por eso se revisa la hora y no el borrado.
- **El pedido, aparte del agente**: Una conversación dura minutos. Un pedido dura horas, con reintentos y cambios de tienda.

## Qué podía fallar y cómo lo resuelve el diseño
- **El primer diseño se había olvidado de la tienda**: Una revisión que buscaba fallas encontró que nadie había definido cómo se entera la tienda de un pedido y cómo contesta. Se agregó al diseño.
- **Que la caja no esté en el anaquel**: El inventario físico a veces falla. Por eso el «no» de una tienda es parte normal del flujo, y el pedido busca otra.

## Resultado
Una arquitectura con cada decisión por escrito. Una revisión que le buscaba fallas la mejoró: también define cómo se entera la tienda de un pedido y cómo contesta.

## Números
- **10–15 min** dura una reserva sin pago, por diseño
- **< 50 ms** para apartar una caja, como meta
- **48 h** puede tardar la base en borrar lo vencido

## Lo que aprendí
Cuando dos sistemas pueden prometer lo mismo, primero decide cuál tiene la última palabra.

## Los cuatro finales de una reserva
| Final | Qué lo provoca | Qué pasa con la caja |
|---|---|---|
| Pagada | El pago llega a tiempo | Se vuelve venta firme |
| Cancelada | El cliente se arrepiente | Se puede volver a prometer |
| Vencida | Pasan de 10 a 15 minutos sin pago | Se puede volver a prometer |
| Rechazada | La tienda no la encuentra en el anaquel | Se suelta y se busca otra tienda |

## Por qué no basta con copiar más rápido
| Opción | Qué hace bien | Qué le falta |
|---|---|---|
| Copiar más rápido el inventario | Acorta el momento de riesgo | Dos personas todavía pueden coincidir |
| Una copia por canal | Cada canal contesta rápido | Nadie decide quién llegó primero |
| Guardar en memoria (Redis) | Es lo más rápido | Una falla puede borrar reservas |
| Bloquear el renglón en la base central | No vende la caja dos veces | Se hace fila en lo más vendido |
| Escribir solo si alcanza (elegida) | El segundo recibe un no claro | Necesita un colchón por el mostrador |

## Más a fondo
- **Dos personas, una caja, paso a paso**: Una persona pide por WhatsApp y otra por la página, casi al mismo tiempo. Las dos ven que queda una. Las dos peticiones llegan al árbitro, que las atiende una por una. La primera aparta la caja. La segunda recibe un no y la opción de otra tienda cercana, antes de pagar.
- **El mostrador no pide permiso**: Quien está en el mostrador ya tiene la caja en la mano, así que la venta nunca se bloquea: vende y luego avisa. En línea es al revés, porque se promete algo que no se ve. Ahí primero se aparta y después se promete.
- **De qué tamaño debe ser el colchón**: Depende de dos cosas: cuánto puede tardar el aviso de la tienda y qué tan rápido se vende ese producto. En una farmacia conviene que sea mayor, porque una medicina no se cambia así nada más por otra parecida si se acaba. El número exacto sale de medir esas dos cosas en cada tienda.
- **La caja que nadie compró y nadie podía comprar**: La base puede borrar sola las reservas vencidas, pero puede tardar hasta 48 horas. Mientras, la caja se vería ocupada. Por eso el diseño revisa la hora en cada operación, y una tarea que corre más o menos cada minuto devuelve lo vencido.
- **El límite no está en el programa**: Las fuentes de la industria que consulté ponen la precisión del inventario físico cerca de 65 % cuando no hay etiquetas de radio. El árbitro puede cuidar perfecto un número, pero si el anaquel se contó mal, el número está mal. Para mejorar eso hay que contar mejor.
- **Construirlo o comprarlo**: El diseño plantea construir el árbitro. El servicio de pedidos, que elige tienda, sigue cada estado y busca otra si una dice que no, ya existe como producto de varios proveedores. Mi recomendación fue evaluar comprarlo.

## Herramientas
SQLite · DynamoDB · DynamoDB Streams · Amazon EventBridge · AWS Lambda · Amazon Bedrock AgentCore

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
