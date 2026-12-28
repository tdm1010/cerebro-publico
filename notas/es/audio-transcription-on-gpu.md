---
id: audio-transcription-on-gpu
tipo: proyecto
titulo: Transcripción de audio en GPU
resumen: Dos audios a la vez, en la misma tarjeta
claves: audio, transcription, transcripcion, gpu, parallel, paralelo, speech, calls, llamadas, diarization, diarizacion, whisper, torchserve, memoria, lotes
origen: pagina
---

# Transcripción de audio en GPU

## Qué es
Una empresa que analiza llamadas procesaba un audio a la vez, y parte de la memoria de la tarjeta se quedaba sin usar. Lideré la prueba que metió dos al mismo tiempo: un lote de 50 audios pasó de 79 a 52 minutos. Fechas: 2025.

## El reto
Querían ir más rápido sin comprar más máquinas y sin quedarse sin memoria.

## Qué hice
- Lideré el proyecto.
- Medimos cada etapa: transcribir, alinear palabras y separar quién habla.
- Bajamos cuánto toma a la vez cada copia del modelo, para que cupieran dos.
- Pusimos el límite en dos: con tres se acababa la memoria.

## Arquitectura, paso a paso
1. **Las llamadas**
   - Los audios del día (Amazon S3): Con una lista que dice cuáles procesar. Sigue: Los reparte uno por uno.
2. **El reparto**
   - Los reparte uno por uno (SageMaker Batch): Se prende para el lote y se apaga al terminar. Sigue: Primera copia, Segunda copia.
3. **Una sola tarjeta gráfica**
   - Primera copia (TorchServe): Tiene su propia copia de los modelos. Sigue: Comparten la GPU.
   - Segunda copia (TorchServe): Cabe porque se bajó el tamaño del lote. Con una tercera, se acababa la memoria. Sigue: Comparten la GPU.
   - Comparten la GPU (NVIDIA T4): Antes sobraba la mitad de la memoria. Sigue: El texto, y quién lo dijo.
4. **Lo que sale**
   - El texto, y quién lo dijo (Transcripción y hablantes): Tres pasos: escribir, ubicar cada palabra en el tiempo y separar las voces. Sigue: Tiempo y memoria, medidos.
   - Tiempo y memoria, medidos (CloudWatch): Lote por lote, antes y después.

## Por qué está hecha así
Cada audio tarda más, pero van dos a la vez y el lote termina antes. Por eso se mide el lote, no cada audio.

## Qué se decidió y por qué
- **Dos copias y no tres**: Con tres se acababa la memoria.
- **Para crecer, más máquinas**: Y no más copias en la misma.
- **Los audios largos, solos**: La memoria que usan depende de su duración.

## Qué salió mal y cómo se resolvió
- **El problema no era el cálculo**: Buena parte del tiempo se iba en leer y cargar, con la tarjeta esperando.

## Resultado
Con 10 audios tardó 21 % menos y con 50, 34 % menos, sin fallas de memoria. También dijimos lo incómodo: pasarse a ese servicio no salía más barato que el servidor que ya tenían.

## Números
- **−34%** de tiempo, con 50 audios

## Lo que aprendí
Cada audio tardó más, y aun así el lote terminó antes. Hay que medir lo que le importa al negocio.

## Herramientas
Amazon SageMaker · Docker · TorchServe · Amazon S3 · Amazon CloudWatch

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
