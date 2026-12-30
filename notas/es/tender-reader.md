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

## Ficha
- **Mercado**: Seguros
- **Empresa**: Una firma de seguros que participa en licitaciones
- **Hasta dónde llegó**: Propuesta, no construida
- **Mi papel**: Fui consultor en la propuesta
- **Tamaño**: Unos 30 documentos al día, de dos fuentes, en un plan de seis hitos
- **A quién le sirve**: Cualquier equipo que lee documentos largos para decidir si participa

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

## Números
- **4 h–1 day** para leer una licitación a mano
- **~30** documentos al día, esperados
- **2** lecturas de cada documento
- **10** documentos de muestra para probar antes de seguir

## Lo que aprendí
No todo necesita un agente. Si basta una petición bien escrita, lo demás es costo.

## Un día del sistema propuesto
| Cuándo | Qué hace | Qué evita |
|---|---|---|
| 6:00 | Trae lo que cambió en la carpeta de la empresa | Copiar todo otra vez |
| 7:00 | Busca licitaciones nuevas en la fuente pública | Que alguien revise el sitio a mano |
| Al llegar cada archivo | Lo lee dos veces y guarda los datos | Esperar a juntar un lote |
| A la hora acordada | Manda el resumen del día anterior | Abrir cada documento para saber qué es |

## Qué hacer con la calificación de prueba
| Datos correctos en 10 muestras | Qué significa | Qué sigue |
|---|---|---|
| Más de 85 % | Alcanza para una primera versión | Seguir con el plan |
| De 70 a 85 % | Sirve, con límites conocidos | Dejar escrito dónde falla |
| Menos de 70 % | Todavía no es confiable | Volver a hablar del alcance |

## Más a fondo
- **Una licitación, paso a paso**: El sistema encuentra una licitación nueva y revisa que sea de seguros y que pase de un valor asegurado mínimo. Baja los archivos, pasa los de Word a PDF y los lee dos veces. Al día siguiente, el equipo ve el valor, las fechas y los grupos en el resumen. Una persona decide si participa.
- **Lo descartado también se anotaba**: Un filtro que esconde cosas en silencio es peligroso: nadie nota lo que se perdió. El plan anotaba cada licitación que el filtro dejaba fuera, para que el equipo la pudiera revisar. Las reglas, además, se confirmarían con tres ejemplos reales antes de encenderlas.
- **Diez documentos antes de prometer**: La empresa daría diez documentos de muestra, cinco de cada fuente, con los datos ya sacados a mano. El sistema leería los mismos diez y se compararía dato por dato. La primera corrida era solo con el lector de texto, para ver cuánto aportaba de verdad la IA.
- **Saber de dónde salió cada dato**: Cada lectura dejaría un registro: el archivo original, la versión de las instrucciones que recibió la IA y lo que contestó. Si semanas después un valor se ve mal, se puede saber si falló el documento, el lector o las instrucciones, y no solo que algo falló.
- **La alarma del silencio**: Si pasaban dos días sin un solo documento nuevo, sonaría una alarma. Puede ser una semana tranquila, o que la fuente pública haya cambiado sin avisar. Desde fuera, las dos cosas se ven igual. Por eso la falta de noticias también contaba como señal.
- **De un deseo grande a una tarea**: El pedido original era un lago de datos, gestión de documentos y tableros en unos dos meses. Lo realista eran de cuatro a nueve. La propuesta se redujo a una sola cosa que se pudiera comprobar: leer licitaciones y mandar un resumen. Los tableros y más fuentes quedaron para después.
- **Qué cambiaría con más volumen**: Treinta documentos al día caben en funciones pequeñas y separadas. Arriba de cien, convendría agregar un coordinador de pasos y compartir las conexiones a la base de datos. La primera versión, además, leía hasta cinco páginas por documento; los más largos pedían otra forma de lectura, planeada para una segunda fase.

## Herramientas
Amazon Textract · Amazon Bedrock · AWS Lambda · Amazon S3 · Amazon EventBridge · Amazon AppFlow · DynamoDB · Aurora PostgreSQL · Amazon SES · AWS CDK

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
