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

## Ficha
- **Mercado**: Análisis de llamadas
- **Empresa**: Una empresa que analiza llamadas
- **Tipo de trabajo**: Prueba de concepto, construida y medida
- **Mi papel**: Lideré el proyecto
- **Tamaño**: Lotes de 10 y 50 audios en una tarjeta de 16 GB
- **A quién le sirve**: Equipos que pagan una tarjeta gráfica que va medio vacía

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
- **El problema no era el cálculo**: Al medir cada etapa se vio que buena parte del tiempo se iba en leer y cargar, con la tarjeta esperando. Con dos copias del modelo, esa espera se aprovecha.

## Resultado
Con 10 audios tardó 21 % menos y con 50, 34 % menos, sin fallas de memoria. También comparamos el costo, para que la empresa decidiera con los dos datos: ese servicio no salía más barato que el servidor que ya tenía.

## Números
- **−34%** de tiempo, con 50 audios
- **19 → 15 min** en un lote de 10 audios
- **2** copias del modelo en una tarjeta
- **0** fallas de memoria con dos copias

## Lo que aprendí
Cada audio tardó más, y aun así el lote terminó antes. Hay que medir lo que le importa al negocio.

## Qué cambió en la misma tarjeta
| Ajuste | Antes | Después |
|---|---|---|
| Copias del modelo | 1 | 2 |
| Peticiones a la vez | 1 | 2 |
| Pedazos de audio por paso | 32 | 1 |
| Memoria usada, de 16 GB | 7.7 GB | Unos 14.5 GB |
| Tiempo promedio por audio | 30.8 s | 63.3 s |

## En qué se va el tiempo
| Etapa | Segundos | Qué hace |
|---|---|---|
| Cargar los modelos | 14.2 | Prepara todo antes del primer audio |
| Transcribir | 9.9 | Pasa la voz a texto |
| Alinear | 3.1 | Ubica cada palabra en el tiempo |
| Separar voces | 10.0 | Distingue quién dijo qué |

## Más a fondo
- **Dos ajustes tenían que cambiar juntos**: Agregar una segunda copia del modelo no bastaba. El servicio seguía mandando un audio a la vez, así que la segunda copia no tenía trabajo. También había que pedirle que mandara dos peticiones al mismo tiempo. Cambiar solo uno de los dos no mejoraba nada.
- **Cómo se liberó la memoria**: Cada copia procesaba 32 pedazos de audio a la vez y usaba 7.7 GB. Dos copias así se quedaban sin memoria. Procesar un pedazo a la vez hace más lenta a cada copia, pero ocupa menos espacio al trabajar, y por eso las dos cupieron en la misma tarjeta.
- **Por qué ganó más el lote grande**: Con 10 audios el tiempo bajó de 19 a 15 minutos, menos que la mejora de 30 % que el equipo esperaba. Con 50 sí se superó esa meta. Prender la máquina y cargar los modelos tarda lo mismo en los dos casos, así que pesa menos cuando hay más trabajo.
- **Qué revisar antes de llevarlo a producción**: La prueba midió tiempo y memoria. Antes de llevar el cambio a producción, la recomendación es comparar el texto con los mismos audios, para confirmar que sigue igual de bien al procesar menos pedazos a la vez, y agregar una prueba que mezcle llamadas cortas y largas.
- **Qué cambia con más máquinas**: Repartir el lote entre varias máquinas lo termina antes, pero cada audio cuesta más o menos lo mismo, porque cada máquina se paga por el tiempo que trabaja. Otra opción es una tarjeta más grande, de 24 GB, donde cabría más trabajo a la vez.

## Herramientas
Amazon SageMaker · Docker · TorchServe · Amazon S3 · Amazon CloudWatch

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
