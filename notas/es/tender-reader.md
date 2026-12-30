---
id: tender-reader
tipo: proyecto
titulo: Lector de licitaciones
resumen: Una propuesta: de horas de lectura a un resumen diario
claves: tender, tenders, licitacion, licitaciones, pliego, pliegos, bid, bids, concurso, insurance, seguros, textract, ocr, summary, resumen, sharepoint, deadline, plazo, read, documents, leer, documentos
origen: pagina
---

# Lector de licitaciones

## Qué es
En una firma de seguros, leer cada licitación tomaba desde unas horas hasta un día completo. Mientras se leía una, se vencían otras. Fui consultor en la propuesta de un sistema que las busca, las lee y entrega un resumen cada día. Fue una propuesta: no se construyó. Fechas: 2026.

## El reto
La lectura dependía de un director técnico, y los plazos seguían corriendo mientras tanto.

## Qué hice
- Participé como consultor de la propuesta.
- Propusimos dos lecturas del mismo documento, para que una atrape los errores de la otra.
- Decidimos no usar agentes ni un buscador de documentos, porque la tarea no los necesitaba.
- Dejamos intacta la automatización que la empresa ya tenía.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **Buscar**
   - Busca licitaciones nuevas (EventBridge + Lambda): Consulta sola la fuente pública y recuerda las que ya vio. Sigue: Guarda el original.
   - Trae los documentos (AppFlow + SharePoint): Desde la carpeta donde la empresa ya los guarda. Sigue: Guarda el original.
2. **Preparar**
   - Guarda el original (Amazon S3): Cifrado y con sus versiones. Sigue: Todo a PDF.
   - Todo a PDF (AWS Lambda): Separa por tipo y convierte los archivos de Word. Sigue: Saca texto y tablas.
3. **Leer dos veces**
   - Saca texto y tablas (Amazon Textract): Primera lectura: lo que dice el documento, tal cual. Sigue: Entiende y comprueba.
   - Entiende y comprueba (Claude + Bedrock): Segunda lectura: ve además la imagen de las primeras páginas, ordena los datos y los comprueba. Sigue: Guarda los datos clave.
4. **Entregar**
   - Guarda los datos clave (Aurora PostgreSQL): Con un registro de cada corrida. Sigue: El resumen del día.
   - El resumen del día (Amazon SES + Slack): Llega a donde el equipo ya está. No hay una pantalla nueva.

## En todo el sistema
- Fila de rescate y alarmas en cada etapa
- Todo como código (AWS CDK)

## Por qué está hecha así
Las preguntas sobre una licitación son siempre las mismas. Por eso basta un camino fijo, más barato y más fácil de revisar que un agente.

## Qué se decidió y por qué
- **Leer dos veces el mismo documento**: Una herramienta saca el texto y las tablas. La IA ve además la imagen de las primeras páginas y revisa que coincidan.
- **Sin agentes y sin buscador de documentos**: Las preguntas son siempre las mismas. Una petición bien escrita, con sus versiones guardadas, basta y es más fácil de revisar.
- **Lambda, y no contenedores con Fargate**: Por costo. Una herramienta para coordinar pasos entraría solo si creciera el volumen.
- **No tocar lo que ya funcionaba**: La empresa tenía su propia automatización, y el sistema se diseñó a un lado.

## Qué podía fallar y cómo lo resuelve el diseño
- **Tablas dentro de otras tablas**: Es fácil leerlas mal. Es uno de los errores que busca la segunda lectura.
- **Documentos escaneados**: Se dejaron fuera del alcance de la propuesta.
- **Que una etapa falle y nadie lo note**: Cada etapa tiene una fila aparte para lo que falló, y una alarma.

## Resultado
Se quedó en propuesta. La meta era pasar de horas a minutos, con un nivel de precisión acordado con la empresa. No hay resultados medidos.

## Lo que aprendí
No todo necesita un agente. Si basta una petición bien escrita, lo demás es costo.

## Herramientas
Amazon Textract · Amazon Bedrock · AWS Lambda · Amazon S3 · Amazon EventBridge · Amazon AppFlow · DynamoDB · Aurora PostgreSQL · Amazon SES · AWS CDK

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
