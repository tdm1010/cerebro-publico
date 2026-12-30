---
id: air-waybills-to-customs
tipo: proyecto
titulo: De guías aéreas a la aduana
resumen: Un diseño: del PDF al Excel que ya usan
claves: cargo, carga, aerea, air, waybill, guias, pdf, customs, aduana, ocr, textract, excel, flights, vuelos, document, extraction, extraccion
origen: pagina
---

# De guías aéreas a la aduana

## Qué es
En una empresa de carga aérea, un equipo pasaba a mano los datos de cada guía, contra reloj. Diseñé un sistema que lee los PDF, los revisa y prepara el archivo para la aduana. Es un diseño: no se construyó. Fechas: 2026.

## El reto
Cada aerolínea usa un formato distinto, y un error significa correcciones o multas.

## Qué hice
- Definí el alcance, la arquitectura, el plan y los costos.
- Junté dos lectores: uno que lee el texto y una IA que entiende qué es cada campo.
- Lo diseñé sin pantalla nueva: llega por correo y sale en Excel, como ya trabajan.
- Agregué una etapa corta al inicio, para decidir con documentos reales si valía la pena seguir.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **Llega por correo**
   - Guías aéreas en PDF (Amazon SES): El equipo ya trabaja con correo. No hay una app nueva que aprender. Sigue: Se guarda el original.
   - Se guarda el original (Amazon S3): Cada PDF se liga a su vuelo. Sigue: Lee tablas y texto.
2. **Lectura**
   - Lee tablas y texto (Amazon Textract): Es lo más caro: cerca de 70 % del costo estimado. Sigue: Entiende cada campo.
   - Entiende cada campo (Claude + Bedrock): Contesta con un formato fijo. Si algo no se lee, lo deja vacío. Sigue: Reglas y cruces.
3. **Revisión**
   - Reglas y cruces (AWS Lambda): Compara pesos y piezas entre la guía principal y sus partes, y marca lo dudoso. Sigue: El estado de cada una.
   - El estado de cada una (DynamoDB): Por vuelo y por guía. Sigue: El Excel que ya usan.
4. **Entrega**
   - El Excel que ya usan: Las celdas dudosas llevan un comentario. También se entrega si falta un documento. Sigue: Una persona lo presenta.
   - Una persona lo presenta: El sistema prepara. Ante la aduana responde la persona.

## En todo el sistema
- Orden, esperas y reintentos (Step Functions)
- Métricas y alarmas (CloudWatch)

## Por qué está hecha así
Mejor vacío que adivinado: en la aduana, un dato inventado cuesta más que uno que falta.

## Qué se decidió y por qué
- **Lector de texto más IA**: Los formatos cambian: uno lee y la otra entiende.
- **Vacío antes que adivinado**: En la aduana, un dato inventado cuesta más que uno que falta.
- **Sin pantalla nueva**: El equipo ya trabaja con correo y Excel.

## Qué podía fallar y cómo lo resuelve el diseño
- **El volumen estaba mal entendido**: Al aclararlo, el costo estimado se duplicó. Desde entonces pido los volúmenes por escrito.

## Resultado
Llegó hasta propuesta. Al revisar los campos se vio que no todos vienen en el documento, y por eso existe la etapa inicial.

## Lo que aprendí
Hay que pedir una muestra de los documentos antes de dibujar nada.

## Herramientas
Amazon Textract · Amazon Bedrock · AWS Step Functions · DynamoDB · AWS CDK

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[tender-reader|Lector de licitaciones]]
