---
id: real-time-credit-scoring
tipo: proyecto
titulo: Scoring de crédito en tiempo real
resumen: Para quien no tiene historial
origen: pagina
---

# Scoring de crédito en tiempo real

## Qué es
A quien no tiene historial de crédito es difícil evaluarlo. Construimos una calificación de crédito que se calcula en tiempo real con datos del teléfono celular. Lo hice en DataKnow.

## Ficha
- **Mercado**: Crédito
- **Empresa**: Una empresa de información crediticia
- **Hasta dónde llegó**: Diseñado y desarrollado
- **Mi papel**: Parte del equipo que lo construyó
- **Tamaño**: Diseñado para cientos de solicitudes por segundo
- **A quién le sirve**: Financieras que atienden a personas sin historial

## El reto
A quien no tiene historial de crédito es difícil evaluarlo para un préstamo, porque no hay nada que consultar en el buró.

## Qué hice
- Construimos una calificación de crédito que usa solo datos del celular y de telecomunicaciones.
- Hicimos que los datos lleguen, se preparen y entren al modelo en tiempo real.
- Conectamos el modelo para que califique a cada persona conforme llegan sus datos.
- Agregamos una cola para las solicitudes y monitoreo de todo el flujo.

## Arquitectura, paso a paso
1. **La persona**
   - Comparte datos del teléfono (Con su permiso): La persona instala una app y lo autoriza. Los datos salen del teléfono ya cifrados. Sigue: Revisa quién llama.
2. **Entrada**
   - Revisa quién llama (Gestor de APIs): Solo entran las instituciones y apps registradas. Sigue: Recibe conforme llega.
   - Recibe conforme llega (Amazon Kinesis): Se diseñó para cientos de solicitudes por segundo, porque la persona está esperando. Sigue: Convierte datos en señales.
3. **Preparación**
   - Convierte datos en señales (Lambda + AWS Glue): Una lista de apps no dice nada. El tipo de apps sí. Sigue: Guarda crudo y limpio.
   - Guarda crudo y limpio (Amazon S3): Con el dato crudo se puede recalcular si cambia el modelo. Sigue: El modelo califica, Historia para mejorar.
4. **Calificar y mejorar**
   - El modelo califica (Amazon SageMaker): Crece solo cuando hay más solicitudes. Sigue: El cobro, aparte, La institución consulta.
   - El cobro, aparte (Amazon SQS): Cobrar nunca retrasa la respuesta.
   - Historia para mejorar (Databricks): Una copia va a otra cuenta para probar el modelo con datos pasados.
5. **Uso**
   - La institución consulta (Una o muchas): Una persona a la vez, o un archivo con muchas.

## En todo el sistema
- Cifrado de principio a fin (AWS KMS)
- Dos cuentas: aplicación y datos
- Cada solicitud se puede seguir (CloudWatch + X-Ray)

## Por qué está hecha así
La persona está sentada con un ejecutivo: el límite era de 10 minutos. Por eso todo se mueve conforme llega y no por lotes.

## Qué se decidió y por qué
- **Datos en movimiento, no por archivos**: La persona está esperando. El límite era de 10 minutos.
- **Dos caminos separados**: Uno para una sola persona y otro para listas grandes: tienen tiempos distintos.
- **Cobrar aparte de calificar**: Si la facturación tarda, la respuesta no espera.
- **Guardar también el dato original**: Si cambia el modelo, se puede volver a calcular.

## Qué salió mal y cómo se resolvió
- **Cómputo casi al instante**: Lo difícil era tenerlo dentro del límite. Se resolvió con entrada por eventos y máquinas que crecen solas.
- **Datos muy delicados**: Van cifrados desde el teléfono y se quedan cifrados.

## Componentes
- **Amazon API Gateway + AWS KMS**: La entrada de cada solicitud, con los datos cifrados.
- **Amazon Kinesis**: Recibe los datos en el momento en que se mandan.
- **AWS Lambda + AWS Glue**: Preparan los datos para el modelo.
- **Amazon SageMaker**: Corre el modelo que calcula la calificación.
- **Amazon SQS**: Guarda cada solicitud en la fila hasta que se atiende.
- **Amazon DynamoDB**: Guarda lo que se tiene que consultar rápido.
- **Amazon CloudWatch**: Vigila que todo siga corriendo.

## Resultado
Una calificación en tiempo real para personas sin historial de crédito.

## Dos formas de pedir una calificación
|   | Una persona | Una lista completa |
|---|---|---|
| Cómo llega | Desde la app, en la reunión | Como archivo, desde un portal |
| Qué la mueve | Kinesis, en flujo continuo | Step Functions, paso a paso |
| Qué importa más | Contestar pronto | No perder ninguna |
| Cómo se entrega | Una API | Un archivo con los resultados |

## Cómo se cuidan los datos del teléfono
| Momento | Qué lo protege |
|---|---|
| Antes de salir del teléfono | La persona da permiso y se cifra |
| Al llegar | Se comprueba quién llama |
| Al guardarse | Cifrado, con llaves administradas |
| Para analizar después | Una cuenta aparte |

## Más a fondo
- **Hay una persona esperando**: Se pedía que la calificación saliera durante la reunión con un ejecutivo, en 10 minutos como máximo. Era el requisito, no una medición. Eso explica el diseño: los datos entran en flujo continuo y el cómputo crece solo.
- **De «qué apps tiene» a «qué tipo de apps»**: Una lista de apps dice poco por sí sola. El proceso traduce cada una a su categoría con un catálogo de referencia, y eso usa el modelo. Tener guardadas las categorías evita pedirlas en cada solicitud.
- **Cobrar nunca retrasa la respuesta**: Cada consulta se factura, pero por su propia fila. Si el sistema de cobro está lento o caído, la calificación sale igual y el cobro espera su turno.
- **También se guarda el dato original**: Se guarda el dato como llegó y también el procesado. Si cambia el modelo, se puede recalcular el pasado y ver si el nuevo habría acertado más.

## Herramientas
Amazon Kinesis · AWS Lambda · Amazon SageMaker · AWS Glue

## Ver también
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
