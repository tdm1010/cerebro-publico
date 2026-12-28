---
id: credit-risk-models-for-solar-energy
tipo: proyecto
titulo: Modelos de riesgo de crédito para energía solar
resumen: Cuatro preguntas, cuatro modelos y una persona que aprueba
claves: solar, energy, energia, renewable, renovable, credit, credito, loans, prestamos, sagemaker, autogluon, retrain, reentrenar, risk, riesgo, rejected, rechazados, bias, sesgo
origen: pagina
---

# Modelos de riesgo de crédito para energía solar

## Qué es
Una fintech que financia energía solar quería modelos para apoyar sus decisiones de crédito, sin depender de un consultor para volver a entrenarlos. Lideré las dos fases: ahora suben un archivo y los cuatro modelos se entrenan solos. Fechas: 2025 – 2026.

## El reto
Había un prototipo, pero volver a entrenarlo era una tarea de notebooks y scripts que solo podía hacer un experto.

## Qué hice
- Lideré la primera fase y en la segunda llevé el plan y el trato con el cliente. La construyó el equipo.
- Separamos el problema en cuatro preguntas: preaprobar, aprobar, probabilidad de no pagar y monto.
- Entrenamos los cuatro al mismo tiempo, en lugar de uno tras otro.
- Hicimos obligatorio que una persona revise y apruebe antes de publicar un modelo.

## Arquitectura, paso a paso
1. **Un archivo**
   - El equipo sube un Excel (Amazon S3): No tienen que tocar la consola de machine learning. Sigue: Arranca solo.
   - Arranca solo (AWS Lambda): La llegada del archivo lanza todo. Sigue: Prepara los datos.
2. **Limpieza**
   - Prepara los datos (SageMaker Processing): Los cuatro modelos aprenden de los mismos datos limpios. Sigue: ¿Se preaprueba?, ¿Se aprueba?, ¿Va a pagar?, ¿Cuánto?.
3. **Cuatro preguntas a la vez**
   - ¿Se preaprueba? (AutoGluon): Un primer filtro con pocos datos. Sigue: Revisa y aprueba.
   - ¿Se aprueba? (AutoGluon): Con la solicitud completa. Sigue: Revisa y aprueba.
   - ¿Va a pagar? (AutoGluon): La probabilidad de incumplimiento. Sigue: Revisa y aprueba.
   - ¿Cuánto? (AutoGluon): El monto que se podría prestar. Sigue: Revisa y aprueba.
4. **Una persona decide**
   - Revisa y aprueba (Model Registry): Ningún modelo se publica solo. No aprobarlo es también la forma de regresar. Sigue: La app pregunta.
5. **Servicio**
   - La app pregunta (Endpoint sin servidor): Solo cuesta cuando se usa.

## Por qué está hecha así
En crédito, un modelo no debe aprobarse solo. Y entrenar los cuatro a la vez lo bajó de unos 60 a 20 minutos.

## Qué se decidió y por qué
- **Cuatro modelos y no uno**: Cada pregunta del negocio tiene su propia respuesta.
- **Subir un archivo es el botón**: El equipo no tiene que aprender una consola de machine learning.
- **Una persona aprueba**: Un proceso que termina bien puede dar un modelo malo.

## Qué salió mal y cómo se resolvió
- **El modelo aprobaba de más**: Había aprendido casi solo de casos buenos. Agregamos unas 280 solicitudes rechazadas y se volvió a entrenar.
- **El entrenamiento fallaba a los 7 minutos**: Se acababa el tiempo instalando librerías. Se usó una imagen que ya las trae.
- **El archivo llegaba y no pasaba nada**: Al almacén le faltaba permiso para avisarle a la función.

## Resultado
Entrenar pasó de unos 60 a 20 minutos, y los cuatro modelos quedaron instalados. No medimos el efecto en el negocio.

## Números
- **20 min** para entrenar, en lugar de 60
- **4** modelos a la vez

## Lo que aprendí
El problema más serio no fue el algoritmo: fueron los datos que faltaban.

## Herramientas
Amazon SageMaker · AutoGluon · AWS Lambda · Amazon S3

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
