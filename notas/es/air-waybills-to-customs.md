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
En una empresa de carga aérea, un equipo pasaba a mano los datos de cada guía, contra reloj. Diseñé la arquitectura de un sistema para leer los PDF, revisarlos y preparar el archivo para la aduana. Fechas: 2026.

## Ficha
- **Mercado**: Carga aérea
- **Empresa**: Una empresa de carga aérea que prepara el archivo de aduana de cada vuelo
- **Tipo de trabajo**: Diseño de arquitectura y propuesta
- **Mi papel**: Definí el alcance, la arquitectura, el plan y los costos
- **Tamaño**: Miles de guías al mes, con 13 a 17 datos capturados a mano en cada una
- **A quién le sirve**: Cualquier equipo que pasa datos de PDF con muchos formatos a un archivo oficial

## El reto
Cada aerolínea usa un formato distinto, y un error significa correcciones o multas.

## Qué hice
- Definí el alcance, la arquitectura, el plan y los costos.
- Junté dos lectores: uno que lee el texto y una IA que entiende qué es cada campo.
- Lo diseñé sin pantalla nueva: llega por correo y sale en Excel, como ya trabajan.
- Agregué una etapa corta al inicio, para decidir con documentos reales si valía la pena seguir.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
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
La arquitectura, el plan y los costos, con una etapa inicial para comprobar con documentos reales qué campos se pueden leer. La meta: pasar de cerca de una hora por vuelo a 10 o 15 minutos.

## Números
- **13–17** datos por guía
- **7** datos que se leían claros en las muestras
- **10–15 min** por vuelo: era la meta, contra cerca de una hora a mano
- **62** tareas en el plan de trabajo

## Lo que aprendí
Hay que pedir una muestra de los documentos antes de dibujar nada.

## Qué datos sí se pueden leer
| Dato | ¿Claro en las muestras? | Qué necesita |
|---|---|---|
| Número y tipo de guía | Sí | Distinguir la principal de sus partes |
| Peso y piezas | Sí | Sumar las partes y comparar |
| Origen y destino | Sí | Revisar contra los códigos de aeropuerto |
| Descripción de la mercancía | Sí | Copiarla como viene |
| Consignatario, agente y fecha | No siempre | Más muestras de cada formato |
| Código arancelario y valor declarado | No siempre | Reglas o un catálogo, no solo lectura |

## La prueba corta contra el proyecto completo
| Qué cambia | Prueba corta | Proyecto completo |
|---|---|---|
| Tiempo | 3 semanas | 8 semanas |
| Documentos | 30 a 50 guías reales, en un lote | 50 o más, y pruebas de carga |
| Datos | Los 7 que se leen claros | Los 13 a 17 |
| Qué se construye | 4 programas sueltos | Todo el flujo, del correo al Excel |
| Qué deja | Un reporte para decidir: seguir, ajustar o parar | Un sistema que el equipo puede usar |

## Más a fondo
- **Un vuelo, paso a paso**: Los PDF de un vuelo llegan por correo. Cada uno se lee por separado y se liga a su guía principal. Cuando entra el último, el sistema espera cinco minutos por si falta alguno, compara pesos y piezas, y regresa un solo Excel. Las celdas dudosas llevan un comentario para quien revisa.
- **Por qué importa el tamaño del vuelo**: Un vuelo típico tomaba cerca de una hora de captura. Uno con más de 200 guías podía tomar varias horas. Leer los documentos en paralelo cambia eso, porque un vuelo grande deja de ser una fila larga. La meta del diseño: de 10 a 15 minutos por vuelo.
- **Cómo se califica la lectura, según el diseño**: Diez guías se revisan a mano y son la verdad. Cada dato tiene su propia calificación, porque un buen promedio puede esconder un peso mal leído. Arriba de 85 %, el dato está listo. Entre 60 y 85 %, necesita otra vuelta. Abajo de eso, se vuelve a hablar del alcance.
- **Saber quién se equivocó**: Cada error se clasificaría por su origen: el lector no vio el texto, la IA lo entendió mal o el formato que pedimos estaba mal hecho. Cada causa se arregla distinto. Cambiar la instrucción a la IA no sirve si el texto nunca salió del PDF.
- **Cuántos documentos hacen falta**: De treinta a cincuenta documentos alcanzan para ver un problema serio, no para prometer un porcentaje. Por eso el diseño pide el margen de error junto a cada calificación. En el proyecto completo, unos documentos sirven para ajustar y otros se guardan para la prueba final.
- **Por qué primero la lectura**: La primera etapa se concentra en leer bien. Los archivos entran por correo y se borran a los 30 días. Conectarse con los sistemas de la empresa y con el validador de la aduana va después, cuando la lectura ya demostró que funciona. Así no se paga una conexión antes de tiempo.

## Herramientas
Amazon Textract · Amazon Bedrock · AWS Step Functions · DynamoDB · AWS CDK

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[tender-reader|Lector de licitaciones]]
