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
Una cadena de farmacias quería vender por WhatsApp, en su página y en el mostrador al mismo tiempo. Si cada canal cree que tiene la última caja, se vende dos veces y se le queda mal a un cliente. Diseñé quién decide y en qué momento. Es un diseño: no se construyó. Fechas: 2026.

## El reto
La tienda sabe qué hay en el anaquel, pero la página y WhatsApp se enteran después. En esos segundos, dos personas pueden comprar lo mismo.

## Qué hice
- Diseñé la solución y tomé las decisiones.
- Separé dos responsabilidades: la tienda decide qué hay físicamente y el árbitro decide qué se puede prometer en línea.
- Hice que WhatsApp y la página le pregunten al árbitro, sin tocar la base de datos.
- Puse a revisión el primer diseño para buscarle fallas, y lo corregí.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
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
Se quedó en diseño, con sus decisiones por escrito. No hay resultados, porque no se construyó.

## Lo que aprendí
Cuando dos sistemas pueden prometer lo mismo, primero decide cuál tiene la última palabra.

## Herramientas
SQLite · DynamoDB · DynamoDB Streams · Amazon EventBridge · AWS Lambda · Amazon Bedrock AgentCore

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
