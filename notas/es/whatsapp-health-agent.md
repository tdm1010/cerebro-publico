---
id: whatsapp-health-agent
tipo: proyecto
titulo: Agente de salud en WhatsApp
resumen: De una duda a la farmacia más cercana
origen: pagina
---

# Agente de salud en WhatsApp

## Qué es
Una cadena de farmacias quería orientar a sus clientes sin el riesgo de dar un mal consejo. El agente toma en cuenta las alergias y sus reglas de seguridad están en código. Se probó en un piloto interno, sin pacientes reales. Fechas: 2026.

## El reto
Una cadena de farmacias quería orientar a sus clientes por WhatsApp sin el riesgo de dar un mal consejo.

## Qué hice
- Construí un agente que contesta con documentos médicos, no de memoria.
- Lo conecté con el catálogo de productos y las sucursales.
- Escribí las reglas de seguridad en código, incluidas las alergias.
- Preparé 102 casos de prueba que revisan sus respuestas antes de cada cambio.

## Arquitectura, paso a paso
1. **Entrada**
   - La duda (WhatsApp): La persona escribe como habla, con todo y errores. AWS recibe el mensaje sin un servidor propio. Sigue: Una fila, para no perder nada.
2. **Canal**
   - Una fila, para no perder nada (Amazon SQS): Si algo falla, el mensaje se reintenta. A los cinco intentos pasa a una fila aparte y suena una alarma. Sigue: Traduce el canal.
   - Traduce el canal (AWS Lambda): Solo sabe de WhatsApp: formato, duplicados y un tope diario por persona. El agente nunca sabe en qué canal está. Sigue: Primero el permiso.
3. **Quién es**
   - Primero el permiso (DynamoDB): Sin aceptar el aviso de privacidad, no se llama al agente. El primer mensaje espera cifrado hasta 30 minutos. Sigue: Permisos por persona.
   - Permisos por persona (Cognito + KMS): Cada plática recibe credenciales temporales que solo abren lo de esa persona. El modelo no puede mezclar a dos. Sigue: Urgencias, en código.
4. **Agente**
   - Urgencias, en código (Python): Si hay riesgo de vida, sale un mensaje fijo sin pasar por el modelo. Sigue: El agente responde.
   - El agente responde (Strands + AgentCore): Decide qué consultar, recuerda lo último durante dos horas y escribe la respuesta con lo que encontró. Sigue: Revisa antes de enviar, Documentos médicos, Catálogo, Sucursales cercanas.
   - Revisa antes de enviar (Reglas en código): Revisa dosis, alergias, embarazo y marcas. Si algo no tiene respaldo, reintenta o manda un mensaje seguro.
5. **Lo que consulta**
   - Documentos médicos (S3 Vectors): Más de 1,000 documentos de fuentes públicas de salud, buscados por significado. Una segunda búsqueda mira solo las fichas propias.
   - Catálogo (Amazon S3): Lo publica la plataforma de datos. El código bloquea cualquier marca que no esté ahí.
   - Sucursales cercanas (Amazon S3): Usa la ubicación que comparte la persona para hallar las más cercanas. Las coordenadas no se guardan.

## En todo el sistema
- Todo como código (Terraform)
- 102 conversaciones antes de cada cambio (GitHub Actions)
- Alarmas de errores, lentitud y costo (CloudWatch)
- Registro de cada turno (S3 + Athena)

## Por qué está hecha así
Las reglas de seguridad están en código porque el modelo se las saltó dos veces cuando solo estaban en el prompt. Lo que no puede fallar no se le deja a la IA.

## Qué se decidió y por qué
- **Un modelo pequeño, elegido con pruebas**: Comparamos varios en una prueba propia. El modelo abierto que ganó sacó 91 % de los puntos por una fracción de centavo por respuesta. Los otros costaban de 4 a 19 veces más y sacaron menos.
- **Orientar primero, vender después**: Primero se probó lo delicado. Vender y cobrar se quedaron en diseño.
- **Permisos por persona, en AWS**: El modelo no puede mezclar a dos personas porque no puede leer lo que AWS no le da.
- **El catálogo como archivo y no como base**: La gente escribe con errores, y hay que buscar lo parecido, no lo idéntico.

## Qué salió mal y cómo se resolvió
- **Inventó marcas**: No tenía catálogo. Se conectó, y ahora el código bloquea cualquier marca que no esté ahí.
- **El documento correcto no aparecía**: Un resumen general lo tapaba. Salía en 23 % de las preguntas de prueba. Con una segunda búsqueda, solo en las fichas propias, subió a cerca de 80 %.
- **Se alarmaba de más**: Algunas dudas disparaban una urgencia que no era. Se graduaron las alarmas, y el mensaje de urgencia lo pone el código.
- **Un reintento perdía mensajes**: Se marcaban como vistos al empezar. Ahora hay dos pasos: en curso y hecho.

## Componentes
- **WhatsApp**: Donde pregunta el cliente.
- **Amazon Bedrock**: El modelo de IA que entiende la duda y escribe la respuesta.
- **Biblioteca médica**: Más de 1,000 documentos en los que busca por significado.
- **Catálogo de productos**: Más de 21,000 productos para consultar.
- **Reglas de seguridad en código**: Deciden qué no puede decir ni recomendar el agente.
- **Sucursales y mapa**: Mandan las más cercanas, con un enlace para llegar.

## Resultado
Se probó en un piloto interno, sin pacientes reales.

## Números
- **102** casos de prueba
- **21,000** productos
- **1,000+** documentos médicos

## Lo que aprendí
Las reglas críticas van en código. Cuando estaban solo en el prompt, el modelo se las saltó dos veces.

## Más a fondo
- **Primero los datos, después la conversación**: un agente sin su catálogo inventa productos. Por eso la plataforma de datos tuvo que estar lista antes de afinar cómo platica.
- **Qué no hace**: no da precios ni existencias, y no diagnostica. Orienta y manda a la sucursal o al médico.
- **Cómo busca**: los documentos médicos se parten y se guardan como vectores en S3 Vectors, y busca por significado. Se mide aparte si encontró el documento correcto y si la respuesta fue segura, porque son dos fallas distintas.
- **Quién califica al calificador**: otra IA ayuda a revisar las respuestas, y a ella también la probé. Un calificador puede aprobar porque no vio nada, o rechazar respuestas buenas.
- **Cambios**: la infraestructura está en Terraform y un cambio no pasa si los casos de prueba empeoran.

## Herramientas
Amazon Bedrock · WhatsApp

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
- [[demo-dra-alba|Demo de Dra. Alba]]
