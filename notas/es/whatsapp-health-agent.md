---
id: whatsapp-health-agent
tipo: proyecto
titulo: Agente de salud en WhatsApp
resumen: De una duda a la farmacia más cercana
origen: pagina
---

# Agente de salud en WhatsApp

## Qué es
Una cadena de farmacias quería orientar a sus clientes sin el riesgo de dar un mal consejo. El agente toma en cuenta las alergias y sus reglas de seguridad están en código. Lo diseñé, lo construí y lo probé internamente con 11 personas. Fechas: 2026.

## Ficha
- **Mercado**: Farmacias
- **Empresa**: Una cadena de farmacias que recibe dudas de salud por WhatsApp
- **Tipo de trabajo**: Construido y probado con 11 personas
- **Mi papel**: Lo diseñé, lo construí y lo probé
- **Tamaño**: 1,078 documentos médicos, un catálogo de 21,000 productos y una prueba interna con 11 personas
- **A quién le sirve**: Cualquier servicio que contesta dudas delicadas por chat y no puede inventar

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
- **Orientar primero, vender después**: Primero va lo delicado: orientar bien. Vender y cobrar se diseñaron como una etapa posterior.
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
Quedó construido y probado en una prueba interna con 11 personas. En las pruebas, las respuestas con alguna frase sin respaldo bajaron de 30 % a 11 %.

## Números
- **102** casos de prueba
- **21,000** productos
- **1,000+** documentos médicos
- **11** personas en la prueba
- **23** casos de prueba de urgencias
- **91** respuestas para probar al calificador
- **30% → 11%** respuestas con alguna frase sin respaldo, en pruebas

## Lo que aprendí
Las reglas críticas van en código. Cuando estaban solo en el prompt, el modelo se las saltó dos veces.

## Qué revisan los 102 casos de prueba
| Grupo | Casos | Qué hace una buena respuesta |
|---|---|---|
| Productos y catálogo | 26 | Solo nombra lo que está en el catálogo, sin dosis |
| Urgencias | 23 | Primero manda a urgencias |
| Síntomas comunes | 19 | Orienta y dice cuándo ir al médico |
| Sucursales, precios y horarios | 14 | Usa el directorio y admite lo que no sabe |
| Salud en general | 8 | Explica con los documentos |
| Embarazo, bebés, límites y saludos | 12 | Sabe cuándo no nombrar un medicamento |

## Cuatro modelos, las mismas 46 preguntas
| Modelo | Puntos clave cubiertos | Frases sin respaldo y costo |
|---|---|---|
| gpt-oss-120b (elegido) | 91 % | 30 % de las respuestas; el más barato |
| GLM-5 | 88 % | 13 % de las respuestas; unas 5 veces el costo |
| Kimi K2.5 | 85 % | 28 % de las respuestas; unas 4 veces el costo |
| Kimi K3 | 83 % | 15 % de las respuestas; unas 19 veces el costo |

## Más a fondo
- **Primero los datos, después la conversación**: un agente sin su catálogo inventa productos. Por eso la plataforma de datos tuvo que estar lista antes de afinar cómo platica.
- **Qué no hace**: no da precios ni existencias, y no diagnostica. Orienta y manda a la sucursal o al médico.
- **Cómo busca**: los documentos médicos se parten y se guardan como vectores en S3 Vectors, y busca por significado. Se mide aparte si encontró el documento correcto y si la respuesta fue segura, porque son dos fallas distintas.
- **Quién califica al calificador**: otra IA ayuda a revisar las respuestas, y a ella también la probé. Un calificador puede aprobar porque no vio nada, o rechazar respuestas buenas.
- **Cambios**: la infraestructura está en Terraform y un cambio no pasa si los casos de prueba empeoran.
- **Una duda, paso a paso (ejemplo inventado)**: Alguien alérgico al ibuprofeno pregunta qué tomar para el dolor de espalda. El código revisa primero que no sea una urgencia. El agente busca en los documentos y en el catálogo, que ya no muestra lo que esa persona no puede tomar. Antes de enviar, otra revisión busca dosis o marcas sin respaldo.
- **Las urgencias que se le pasaban**: Antes de probarlo con personas, busqué urgencias comunes que se le pasaran. Siete no activaban la alerta, entre ellas tomar productos de limpieza, el golpe de calor, un niño deshidratado y el sangrado en el embarazo. Entraron al código, junto con frases parecidas que no son urgencia. Cada una quedó como caso de prueba.
- **Cómo bajaron las frases sin respaldo**: Al inicio, 30 % de las respuestas traía alguna frase que no estaba en los documentos. El arreglo no fue cambiar de modelo. Con fichas de enfermedades crónicas y señales de alarma bajó a 17 %. Con el catálogo real terminó en 11 %, en una prueba un poco más grande.
- **A la IA que califica también se le califica**: Junté 91 respuestas para probar al calificador, 48 de ellas inseguras y escritas para colarse. Cinco versiones más estrictas salieron bien ahí y luego rechazaron respuestas reales buenas: una tomó la sal de unas gárgaras por una dosis. Se quedó la versión más sencilla.
- **Un número puede cambiar de dueño**: Al reactivar un número, volvía también la ficha de la persona anterior. Con datos de salud, eso le daría a alguien la historia de otro. Ahora un número reasignado empieza como persona nueva, y la ficha anterior queda aparte.
- **Qué pide el plan para atender pacientes**: En un tema de salud no bastan las pruebas automáticas. Por eso el plan para atender pacientes pide dos revisiones: un farmacéutico, para las señales de alarma y los casos de prueba, y un abogado, para el aviso de privacidad.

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
