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
1. Una duda (WhatsApp)
2. Reglas de seguridad y alergias (Escritas en código)
3. El agente busca la respuesta (Amazon Bedrock)
4. Lo que consulta: 1,000+ documentos médicos; 21,000 productos; Las sucursales más cercanas
5. Orientación y un mapa para llegar

## Por qué está hecha así
Las reglas de seguridad están en código porque el modelo se las saltó dos veces cuando solo estaban en el prompt. 102 casos de prueba revisan sus respuestas antes de cada cambio.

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
- [[demo-dra-alba|Demo de Dra. Alba]]
