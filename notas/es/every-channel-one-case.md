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
En una fintech de crédito, WhatsApp, las llamadas, el correo y la página vivían cada uno por su lado. El cliente repetía su historia y nadie veía el caso completo. El equipo propuso juntarlos en un solo expediente. Fechas: 2025.

## Ficha
- **Mercado**: Crédito
- **Empresa**: Una fintech de crédito que atiende por varios canales
- **Tipo de trabajo**: Propuesta de arquitectura
- **Mi papel**: El equipo hizo la propuesta
- **Tamaño**: Cuatro canales, calculados para 100,000 mensajes de texto y 10,000 minutos de llamada al mes, como supuesto
- **A quién le sirve**: Cualquier empresa donde el cliente escribe, llama y manda correos por el mismo asunto

## El reto
Cada canal guardaba su parte de la conversación. Para saber qué había pasado con un cliente, había que buscar en varios lugares.

## Qué hice
- El equipo propuso un módulo por canal, todos con la misma lógica detrás.
- Hicimos que cada contacto termine en el mismo expediente.
- Dejamos sencillas las llamadas: un menú con las teclas del teléfono, sin un robot que hable.
- Preparamos una versión más simple, sin el buscador, para bajar el costo.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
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
Una propuesta de arquitectura donde cualquier contacto, venga del canal que venga, termina en el mismo expediente. El buscador de documentos, que es lo más caro, se puede agregar después.

## Números
- **4** canales en un solo caso
- **~3/4** del costo de nube estimado de WhatsApp era el buscador
- **1 year** se guardarían las grabaciones de llamadas

## Lo que aprendí
Sumar canales es fácil. Lo que importa es que todos escriban en el mismo lugar.

## Qué hace solo cada canal
| Canal | Solo | Con una persona |
|---|---|---|
| WhatsApp | Entiende la petición, manda documentos y actualiza el caso | Cuando una regla lo indica |
| Teléfono | Da saldo, estado y seguimiento con un menú de teclas | Transfiere a la fila correcta |
| Correo | Identifica de qué se trata y abre el caso | Los adjuntos ya están en el caso |
| Formulario web | Abre el caso con los datos ya llenos | Empieza con todo escrito |

## La versión completa contra la sencilla
| Qué | Completa | Sencilla |
|---|---|---|
| Entiende texto libre | Sí | Sí |
| Abre y actualiza el caso | Sí | Sí |
| Pasa a una persona | Sí | Sí |
| Contesta buscando en documentos de la empresa | Sí | No |
| Costo fijo al mes | Alto: el buscador está siempre encendido | Bajo |

## Más a fondo
- **Un cliente, tres canales**: Así debía funcionar. Un cliente pregunta por WhatsApp y se abre un caso. Al otro día manda un documento por correo, y se agrega a ese caso. Después llama, y quien contesta ve las dos cosas. Nadie le pide que empiece de nuevo.
- **Por qué el buscador se podía quitar**: En el cálculo, el buscador de documentos era cerca de tres cuartas partes del costo mensual de nube del canal de WhatsApp. Cobra por estar encendido, no por cada pregunta. Por eso se dibujó como una parte aparte: la empresa podía empezar sin él y agregarlo cuando las preguntas lo pidieran.
- **Los números eran supuestos**: Para calcular el diseño, el equipo supuso 100,000 mensajes de texto y 10,000 minutos de llamada al mes, la mitad de entrada y la mitad de salida, y 1,000 correos al día. No son volúmenes medidos. Sirven para que cualquiera cambie uno y vea qué se mueve.
- **Lo que depende de otros**: Hay pasos que no dependen del código. WhatsApp pide verificar el número y aprobar cada plantilla antes de escribir primero. Las llamadas internacionales empiezan bloqueadas y se abren país por país. Esos trámites conviene empezarlos pronto, porque ningún programador los puede acelerar.
- **Qué prueba la primera versión**: La primera versión tiene que probar una sola cosa: que un contacto de cualquier canal termina en el mismo caso. Por eso no toca el sistema de clientes ni incluye redes sociales, campañas masivas o reportes a la medida. Todo eso se puede sumar después sin romper lo anterior.

## Herramientas
Amazon Connect · Amazon Lex · Amazon Bedrock · Amazon Kendra · Amazon OpenSearch · Amazon SES · Salesforce · DynamoDB

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
