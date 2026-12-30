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

## Ficha
- **Mercado**: Crédito para energía limpia
- **Empresa**: Una fintech que financia energía solar
- **Tipo de trabajo**: Dos fases entregadas, cuatro modelos instalados
- **Mi papel**: Lideré la primera fase y llevé la segunda; la construyó el equipo
- **Tamaño**: Unos 1,100 registros históricos con 55 columnas, para 4 modelos
- **A quién le sirve**: Cualquier empresa que reentrena modelos con datos que van cambiando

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
   - La app pregunta (Endpoint): Contesta cada solicitud con la versión aprobada.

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
Entrenar pasó de unos 60 a 20 minutos, y los cuatro modelos quedaron instalados. La empresa los puede volver a entrenar con solo subir un archivo.

## Números
- **20 min** para entrenar, en lugar de 60
- **4** modelos a la vez
- **~1,100** registros históricos para aprender y probar
- **55** columnas en el archivo
- **30 %** de los datos apartados para probar
- **10 min** de límite por modelo para probar métodos

## Lo que aprendí
El problema más serio no fue el algoritmo: fueron los datos que faltaban.

## Qué entrega cada modelo
| Pregunta | Qué sale | Datos que usa |
|---|---|---|
| ¿Se preaprueba? | Un puntaje | 22, la lista más corta |
| ¿Se aprueba? | Un puntaje | 30 |
| ¿Va a pagar? | Sí o no, con su probabilidad | 37, la lista más larga |
| ¿Cuánto? | Un monto sugerido | 30 |

## Qué pasa si falta un dato
| Caso | Qué hace el modelo | Qué conviene hacer |
|---|---|---|
| Una celda vacía | Contesta, con menos certeza | Aceptarla si el dato pesa poco |
| Falta un dato muy importante | También contesta | No usar ese resultado |
| Falta una columna completa | Se detiene con un error | Corregir el archivo |
| El dato todavía no existe | No se puede usar en esa etapa | Reentrenar sin esa columna |

## Más a fondo
- **El número que se ve bien y engaña**: En la última corrida documentada, el modelo que predice la falta de pago acertaba casi siempre. Aun así, se le escapaba una parte importante de los casos reales. Como la mayoría paga, acertar es fácil. Lo que había que mirar era cuántos de los malos encontraba.
- **Datos del futuro**: Un modelo usaba información que solo existe cuando el crédito ya empezó, como los pagos hechos. Sirve para seguir un crédito vivo, pero no está cuando alguien hace su solicitud. Se recomendó entrenar sin eso si se quería usar al principio.
- **Limpiar un archivo de cuatro maneras**: El archivo se limpia una vez: nombres sin acentos ni espacios y textos convertidos en números. Después cada modelo quita lo que no le sirve. Había detalles que solo la gente conoce, como una calificación escrita con dos ceros de más. Ese arreglo quedó en el código.
- **Cómo se probó cada modelo**: De los registros, 70 por ciento sirvió para aprender y 30 por ciento se apartó para probar. En el modelo de falta de pago, las dos partes conservaron la misma proporción de casos buenos y malos. Cada modelo tuvo 10 minutos para probar varios métodos y combinar los mejores.
- **Por qué se moría al minuto siete**: Cada entrenamiento empezaba en una máquina vacía y quería bajar entre 3 y 4 GB de librerías. Además, dos pedían versiones que no se llevan entre sí y el instalador daba vueltas. Con una imagen que ya trae todo, arranca en 2 a 3 minutos.
- **La historia de cada modelo**: Cada corrida agrega una versión nueva a un registro, con sus resultados y el estado «pendiente de aprobar». Las anteriores se quedan ahí. También se guarda una copia de los datos limpios con su fecha, para saber de qué aprendió cada versión.

## Herramientas
Amazon SageMaker · AutoGluon · AWS Lambda · Amazon S3

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
