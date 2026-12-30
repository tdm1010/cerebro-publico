---
id: every-channel-one-case
tipo: proyecto
titulo: Todos los canales, un solo expediente
resumen: Una propuesta: que el cliente no repita su historia
claves: channels, canales, channel, canal, omnichannel, omnicanal, case, expediente, whatsapp, voice, voz, email, correo, web, connect, lex, salesforce, kendra, opensearch, contact, center, fintech, credit, credito, customer, service, atencion
origen: pagina
---

# Todos los canales, un solo expediente

## Qué es
En una fintech de crédito, WhatsApp, las llamadas, el correo y la página vivían cada uno por su lado. El cliente repetía su historia y nadie veía el caso completo. El equipo propuso juntarlos en un solo expediente. Fue una propuesta: no se construyó. Fechas: 2025.

## El reto
Cada canal guardaba su parte de la conversación. Para saber qué había pasado con un cliente, había que buscar en varios lugares.

## Qué hice
- El equipo propuso un módulo por canal, todos con la misma lógica detrás.
- Hicimos que cada contacto termine en el mismo expediente.
- Dejamos sencillas las llamadas: un menú con las teclas del teléfono, sin un robot que hable.
- Preparamos una versión más simple, sin el buscador, para bajar el costo.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **Por dónde llegan**
   - WhatsApp (Twilio + Amazon Lex): Entiende qué quiere la persona antes de pasarlo. Sigue: Decide qué hacer.
   - Llamadas (Amazon Connect): Un menú con las teclas del teléfono. La grabación se guarda. Sigue: Decide qué hacer.
   - Correo y página (Amazon SES + API Gateway): Cada correo o formulario también abre o continúa un caso. Sigue: Decide qué hacer.
2. **Una lógica**
   - Decide qué hacer (AWS Lambda): Las reglas se escriben una vez, para todos los canales. Sigue: Prepara la respuesta, El expediente completo.
   - Prepara la respuesta (Bedrock + buscador): Busca en los documentos de la empresa antes de escribir.
3. **Un solo caso**
   - El expediente completo (Salesforce): Toda la historia del cliente, venga de donde venga. Sigue: En qué va cada uno, Ve todo.
   - En qué va cada uno (DynamoDB): El estado de cada conversación.
4. **La atención**
   - Ve todo: Quien atiende ya sabe qué pasó antes.

## En todo el sistema
- Cada canal se puede agregar o quitar
- Una versión más simple, sin el buscador

## Por qué está hecha así
Cada canal tiene su puerta, pero el expediente es uno solo. Así se suma un canal nuevo sin volver a partir la historia.

## Qué se decidió y por qué
- **Un módulo por canal, con lógica común**: Cada canal tiene su forma de hablar. Lo que se hace con el caso es igual para todos.
- **Llamadas con un menú de teclas**: Se dejó fuera un robot que hable. El menú es más sencillo, y la grabación se guarda.
- **Una versión sin el buscador**: Para empezar con menos costo.

## Qué podía fallar y cómo lo resuelve el diseño
- **Que el cliente repita su historia**: Todos los canales escriben en el mismo expediente, así que quien contesta ve lo anterior.
- **El costo de buscar en documentos**: El buscador se planeó como una parte que se puede quitar, sin perder los canales ni el expediente.

## Resultado
Se quedó en propuesta y no siguió adelante. No hay resultados, porque no se construyó.

## Lo que aprendí
Sumar canales es fácil. Lo que importa es que todos escriban en el mismo lugar.

## Herramientas
Amazon Connect · Amazon Lex · Amazon Bedrock · Amazon Kendra · Amazon OpenSearch · Amazon SES · Salesforce · DynamoDB

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
